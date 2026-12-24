/* 中国银行纪念币预约模拟交互层
 * 页面使用官方 welcome.html / 表单快照 + 官方 CSS；
 * 网点数据来自官方 area.json + BaseOrgInfoForOcas 接口；
 * 日期选择使用官方 datepicker.js（jQuery 1.7.2）；
 * 本文件只做本地模拟交互，不会向中行提交真实预约。
 */
(function () {
  'use strict';

  function all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function text(el) { return String((el && el.textContent) || '').replace(/\s+/g, ' ').trim(); }
  function isVisible(el) {
    if (!el) return false;
    var cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }
  function toast(msg) {
    var box = document.createElement('div');
    box.className = 'bu-pop';
    box.style.cssText = 'position:fixed;left:50%;top:18%;transform:translateX(-50%);z-index:99999;width:480px;';
    box.innerHTML = '<h4 class="pop-title"><span class="txt">操作提示</span></h4><div class="pop-con"><p class="tips-line"></p><p class="btn-box tac"><a href="javascript:void(0);" class="btn" style="margin:0 10px;"><span class="btn-r">确定</span></a></p></div>';
    box.querySelector('.tips-line').textContent = msg;
    box.querySelector('a.btn').addEventListener('click', function () { box.remove(); });
    document.body.appendChild(box);
    setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 2600);
  }

  /* ---------------- 入口页 ---------------- */
  function initLanding() {
    var btns = all('.btn_apply');
    if (!btns.length) return false;
    var notice = null;
    var holder = document.getElementById('boc-notice-holder');
    if (holder) notice = holder.querySelector('.bu-pop');
    var curProduct = 'BYN202701';
    function showNotice(product) {
      curProduct = product;
      if (!notice) {
        location.href = 'form.html?product=' + encodeURIComponent(curProduct) + '&v=5';
        return;
      }
      notice.style.display = 'block';
      notice.style.position = 'fixed';
      notice.style.left = '50%';
      notice.style.top = '50%';
      notice.style.transform = 'translate(-50%, -50%)';
      notice.style.zIndex = '9999';
      document.body.appendChild(notice);
    }
    function closeNotice() {
      if (notice) notice.style.display = 'none';
    }
    if (notice) {
      var no = all('*', notice).filter(function (e) { return e.children.length === 0 && /不同意/.test(text(e)); })[0];
      var yes = all('*', notice).filter(function (e) { return e.children.length === 0 && /同意并继续预约/.test(text(e)); })[0];
      var x = notice.querySelector('.close');
      var noTarget = no && (no.closest('a,button') || no);
      var yesTarget = yes && (yes.closest('a,button') || yes);
      if (noTarget) noTarget.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); closeNotice(); });
      if (x) x.addEventListener('click', function (e) { e.preventDefault(); closeNotice(); });
      if (yesTarget) yesTarget.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        location.href = 'form.html?product=' + encodeURIComponent(curProduct) + '&v=5';
      });
    }
    btns.forEach(function (btn, idx) {
      btn.style.cursor = 'pointer';
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        showNotice(idx === 0 ? 'BYN202701' : 'CYN202701');
      }, true);
    });
    return true;
  }

  /* ---------------- 表单页 ---------------- */
  function initForm() {
    if (!document.getElementById('txt_name_1956714')) return false;
    if (window.jQuery) {
      try {
        if (!jQuery.fn.screenHeight) {
          jQuery.fn.screenHeight = function () { return 0; };
        }
        if (!jQuery.fn.offset2) {
          jQuery.fn.offset2 = function () { return this.offset() || { top: 0, left: 0 }; };
        }
      } catch (e) {}
    }

    var params = new URLSearchParams(location.search);
    var product = params.get('product') || 'BYN202701';
    var isNote = product === 'CYN202701';
    var parValue = isNote ? 20 : 10;

    var iName = document.getElementById('txt_name_1956714');
    var iMobile = document.getElementById('txt_mobile_1956715');
    var iId = document.getElementById('txt_identitynumber_1956717');
    var iDept = document.getElementById('dept_name');
    var iDate = document.getElementById('date-picker');
    var iQty = document.getElementById('sel_93844_1956719');
    var iCaptcha = document.getElementById('txt_captcha_79449');
    var iSms = document.getElementById('txt_phonechar');
    var captchaImg = document.getElementById('captcha');
    var qtyUp = document.getElementById('count_input_up');
    var qtyDown = document.getElementById('count_input_down');
    var costMoney = document.getElementById('cost_money');

    /* 初始数量 10，面值合计按产品计算 */
    if (iQty) iQty.value = '10';
    function refreshCost() {
      if (!costMoney) return;
      var n = parseInt(String(iQty && iQty.value || '').trim(), 10);
      if (!isFinite(n) || n < 0) n = 0;
      costMoney.textContent = (n * parValue).toFixed(2);
    }
    function setQty(n) {
      if (!isFinite(n)) n = 1;
      n = Math.max(1, Math.min(10, n));
      if (iQty) iQty.value = String(n);
      refreshCost();
    }
    if (qtyUp) qtyUp.addEventListener('click', function () {
      setQty((parseInt(iQty.value, 10) || 0) + 1);
    });
    if (qtyDown) qtyDown.addEventListener('click', function () {
      setQty((parseInt(iQty.value, 10) || 1) - 1);
    });
    if (iQty) iQty.addEventListener('input', function () {
      iQty.value = String(iQty.value || '').replace(/[^\d]/g, '').slice(0, 2);
      refreshCost();
    });
    refreshCost();

    /* ---------------- 图形验证码（官方显示 150×24） ---------------- */
    var CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    var cvs = document.createElement('canvas');
    cvs.width = 150; cvs.height = 24;
    var captchaText = '';
    function rnd(n) { return Math.floor(Math.random() * n); }
    function newCaptcha() {
      var ctx = cvs.getContext('2d');
      ctx.clearRect(0, 0, 150, 24);
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, 150, 24);
      var i;
      for (i = 0; i < 4; i++) {
        ctx.strokeStyle = 'rgba(' + (100 + rnd(100)) + ',' + (100 + rnd(100)) + ',' + (100 + rnd(100)) + ',0.5)';
        ctx.beginPath(); ctx.moveTo(rnd(150), rnd(24)); ctx.lineTo(rnd(150), rnd(24)); ctx.stroke();
      }
      for (i = 0; i < 40; i++) {
        ctx.fillStyle = 'rgba(' + (80 + rnd(120)) + ',' + (80 + rnd(120)) + ',' + (80 + rnd(120)) + ',0.5)';
        ctx.fillRect(rnd(150), rnd(24), 1, 1);
      }
      captchaText = '';
      for (i = 0; i < 6; i++) {
        var ch = CHARS.charAt(rnd(CHARS.length));
        captchaText += ch;
        ctx.save();
        ctx.translate(8 + i * 23 + rnd(3), 18 + rnd(3) - 1);
        ctx.rotate((rnd(16) - 8) * Math.PI / 180);
        ctx.font = 'bold 20px Arial, Helvetica, sans-serif';
        ctx.fillStyle = 'rgb(' + rnd(70) + ',' + rnd(70) + ',' + rnd(70) + ')';
        ctx.fillText(ch, 0, 0);
        ctx.restore();
      }
      if (captchaImg) captchaImg.src = cvs.toDataURL('image/png');
      if (iCaptcha) iCaptcha.value = '';
      window.__mockCaptcha = captchaText;
    }
    if (captchaImg) {
      captchaImg.addEventListener('click', newCaptcha);
      newCaptcha();
    }
    var refresh = document.getElementById('a_11_79447');
    if (refresh) refresh.addEventListener('click', function (e) { e.preventDefault(); newCaptcha(); });

    /* ---------------- 网点选择弹窗 ---------------- */
    var orgs = window.__BOC_ORGS__ || { provinces: [], cities: {}, branches: {} };
    var popupHolder = document.querySelector('#boc-branch-holder #choose_branch');
    var popup = popupHolder;
    var branchSelected = false;
    var currentProvince = '';
    var currentCity = '';
    var currentCounty = '';
    var provinces = orgs.provinces || [];
    var cityMap = orgs.cities || {};
    var branchMap = orgs.branches || {};

    function centerPopup(el) {
      el.style.display = 'block';
      el.style.position = 'fixed';
      el.style.left = '50%';
      el.style.top = '50%';
      el.style.transform = 'translate(-50%, -50%)';
      el.style.zIndex = '9999';
    }
    function branchHint(textMsg) {
      toast(textMsg);
    }
    function branchRowHtml(b) {
      return '<tr class="odd"><td>' + escapeHtml(b.name) + '</td><td>' + escapeHtml(b.addr) + '</td><td>' + escapeHtml(b.tel) + '</td><td>充足</td><td><a href="javascript:void(0)" class="btn btn-gray-s" bankid="' + escapeHtml(b.bankId) + '"><span class="btn-r">选择</span></a></td></tr>';
    }
    function escapeHtml(s) {
      return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }
    function renderBranchRows(rows) {
      var list = document.getElementById('branch_List');
      if (!list) return;
      var head = '<thead><tr><th class="first w200">网点名称</th><th class="w200">网点地址</th><th class="w150">网点电话</th><th class="w150">网点剩余额度</th><th class="last w150">操作</th></tr></thead>';
      var body = rows.length
        ? rows.map(branchRowHtml).join('')
        : '<tr class="odd"><td class="tac" colspan="5">对不起，无符合条件的查询记录！</td></tr>';
      list.innerHTML = '<div class="tb-box"><table class="tb" border="0" cellpadding="0" cellspacing="0">' + head + '</table><div class="mah250 tb-con"><table class="tb" border="0" cellpadding="0" cellspacing="0">' + head + '<tbody>' + body + '</tbody></table></div></div>';
      all('#branch_List a[bankid]').forEach(function (a) {
        a.addEventListener('click', function (e) {
          e.preventDefault();
          var id = a.getAttribute('bankid');
          var allBranches = allBranchesFor(currentProvince, currentCity, '');
          var b = allBranches.find(function (x) { return String(x.bankId) === String(id); });
          if (!b) return;
          selectBranch(b);
        });
      });
    }
    function allBranchesFor(prov, city, county) {
      var arr = branchMap[prov] || [];
      return arr.filter(function (b) {
        if (city && b.city !== city) return false;
        if (county && b.county !== county) return false;
        return true;
      });
    }
    function setSelTitle(sel, label) {
      var sp = sel.querySelector('.title .txt span') || sel.querySelector('.title span');
      if (sp) sp.textContent = label;
      var ttl = sel.querySelector('.title');
      if (ttl) ttl.classList.remove('disabled');
    }
    function setSelOptions(sel, options, onPick) {
      if (!sel) return;
      var ul = sel.querySelector('ul.list');
      if (!ul) return;
      ul.innerHTML = '';
      (options || []).forEach(function (o) {
        var li = document.createElement('li');
        li.setAttribute('val', o.code);
        var a = document.createElement('a');
        a.href = 'javascript:void(0)';
        a.title = o.name;
        var sp = document.createElement('span');
        sp.textContent = o.name;
        a.appendChild(sp);
        a.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          setSelTitle(sel, o.name);
          ul.classList.add('hide');
          sel.setAttribute('val', o.code);
          onPick(o);
        });
        li.appendChild(a);
        ul.appendChild(li);
      });
      var title = sel.querySelector('.title');
      if (title) {
        title.style.cursor = 'pointer';
        title.classList.toggle('disabled', !(options && options.length));
        if (!title.__bocBound) {
          title.__bocBound = true;
          title.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            if (title.classList.contains('disabled')) return;
            ul.classList.toggle('hide');
          });
        }
      }
    }
    function hideAllSelLists() {
      all('#choose_branch ul.list').forEach(function (u) { u.classList.add('hide'); });
    }
    function showBranchPopup() {
      if (!popup) { toast('选择网点弹窗未加载'); return; }
      document.body.appendChild(popup);
      centerPopup(popup);
      var selProv = document.getElementById('sel_province');
      var selCity = document.getElementById('sel_city');
      var selCounty = document.getElementById('sel_county_0826');
      var list = document.getElementById('branch_List');
      if (list) list.innerHTML = '';
      setTimeout(function () {
        setSelOptions(selProv, provinces, function (o) {
          currentProvince = o.code; currentCity = ''; currentCounty = '';
          setSelTitle(selProv, o.name);
          var cs = (cityMap[o.code] || []).map(function (c) { return { code: c.code, name: c.name }; });
          setSelOptions(selCity, cs, function (c) {
            currentCity = c.name; currentCounty = '';
            setSelTitle(selCity, c.name);
            var bs = allBranchesFor(currentProvince, currentCity, '');
            var counties = [];
            bs.forEach(function (b) { if (b.county && counties.indexOf(b.county) < 0) counties.push(b.county); });
            setSelOptions(selCounty, counties.map(function (n) { return { code: n, name: n }; }), function (c) {
              currentCounty = c.name;
              setSelTitle(selCounty, c.name);
              renderBranchRows(allBranchesFor(currentProvince, currentCity, currentCounty));
            });
            renderBranchRows([]);
          });
        });
        setSelOptions(selCity, [], function () {});
        setSelOptions(selCounty, [], function () {});
        [selCity, selCounty].forEach(function (s) {
          var t = s && s.querySelector('.title .txt span');
          if (t) t.textContent = '请选择';
        });
      }, 0);
      // 关闭按钮
      all('#choose_branch .close, #btn_close_6830').forEach(function (x) {
        if (!x.__bocCloseBound) {
          x.__bocCloseBound = true;
          x.addEventListener('click', function (e) { e.preventDefault(); popup.style.display = 'none'; });
        }
      });
      var searchBtn = document.getElementById('btn_branch_name');
      if (searchBtn && !searchBtn.__bocSearchBound) {
        searchBtn.__bocSearchBound = true;
        searchBtn.addEventListener('click', function (e) {
          e.preventDefault();
          var kw = (document.getElementById('txtSearchName') || {}).value || '';
          var bs = allBranchesFor(currentProvince, '', '');
          kw = String(kw).trim();
          if (kw) bs = bs.filter(function (b) { return b.name.indexOf(kw) >= 0; });
          renderBranchRows(bs);
        });
      }
      var searchInput = document.getElementById('txtSearchName');
      if (searchInput && !searchInput.__bocEnterBound) {
        searchInput.__bocEnterBound = true;
        searchInput.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' && searchBtn) { e.preventDefault(); searchBtn.click(); }
        });
      }
      all('#choose_branch .sel .title').forEach(function (t) {
        t.__bocBound = t.__bocBound || false;
      });
    }
    function selectBranch(b) {
      iDept.value = b.name;
      var addr = document.getElementById('dept_addr');
      var mobile = document.getElementById('dept_mobile');
      if (addr) addr.textContent = b.addr || '';
      if (mobile) mobile.textContent = b.tel || '';
      branchSelected = true;
      if (popup) popup.style.display = 'none';
      initDatePicker();
    }

    var changeBtn = document.getElementById('btn_change__1383915');
    if (changeBtn) changeBtn.addEventListener('click', function (e) { e.preventDefault(); showBranchPopup(); });

    /* ---------------- 日期选择（官方 datepicker.js） ---------------- */
    var dateReady = false;
    function initDatePicker() {
      if (dateReady) return;
      if (!(window.jQuery && jQuery.fn.datepicker)) return;
      try {
        jQuery('#date-picker').datepicker({
          dateFormat: '%Y-%m-%d',
          fromDate: new Date(2027, 0, 5),
          toDate: new Date(2027, 0, 11),
          selectedDate: { year: 2027, month: 1, day: 5 }
        });
        dateReady = true;
      } catch (e) {}
    }
    if (iDate) {
      iDate.addEventListener('click', function (e) {
        if (!branchSelected) {
          e.preventDefault();
          e.stopImmediatePropagation();
          try {
            if (window.jQuery) jQuery('.JsDatePickBox').hide();
          } catch (e2) {}
          toast('请先选择兑换网点，再选择兑换日期。');
        }
      });
    }
    // 首次进入即初始化日期控件（业务规则仍要求先选网点，未选网点点击会被上面的监听拦截）
    initDatePicker();

    /* ---------------- 协议勾选 ---------------- */
    var protocal = document.getElementById('protocal_checkbox');
    var hasChecked = document.getElementById('has_checked');
    var protocolChecked = false;
    function setProtocol(v) {
      protocolChecked = !!v;
      if (hasChecked) hasChecked.classList.toggle('hide', !protocolChecked);
      if (protocal) protocal.classList.toggle('has-checked', protocolChecked);
    }
    if (protocal) protocal.addEventListener('click', function (e) { e.preventDefault(); setProtocol(!protocolChecked); });
    var protocolText = all('.notice-protocal a')[0];
    if (protocolText && !/隐私政策/.test(protocolText.textContent || '')) protocolText.addEventListener('click', function (e) { e.preventDefault(); });

    /* ---------------- 短信验证码倒计时 ---------------- */
    var smsLink = document.getElementById('get-sms-input');
    var smsCount = document.getElementById('sms_count_down');
    var smsNum = document.getElementById('sms_count_down_num');
    var smsTimer = null;
    function startSmsCountdown() {
      var left = 60;
      if (smsLink) smsLink.style.display = 'none';
      if (smsCount) smsCount.style.display = 'inline';
      if (smsNum) smsNum.textContent = String(left);
      clearInterval(smsTimer);
      smsTimer = setInterval(function () {
        left--;
        if (smsNum) smsNum.textContent = String(Math.max(left, 0));
        if (left <= 0) {
          clearInterval(smsTimer);
          if (smsCount) smsCount.style.display = 'none';
          if (smsLink) smsLink.style.display = 'inline';
        }
      }, 1000);
    }
    if (smsLink) smsLink.addEventListener('click', function (e) {
      e.preventDefault();
      if (!/^1\d{10}$/.test(String(iMobile.value || '').trim())) { toast('请先输入正确的手机号码'); return; }
      startSmsCountdown();
      toast('短信验证码已发送（模拟）');
    });

    /* ---------------- 确认 / 重置 ---------------- */
    var submit = document.getElementById('btn_nextstep_1956722');
    var reset = document.getElementById('btn_reset_1956723');
    if (reset) reset.addEventListener('click', function (e) { e.preventDefault(); location.href = 'index.html'; });
    if (submit) submit.addEventListener('click', function (e) {
      e.preventDefault();
      var name = String(iName && iName.value || '').trim();
      var mobile = String(iMobile && iMobile.value || '').trim();
      var idNo = String(iId && iId.value || '').trim();
      var qty = parseInt(String(iQty && iQty.value || '').trim(), 10);
      if (!name) return toast('请输入客户姓名');
      if (!/^1\d{10}$/.test(mobile)) return toast('请输入正确的手机号码');
      if (!/^\d{17}[\dXx]$/.test(idNo)) return toast('请输入正确的证件号码');
      if (!iDept || !iDept.value) return toast('请选择兑换（领取）网点');
      if (!branchSelected) return toast('请先选择兑换网点，再选择兑换日期。');
      if (!iDate || !iDate.value) return toast('请选择兑换日期');
      if (!isFinite(qty) || qty < 1 || qty > 10) return toast('请输入正确的预约数量');
      if (!String(iCaptcha.value || '').trim()) return toast('请输入图形验证码');
      if (String(iCaptcha.value || '').trim().toLowerCase() !== captchaText.toLowerCase()) {
        toast('图形验证码错误');
        newCaptcha();
        return;
      }
      if (!/^\d{6}$/.test(String(iSms.value || '').trim())) return toast('请输入6位手机验证码');
      if (!protocolChecked) return toast('请先阅读并同意隐私政策');
      // 模拟成功提示（使用中行弹窗样式）
      var pop = document.createElement('div');
      pop.className = 'bu-pop';
      pop.style.cssText = 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:99999;width:520px;display:block;';
      pop.innerHTML = '<h4 class="pop-title"><span class="txt">操作提示</span><a class="close" href="javascript:void(0);"></a></h4><div class="pop-con"><p class="tips-line">预约成功（模拟）：' + escapeHtml(name) + ' · 预约数量 ' + qty + '枚/张</p><p class="btn-box tac"><a href="javascript:void(0);" class="btn"><span class="btn-r">确定</span></a></p></div>';
      pop.querySelector('.close').addEventListener('click', function () { pop.remove(); });
      pop.querySelector('a.btn').addEventListener('click', function () { pop.remove(); });
      document.body.appendChild(pop);
    });

    return true;
  }

  if (!initLanding()) {
    initForm();
  }
})();
