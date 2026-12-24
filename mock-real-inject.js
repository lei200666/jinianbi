/* 给「农业银行 PC 端」快照加的交互层：验证码刷新 / 获取短信验证码 / 数量可改 / 网点下拉 / 确定预约 */
(function () {
  'use strict';

  // 去掉 Vue 渲染时留下的隐藏列副本（不然会有一模一样的第二套输入框、按钮）
  document.querySelectorAll('.hidden-columns').forEach(function (e) { e.remove(); });

  function all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function txt(e) { return (e.textContent || '').trim(); }

  /* ---------- 底部提示：file:// 打开时 ScriptCat 默认不注入 ---------- */
  if (location.protocol === 'file:') {
    var tip = document.createElement('div');
    tip.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:99999;background:#c0392b;color:#fff;font:13px/1.7 sans-serif;padding:8px 14px;text-align:center;';
    tip.innerHTML = '你正在用 file:// 打开本页。Edge 默认不允许扩展访问 file:// —— 脚本不会注入，看不到「预约小助手」面板。<br>' +
      '请改用 <b>启动模拟预约页.bat</b>（http://127.0.0.1:8123），或到 edge://extensions → 脚本猫 → 详情 打开“允许访问文件网址”。';
    document.body.appendChild(tip);
  }

  /* ---------- 取可见的 9 个输入框 ---------- */
  var inputs = all('input.el-input__inner');
  var iName = inputs[0], iCertType = inputs[1], iCertNo = inputs[2], iMobile = inputs[3],
      iCaptcha = inputs[4], iSms = inputs[5], iBranch = inputs[6], iQty = inputs[7], iDate = inputs[8];
  if (!iCaptcha) { return; }

  // 初始值还原成“刚打开”的状态
  iCertType.value = '';
  iQty.value = '1';

  // 这 3 个字段是“下拉选择”控件（el-select / el-date-picker 样式），
  // 直接往 input 写 value 不算数——mockState 只有真的点了选项才会变（模拟 Vue 的选中值）
  var mockState = { certType: '', branch: '', date: '' };

  var _st = document.createElement('style');
  _st.textContent = '.el-select-dropdown{background:#fff;border:1px solid #e4e7ed;border-radius:4px;box-shadow:0 2px 12px rgba(0,0,0,.1);} ' +
    '.el-select-dropdown__list{list-style:none;margin:0;padding:6px 0;max-height:220px;overflow:auto;} ' +
    '.el-select-dropdown__item{padding:0 14px;line-height:30px;cursor:pointer;font-size:13px;} ' +
    '.el-select-dropdown__item:hover{background:#f5f7fa;} ' +
    '.el-picker-panel .el-date-table{border-collapse:collapse;} ' +
    '.el-picker-panel .el-date-table td{padding:2px 4px;text-align:center;cursor:pointer;min-width:24px;} ' +
    '.el-picker-panel .el-date-table td.available:hover{background:#f2f6fc;} ' +
    '.el-picker-panel .el-date-picker__header{display:flex;align-items:center;gap:6px;justify-content:center;margin-bottom:4px;} ' +
    '.el-picker-panel .el-date-picker__header-label{font-size:13px;} ' +
    '.el-picker-panel .el-picker-panel__icon-btn{border:none;background:none;cursor:pointer;font-size:16px;width:22px;}';
  document.head.appendChild(_st);

  /* ---------- el-select 风格下拉（证件类型 / 兑换网点） ---------- */
  function setupElSelect(input, options, key) {
    var box = input.closest ? input.closest('.el-select') : null;
    if (!box) { return; }
    var dd = box.querySelector('.el-select-dropdown');
    if (!dd) { return; }
    dd.innerHTML = '<ul class="el-scrollbar__view el-select-dropdown__list">' + options.map(function (o) {
      return '<li class="el-select-dropdown__item"><span>' + o + '</span></li>';
    }).join('') + '</ul>';

    function hide() { dd.style.display = 'none'; }

    box.addEventListener('click', function (ev) {
      var li = ev.target.closest ? ev.target.closest('.el-select-dropdown__item') : null;
      if (li) {
        var t = (li.textContent || '').trim();
        input.value = t;
        mockState[key] = t;
        hide();
        return;
      }
      dd.style.display = 'block';
    });
    document.addEventListener('click', function (ev) {
      if (ev.target !== input && !(ev.target.closest && ev.target.closest('.el-select') === box)) {
        hide();
      }
    });
  }
  setupElSelect(iCertType, ['第二代居民身份证', '户口簿', '护照'], 'certType');
  setupElSelect(iBranch, ['临颍县支行', '城关支行', '王岗支行'], 'branch');

  /* ---------- el-date-picker 风格日期面板 ---------- */
  var datePanel = null;
  var viewY = new Date().getFullYear();
  var viewM = new Date().getMonth() + 1;

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function renderDatePanel() {
    if (!datePanel) { return; }
    var firstDow = new Date(viewY, viewM - 1, 1).getDay();
    var days = new Date(viewY, viewM, 0).getDate();
    var cells = [];
    for (var i = 0; i < firstDow; i++) { cells.push('<td></td>'); }
    for (var d = 1; d <= days; d++) {
      cells.push('<td class="available"><div class="el-date-table__cell">' + d + '</div></td>');
    }
    while (cells.length % 7 !== 0) { cells.push('<td></td>'); }
    var rows = '';
    for (var r = 0; r < cells.length; r += 7) { rows += '<tr>' + cells.slice(r, r + 7).join('') + '</tr>'; }

    datePanel.innerHTML =
      '<div class="el-picker-panel__body-wrapper"><div class="el-picker-panel__body">' +
      '<div class="el-date-picker__header">' +
      '<button type="button" class="el-picker-panel__icon-btn el-date-picker__prev-btn">‹</button>' +
      '<span class="el-date-picker__header-label">' + viewY + ' 年</span>' +
      '<span class="el-date-picker__header-label">' + viewM + ' 月</span>' +
      '<button type="button" class="el-picker-panel__icon-btn el-date-picker__next-btn">›</button>' +
      '</div>' +
      '<table class="el-date-table"><tbody>' + rows + '</tbody></table>' +
      '</div></div>';

    datePanel.querySelector('.el-date-picker__prev-btn').addEventListener('click', function (e) {
      e.stopPropagation();
      viewM--; if (viewM < 1) { viewM = 12; viewY--; }
      renderDatePanel();
    });
    datePanel.querySelector('.el-date-picker__next-btn').addEventListener('click', function (e) {
      e.stopPropagation();
      viewM++; if (viewM > 12) { viewM = 1; viewY++; }
      renderDatePanel();
    });
    Array.prototype.forEach.call(datePanel.querySelectorAll('td.available'), function (td) {
      td.addEventListener('click', function (e) {
        e.stopPropagation();
        var dd = parseInt(td.textContent, 10);
        var val = viewY + '-' + pad2(viewM) + '-' + pad2(dd);
        iDate.value = val;
        mockState.date = val;
        datePanel.style.display = 'none';
      });
    });
  }

  function ensureDatePanel() {
    if (datePanel) { return datePanel; }
    datePanel = document.createElement('div');
    datePanel.className = 'el-picker-panel el-date-picker';
    datePanel.style.cssText = 'position:absolute;z-index:99998;background:#fff;border:1px solid #dcdfe6;border-radius:4px;box-shadow:0 2px 12px rgba(0,0,0,.15);padding:8px;display:none;font-size:13px;';
    document.body.appendChild(datePanel);
    renderDatePanel();
    return datePanel;
  }

  iDate.addEventListener('click', function (e) {
    e.stopPropagation();
    var p = ensureDatePanel();
    var r = iDate.getBoundingClientRect();
    p.style.left = (r.left + window.scrollX) + 'px';
    p.style.top = (r.bottom + window.scrollY + 4) + 'px';
    p.style.display = 'block';
  });
  document.addEventListener('click', function (e) {
    if (datePanel && e.target !== iDate && !(e.target.closest && e.target.closest('.el-picker-panel.el-date-picker'))) {
      datePanel.style.display = 'none';
    }
  });

  /* ---------- 图形验证码（现画 + 可刷新） ---------- */
  var CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
  var captchaText = '';
  var cvs = document.createElement('canvas');
  cvs.width = 120;
  cvs.height = 40;

  function rnd(n) { return Math.floor(Math.random() * n); }

  function newCaptcha() {
    var ctx = cvs.getContext('2d');
    var w = cvs.width, h = cvs.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#f3f6fb';
    ctx.fillRect(0, 0, w, h);
    var i;
    for (i = 0; i < 5; i++) {
      ctx.strokeStyle = 'rgba(' + (120 + rnd(100)) + ',' + (120 + rnd(100)) + ',' + (120 + rnd(100)) + ',0.55)';
      ctx.beginPath();
      ctx.moveTo(rnd(w), rnd(h));
      ctx.lineTo(rnd(w), rnd(h));
      ctx.stroke();
    }
    for (i = 0; i < 70; i++) {
      ctx.fillStyle = 'rgba(' + (90 + rnd(130)) + ',' + (90 + rnd(130)) + ',' + (90 + rnd(130)) + ',0.5)';
      ctx.fillRect(rnd(w), rnd(h), 1, 1);
    }
    captchaText = '';
    for (i = 0; i < 4; i++) {
      var ch = CHARS.charAt(rnd(CHARS.length));
      captchaText += ch;
      ctx.save();
      var x = 14 + i * 26 + rnd(3);
      var y = 28 + rnd(5) - 2;
      ctx.translate(x, y);
      ctx.rotate((rnd(24) - 12) * Math.PI / 180);
      ctx.font = 'bold 26px Arial, Helvetica, sans-serif';
      ctx.fillStyle = 'rgb(' + rnd(70) + ',' + rnd(70) + ',' + rnd(70) + ')';
      ctx.fillText(ch, 0, 0);
      ctx.restore();
    }
    var url = cvs.toDataURL('image/png');
    all('img.el-image__inner').forEach(function (im) {
      im.src = url;
      im.style.width = '120px';
      im.style.height = '40px';
      im.style.cursor = 'pointer';
      im.title = '点击刷新验证码';
    });
    iCaptcha.value = '';
    window.__mockCaptcha = captchaText;   // 调试用：真值
  }

  all('img.el-image__inner').forEach(function (im) {
    im.classList.add('captcha-img');   // 让脚本的验证码定位兜底分支能找到它
    im.addEventListener('click', newCaptcha);
  });
  all('span').filter(function (s) { return txt(s).indexOf('看不清') >= 0; }).forEach(function (s) {
    s.style.cursor = 'pointer';
    s.addEventListener('click', newCaptcha);
  });

  /* ---------- 获取短信验证码：已获取 → 15s → 恢复 ---------- */
  all('button.submitButton').filter(function (b) { return txt(b).indexOf('短信验证码') >= 0; }).forEach(function (btn) {
    var sp = btn.querySelector('span') || btn;
    var orig = txt(sp);
    btn.addEventListener('click', function () {
      if (btn.disabled) { return; }
      sp.textContent = '已获取';
      btn.disabled = true;
      setTimeout(function () {
        sp.textContent = orig;
        btn.disabled = false;
      }, 15000);
    });
  });

  /* ---------- 提交 → 确定预约 ---------- */
  var submitBtn = all('button.submitButton').filter(function (b) { return txt(b) === '提交'; })[0];
  var msgEl = null;

  function showMsg(text, ok) {
    if (!msgEl) {
      msgEl = document.createElement('div');
      msgEl.style.cssText = 'text-align:center;font-size:13px;margin-top:8px;min-height:20px;';
      (submitBtn.closest('.buttonWrap') || document.body).appendChild(msgEl);
    }
    msgEl.style.color = ok ? '#13a25f' : '#e74c3c';
    msgEl.textContent = text || '';
  }

  if (submitBtn) {
    var subSp = submitBtn.querySelector('span') || submitBtn;
    subSp.textContent = '确定预约';

    // 必须先填「短信验证码」才能点：短信验证码不够 4 位时按钮禁用
    var refreshSubmitEnabled = function () {
      if (subSp.textContent === '已预约') { return; }
      submitBtn.disabled = (iSms.value || '').trim().length < 4;
    };
    iSms.addEventListener('input', refreshSubmitEnabled);
    refreshSubmitEnabled();

    submitBtn.addEventListener('click', function () {
      if (submitBtn.disabled) { return; }
      var name = (iName.value || '').trim();
      var cert = (iCertNo.value || '').trim();
      var mob = (iMobile.value || '').trim();
      var cap = (iCaptcha.value || '').trim();
      var sms = (iSms.value || '').trim();
      if (!name) { showMsg('请填写姓名', false); return; }
      if (!mockState.certType) { showMsg('请选择证件类型', false); return; }
      if (!/^\d{17}[\dXx]$/.test(cert)) { showMsg('证件号码格式不正确（需 18 位）', false); return; }
      if (!/^1\d{10}$/.test(mob)) { showMsg('手机号码格式不正确', false); return; }
      if (!mockState.branch) { showMsg('请选择兑换网点', false); return; }
      if (!mockState.date) { showMsg('请选择兑换日期', false); return; }
      if (!cap) { showMsg('请填写图形验证码', false); return; }
      if (!sms) { showMsg('请填写短信验证码', false); return; }
      if (cap.toLowerCase() !== captchaText.toLowerCase()) {
        showMsg('图形验证码错误，请重新输入', false);
        newCaptcha();
        return;
      }
      subSp.textContent = '已预约';
      submitBtn.disabled = true;
      showMsg('预约成功：' + name + ' · 预约数量 ' + iQty.value + (iBranch.value ? ' · ' + iBranch.value : ''), true);
      setTimeout(function () {
        subSp.textContent = '确定预约';
        refreshSubmitEnabled();
      }, 15000);
    });
  }

  newCaptcha();
})();
