/* 中国建设银行纪念币预约模拟交互层
 * 页面使用官方预约表单快照 + 官方 CSS；
 * 网点数据来自官方 jnb_booking_201949_1.js / jnb_booking_201950_1.js；
 * 本文件只做本地模拟交互，不会向建行提交真实预约。
 */
(function () {
  'use strict';

  function all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function text(el) { return String((el && el.textContent) || '').replace(/\s+/g, ' ').trim(); }
  function toast(msg) {
    var box = document.createElement('div');
    box.style.cssText = 'position:fixed;left:50%;top:18%;transform:translateX(-50%);z-index:99999;background:#fff;border:1px solid #b6c8e6;box-shadow:0 4px 18px rgba(0,0,0,.18);padding:18px 26px;border-radius:4px;font-size:14px;color:#333;min-width:300px;text-align:center;';
    box.textContent = msg;
    document.body.appendChild(box);
    setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 2600);
  }

  /* ---------------- 入口页 ---------------- */
  function initLanding() {
    var btns = all('a.btn_blue').filter(function (a) { return text(a) === '我要预约'; });
    if (!btns.length) return false;
    btns.forEach(function (btn, idx) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();
        location.href = 'form.html?product=' + (idx === 0 ? '201949' : '201950');
      }, true);
    });
    return true;
  }

  /* ---------------- 表单页 ---------------- */
  function initForm() {
    var selProd = document.getElementById('Scr_PD_ECD');
    if (!selProd) return false;
    var params = new URLSearchParams(location.search);
    var product = params.get('product') || '201949';
    var productVal = product + '|20270105|20270111|10|0|0:1';
    var pOpt = all('option', selProd).filter(function (o) { return o.value.indexOf(product + '|') === 0; })[0];
    if (pOpt) {
      selProd.value = pOpt.value;
      var ctrl = selProd.closest ? selProd.closest('.pbd_selectCtrl') : null;
      if (ctrl) {
        var cur = ctrl.querySelector('.cur_select');
        if (cur) cur.textContent = text(pOpt);
      }
    }

    var iName = document.getElementById('USR_NM');
    var iId = document.getElementById('CRDT_NO');
    var iMobile = document.getElementById('MBLPH_NO');
    var iCaptcha = document.getElementById('VERYCODE');
    var iSms = document.getElementById('MOBILE_CODE');
    var iNum = document.getElementById('BOOKING_NUM');
    var iDate = document.getElementById('BOOKING_DATE');
    var iXzwd = document.getElementById('xzwd');
    var provSel = document.getElementById('Prov_Cd');
    var citySel = document.getElementById('City_Cd');
    var cntySel = document.getElementById('CntyAndDstc_Cd');
    var orgSel = document.getElementById('ORG_CODE');
    var submitBtn = document.getElementById('submitButton');
    var noticeCb = document.getElementById('NOTICECHECK');
    var captchaImg = document.getElementById('fujiama');
    var smsBtn = document.getElementById('to_code');

    if (iNum) iNum.value = '10';
    var orgs = window.__CCB_ORGS__ || {};
    var tree = orgs[product] || orgs['201949'] || [];
    var selectedProvince = null;
    var selectedCity = null;
    var selectedCounty = null;
    var branchList = [];
    var selectedBranch = null;
    var smsSent = false;
    var smsTimer = null;

    function syncCur(sel) {
      if (!sel) return;
      var ctrl = sel.closest ? sel.closest('.pbd_selectCtrl') : null;
      if (ctrl) {
        var cur = ctrl.querySelector('.cur_select');
        if (cur) cur.textContent = sel.options[sel.selectedIndex] ? text(sel.options[sel.selectedIndex]) : '';
      }
    }
    function fillSelect(sel, placeholder, list) {
      if (!sel) return;
      sel.innerHTML = '';
      var o = document.createElement('option');
      o.value = '';
      o.textContent = placeholder;
      sel.appendChild(o);
      (list || []).forEach(function (item) {
        var op = document.createElement('option');
        op.value = item.id;
        op.textContent = item.name;
        if (item.disabled) op.disabled = true;
        sel.appendChild(op);
      });
      sel.value = '';
      syncCur(sel);
    }
    function clearBranchState() {
      branchList = [];
      selectedBranch = null;
      if (orgSel) orgSel.innerHTML = '';
      if (iXzwd) iXzwd.value = '';
      hideQuick();
      if (iDate) iDate.value = '';
    }
    function hideQuick() {
      var q = document.getElementById('ccb-quickquery');
      if (q) q.style.display = 'none';
    }
    function showQuick(rows) {
      var q = document.getElementById('ccb-quickquery');
      if (!q) {
        q = document.createElement('div');
        q.id = 'ccb-quickquery';
        q.style.cssText = 'position:absolute;z-index:9999;width:440px;background:#fff;border:1px solid #98b4e0;box-shadow:0 3px 10px rgba(0,0,0,.15);font-size:12px;';
        q.innerHTML = '<div id="quickQuery_content_box" style="width:440px;margin:0;padding:0;"><ul style="list-style:none;margin:0;padding:4px 0;"></ul></div><div id="quickQuery_page_box" style="background:#D4E6FC;border-top:#598EDD 1px solid;line-height:20px;padding-left:5px;">共 ' + rows.length + ' 个网点</div>';
        document.body.appendChild(q);
      }
      if (!rows.length) { q.style.display = 'none'; return; }
      var ul = q.querySelector('ul');
      ul.innerHTML = '';
      rows.slice(0, 10).forEach(function (b) {
        var li = document.createElement('li');
        li.style.cssText = 'height:auto;line-height:22px;padding:2px 8px;cursor:pointer;';
        li.innerHTML = '<span style="display:inline-block;width:72%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + escapeHtml(b.name) + '</span><span style="color:#999;">可预约数量:' + escapeHtml(b.quota || '0') + '</span>';
        li.addEventListener('mouseenter', function () { li.style.background = '#598EDD'; li.style.color = '#fff'; });
        li.addEventListener('mouseleave', function () { li.style.background = '#fff'; li.style.color = '#333'; });
        li.addEventListener('click', function (e) {
          e.preventDefault();
          chooseBranch(b);
          hideQuick();
        });
        ul.appendChild(li);
      });
      if (iXzwd) {
        var r = iXzwd.getBoundingClientRect();
        q.style.position = 'absolute';
        q.style.left = (r.left + window.pageXOffset) + 'px';
        q.style.top = (r.bottom + window.pageYOffset + 1) + 'px';
        q.style.display = 'block';
      }
    }
    function escapeHtml(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
    function chooseBranch(b) {
      selectedBranch = b;
      if (iXzwd) iXzwd.value = b.name;
      if (orgSel) {
        var op = all('option', orgSel).filter(function (o) { return o.value === b.code; })[0];
        if (op) orgSel.value = b.code;
      }
      var on = document.getElementById('ORG_NAME');
      var oa = document.getElementById('ORG_ADD');
      var ot = document.getElementById('ORG_TEL');
      if (on) on.value = b.name;
      if (oa) oa.value = b.addr;
      if (ot) ot.value = b.tel;
      var kyy = document.getElementById('KYY_DIV');
      if (kyy) kyy.innerHTML = b.quota || '';
      var aw = document.getElementById('area_wd');
      if (aw) aw.innerHTML = b.addr || '';
      if (iDate) iDate.value = '';
    }

    /* 省市县三级联动（官方数据） */
    function populateProvince() {
      var list = (tree || []).map(function (p) { return { id: p[1], name: p[0] }; });
      fillSelect(provSel, '省/直辖市', list);
    }
    if (provSel) {
      populateProvince();
      provSel.addEventListener('change', function () {
        selectedProvince = (tree || []).find(function (p) { return p[1] === provSel.value; }) || null;
        selectedCity = null; selectedCounty = null;
        syncCur(provSel);
        fillSelect(citySel, '市', selectedProvince ? (selectedProvince[2] || []).map(function (c) { return { id: c[1], name: c[0] }; }) : []);
        fillSelect(cntySel, '区/县', []);
        clearBranchState();
      });
    }
    if (citySel) {
      citySel.addEventListener('change', function () {
        selectedCity = selectedProvince ? (selectedProvince[2] || []).find(function (c) { return c[1] === citySel.value; }) || null : null;
        selectedCounty = null;
        syncCur(citySel);
        fillSelect(cntySel, '区/县', selectedCity ? (selectedCity[2] || []).map(function (c) { return { id: c[1], name: c[0] }; }) : []);
        clearBranchState();
      });
    }
    if (cntySel) {
      cntySel.addEventListener('change', function () {
        selectedCounty = selectedCity ? (selectedCity[2] || []).find(function (c) { return c[1] === cntySel.value; }) || null : null;
        syncCur(cntySel);
        clearBranchState();
        if (!selectedCounty) return;
        branchList = (selectedCounty[2] || []).map(function (w) { return { name: w[0], code: w[1], addr: w[2], tel: w[3], quota: w[4] }; });
        if (orgSel) {
          orgSel.innerHTML = '';
          branchList.forEach(function (b) {
            var o = document.createElement('option');
            o.value = b.code;
            o.textContent = b.name;
            orgSel.appendChild(o);
          });
        }
        // 与官方一致：县区选完后，下面输入关键字可筛选网点
        if (iXzwd) {
          iXzwd.placeholder = '您可以通过下拉选择网点或输入关键字搜索网点';
          showQuick(branchList.slice(0, 10));
        }
      });
    }
    if (iXzwd) {
      iXzwd.addEventListener('focus', function () { if (branchList.length) showQuick(branchList.slice(0, 10)); });
      iXzwd.addEventListener('input', function () {
        if (!branchList.length) return;
        var kw = text(iXzwd);
        var rows = kw ? branchList.filter(function (b) { return b.name.indexOf(kw) >= 0; }) : branchList;
        showQuick(rows);
      });
      document.addEventListener('mousedown', function (e) {
        var q = document.getElementById('ccb-quickquery');
        if (q && e.target !== iXzwd && !q.contains(e.target)) hideQuick();
      });
    }

    /* ---------------- 图形验证码（75×32，5 位） ---------------- */
    var CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    var cvs = document.createElement('canvas');
    cvs.width = 75; cvs.height = 32;
    var captchaText = '';
    function rnd(n) { return Math.floor(Math.random() * n); }
    function newCaptcha() {
      var ctx = cvs.getContext('2d');
      ctx.clearRect(0, 0, 75, 32);
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, 75, 32);
      var i;
      for (i = 0; i < 3; i++) {
        ctx.strokeStyle = 'rgba(' + (120 + rnd(100)) + ',' + (120 + rnd(100)) + ',' + (120 + rnd(100)) + ',0.5)';
        ctx.beginPath(); ctx.moveTo(rnd(75), rnd(32)); ctx.lineTo(rnd(75), rnd(32)); ctx.stroke();
      }
      for (i = 0; i < 30; i++) {
        ctx.fillStyle = 'rgba(' + (90 + rnd(120)) + ',' + (90 + rnd(120)) + ',' + (90 + rnd(120)) + ',0.5)';
        ctx.fillRect(rnd(75), rnd(32), 1, 1);
      }
      captchaText = '';
      for (i = 0; i < 5; i++) {
        var ch = CHARS.charAt(rnd(CHARS.length));
        captchaText += ch;
        ctx.save();
        ctx.translate(6 + i * 13 + rnd(2), 23 + rnd(3) - 1);
        ctx.rotate((rnd(20) - 10) * Math.PI / 180);
        ctx.font = 'bold 18px Arial, Helvetica, sans-serif';
        ctx.fillStyle = 'rgb(' + rnd(70) + ',' + rnd(70) + ',' + rnd(70) + ')';
        ctx.fillText(ch, 0, 0);
        ctx.restore();
      }
      if (captchaImg) captchaImg.src = cvs.toDataURL('image/jpeg', 0.9);
      if (iCaptcha) iCaptcha.value = '';
      window.__mockCaptcha = captchaText;
    }
    if (captchaImg) {
      captchaImg.addEventListener('click', newCaptcha);
      newCaptcha();
    }
    var refreshLinks = all('a').filter(function (a) { return /看不清/.test(text(a)); });
    refreshLinks.forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); newCaptcha(); }); });

    /* ---------------- 短信验证码（120 秒倒计时） ---------------- */
    function startSmsCountdown() {
      var wait = 120;
      if (!smsBtn) return;
      smsSent = true;
      if (smsTimer) clearInterval(smsTimer);
      function tick() {
        if (wait <= 0) {
          smsBtn.textContent = '获取验证码';
          smsBtn.style.background = '#449cff';
          smsBtn.disabled = false;
          smsBtn.style.color = '#fff';
          smsTimer = null;
          return;
        }
        smsBtn.textContent = wait + '秒后重获';
        smsBtn.disabled = true;
        smsBtn.style.background = '#999';
        smsBtn.style.color = '#fff';
        wait--;
        smsTimer = setTimeout(tick, 1000);
      }
      tick();
    }
    if (smsBtn) smsBtn.addEventListener('click', function (e) {
      e.preventDefault();
      if (smsBtn.disabled) return;
      if (!iName || String(iName.value || '').trim().length < 2) { toast('客户姓名格式不正确!'); return; }
      if (!iId || !/^\d{17}[\dXx]$/.test(iId.value.trim())) { toast('请输入正确办理人证件号码!'); return; }
      if (!iMobile || !/^1\d{10}$/.test(iMobile.value.trim())) { toast('请输入正确办理人手机号码!'); return; }
      if (!iCaptcha || iCaptcha.value.trim().length < 5) { toast('请输入正确附加码!'); return; }
      startSmsCountdown();
      toast('短信验证码已发送（模拟）');
    });
    if (iSms) iSms.addEventListener('input', function () { iSms.value = String(iSms.value || '').replace(/[^\d]/g, '').slice(0, 6); });
    if (iCaptcha) iCaptcha.addEventListener('input', function () { iCaptcha.value = String(iCaptcha.value || '').replace(/\s/g, '').slice(0, 5); });
    if (iNum) iNum.addEventListener('input', function () { iNum.value = String(iNum.value || '').replace(/[^\d]/g, '').slice(0, 2); });

    /* ---------------- 兑换日期：使用建行官方 calendar.js ---------------- */
    var beginInput = document.getElementById('begintime');
    var endInput = document.getElementById('endtime');
    var weekInput = document.getElementById('CheckWeek_input');
    if (beginInput) beginInput.value = '20270105';
    if (endInput) endInput.value = '20270111';
    if (weekInput) weekInput.value = '20270105,20270106,20270107,20270108,20270109,20270110,20270111';
    function setWebCalendar() {
      if (!window.WebCalendar) return;
      var begin = (beginInput && beginInput.value) || '20270105';
      var end = (endInput && endInput.value) || '20270111';
      WebCalendar.thisYear = begin.substr(0, 4);
      WebCalendar.thisMonth = begin.substr(4, 2);
      WebCalendar.thisDay = begin.substr(6, 2);
      WebCalendar.thisStratYear = begin.substr(0, 4);
      WebCalendar.thisStratMonth = begin.substr(4, 2);
      WebCalendar.thisStratDay = begin.substr(6, 2);
      WebCalendar.thisEndYear = end.substr(0, 4);
      WebCalendar.thisEndMonth = end.substr(4, 2);
      WebCalendar.thisEndDay = end.substr(6, 2);
      WebCalendar.thisWeek6 = '';
      WebCalendar.thisWeek7 = '';
      WebCalendar.thisCheckWeek = (weekInput && weekInput.value) || '';
    }
    if (iDate) {
      iDate.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (!selectedBranch) { toast('请先选择网点!'); return; }
        if (!window.ShowCalendar || !window.WebCalendar) { toast('日期控件未加载'); return; }
        setWebCalendar();
        window.ShowCalendar(iDate, iDate, null, '8/1/1999', '1/22/2039');
      });
    }

    /* ---------------- 协议 & 提交 ---------------- */
    function refreshSubmitState() {
      if (!submitBtn) return;
      if (noticeCb && noticeCb.checked) submitBtn.classList.remove('unable');
      else submitBtn.classList.add('unable');
    }
    if (noticeCb) {
      noticeCb.addEventListener('change', refreshSubmitState);
      refreshSubmitState();
    }
    if (submitBtn) submitBtn.addEventListener('click', function (e) {
      e.preventDefault();
      if (noticeCb && !noticeCb.checked) { toast('请先阅读并同意预约兑换业务授权书'); return; }
      if (!iName || !String(iName.value || '').trim()) { toast('请输入客户姓名'); return; }
      if (!iId || !/^\d{17}[\dXx]$/.test(iId.value.trim())) { toast('请输入正确的证件号码'); return; }
      if (!iMobile || !/^1\d{10}$/.test(iMobile.value.trim())) { toast('请输入正确的手机号码'); return; }
      if (!iCaptcha || !iCaptcha.value.trim()) { toast('请输入附加码'); return; }
      if (iCaptcha.value.trim().toLowerCase() !== captchaText.toLowerCase()) { toast('附加码错误，请重新输入'); newCaptcha(); return; }
      if (!iSms || !/^\d{6}$/.test(iSms.value.trim())) { toast('请输入6位短信验证码'); return; }
      if (!selectedProvince || !selectedCity || !selectedCounty || !selectedBranch) { toast('请选择完整的预约网点'); return; }
      if (!iDate || !iDate.value) { toast('请选择兑换日期'); return; }
      var qty = parseInt(iNum ? iNum.value : '', 10);
      if (!isFinite(qty) || qty < 1 || qty > 10) { toast('请输入正确的预约数量（1-10）'); return; }
      var pop = document.createElement('div');
      pop.style.cssText = 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:99999;background:#fff;border:1px solid #9bb6de;box-shadow:0 5px 22px rgba(0,0,0,.25);border-radius:4px;min-width:420px;padding:20px;text-align:center;font-size:14px;color:#333;';
      pop.innerHTML = '<div style="font-size:16px;color:#157efb;margin-bottom:12px;">预约成功（模拟）</div><div style="line-height:1.7;">' + escapeHtml(iName.value) + ' · 预约数量 ' + qty + '枚/张</div><div style="margin-top:16px;"><input type="button" value="确定" class="btn_next" style="padding:4px 20px;background:#3485e4;border:none;color:#fff;border-radius:3px;cursor:pointer;"></div>';
      pop.querySelector('input').addEventListener('click', function () { pop.remove(); });
      document.body.appendChild(pop);
    });

    return true;
  }

  if (!initLanding()) {
    initForm();
  }
})();
