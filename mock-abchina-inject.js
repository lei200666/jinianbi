/* 模拟预约页交互层
 * 页面外观来自当前真实中国农业银行预约流程页面的渲染结果（DOM + 当前样式表）。
 * 本文件只负责“本地模拟”交互：页面跳转、预约提示弹窗、三级网点选择、
 * 日期面板、图形验证码、获取短信验证码、提交反馈。
 */
(function () {
  'use strict';

  function all(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }
  function text(el) {
    return String((el && el.textContent) || '').replace(/\s+/g, ' ').trim();
  }
  function on(el, ev, fn, cap) {
    if (el) {
      el.addEventListener(ev, fn, !!cap);
    }
  }
  function isVisible(el) {
    if (!el) {
      return false;
    }
    var cs = window.getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') {
      return false;
    }
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }
  function pad2(n) {
    return (n < 10 ? '0' : '') + n;
  }
  function toast(message, type) {
    var box = document.createElement('div');
    box.className = 'el-message el-message--' + (type || 'info');
    box.style.position = 'fixed';
    box.style.left = '50%';
    box.style.top = '20px';
    box.style.transform = 'translateX(-50%)';
    box.style.zIndex = '99999';
    box.style.minWidth = '360px';
    var p = document.createElement('p');
    p.className = 'el-message__content';
    p.textContent = message;
    box.appendChild(p);
    document.body.appendChild(box);
    setTimeout(function () {
      if (box.parentNode) {
        box.parentNode.removeChild(box);
      }
    }, 2600);
  }
  function unlockPageScroll() {
    try {
      document.documentElement.classList.remove('el-popup-parent--hidden');
      if (document.body) {
        document.body.classList.remove('el-popup-parent--hidden');
      }
      if (document.documentElement.style.overflow === 'hidden') {
        document.documentElement.style.overflow = '';
      }
      if (document.body && document.body.style.overflow === 'hidden') {
        document.body.style.overflow = '';
      }
    } catch (e) {}
  }
  unlockPageScroll();

  /* ---------------- 首页 ---------------- */
  function initIndex() {
    var order = document.querySelector('.order-button');
    if (!order) {
      return false;
    }
    on(order, 'click', function (e) {
      e.preventDefault();
      e.stopImmediatePropagation();
      location.href = 'abc-list.html?v=5';
    }, true);
    return true;
  }

  /* ---------------- 发行计划（预约入口 + 预约提示） ---------------- */
  function initList() {
    var bookBtns = all('.basic-button').filter(function (b) {
      return text(b) === '预约';
    });
    if (!bookBtns.length) {
      return false;
    }
    var dialogs = all('.el-dialog__wrapper');
    var bookKinds = bookBtns.map(function (b) {
      var box = b.closest ? b.closest('.main-box') : null;
      var t = text(box || b).replace(/\s+/g, '');
      return (/纪念钞|贺岁钞/.test(t) && !/纪念币/.test(t)) ? 'note' : 'coin';
    });
    var vModal = null;

    function closeAll() {
      dialogs.forEach(function (d) {
        d.style.display = 'none';
      });
      if (vModal && vModal.parentNode) {
        vModal.parentNode.removeChild(vModal);
      }
      vModal = null;
      document.body.style.overflow = '';
      document.body.classList.remove('el-popup-parent--hidden');
    }
    function openDialog(idx) {
      closeAll();
      var dlg = dialogs[idx];
      if (!dlg) {
        return;
      }
      vModal = document.createElement('div');
      vModal.className = 'v-modal';
      vModal.style.zIndex = '2000';
      document.body.appendChild(vModal);
      document.body.classList.add('el-popup-parent--hidden');
      dlg.style.zIndex = '2001';
      dlg.style.display = 'block';
    }

    bookBtns.forEach(function (btn, idx) {
      on(btn, 'click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        openDialog(idx);
      });
    });
    dialogs.forEach(function (dlg, idx) {
      var btns = all('button', dlg);
      var no = btns.filter(function (b) { return /不同意/.test(text(b)); })[0];
      var yes = btns.filter(function (b) { return /同意.*预约/.test(text(b)) && !/不同意/.test(text(b)); })[0];
      var x = dlg.querySelector('.el-dialog__headerbtn');
      on(x, 'click', function (e) {
        e.preventDefault();
        closeAll();
      });
      on(no, 'click', function (e) {
        e.preventDefault();
        location.href = 'abc-index.html?v=5';
      });
      on(yes, 'click', function (e) {
        e.preventDefault();
        location.href = 'abc-real.html?v=5&kind=' + (bookKinds[idx] || 'coin');
      });
      on(dlg, 'click', function (e) {
        if (e.target === dlg) {
          closeAll();
        }
      });
    });
    all('.basic-button').forEach(function (b) {
      if (text(b) !== '预约') {
        on(b, 'click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          toast('模拟练习页：该功能未开放', 'info');
        });
      }
    });
    return true;
  }

  /* ---------------- 预约表单 ---------------- */
  function initForm() {
    var inputs = all('input.el-input__inner').filter(isVisible);
    if (inputs.length < 9 || !document.querySelector('.information-item')) {
      return false;
    }
    var iName = inputs[0];
    var iCertType = inputs[1];
    var iCertNo = inputs[2];
    var iMobile = inputs[3];
    var iCaptcha = inputs[4];
    var iSms = inputs[5];
    var iBranch = inputs[6];
    var iQty = inputs[7];
    var iDate = inputs[8];

    // 预约类型：币（枚）/ 钞（张）。由产品列表页通过 ?kind=note|coin 传入，缺省按币处理
    var kindParam = '';
    try {
      kindParam = new URLSearchParams(location.search).get('kind') || '';
    } catch (e) {}
    var isNote = kindParam === 'note';
    var unitChar = isNote ? '张' : '枚';
    all('span').forEach(function (sp) {
      var tx = sp.textContent || '';
      if (/每人0-20[枚张]/.test(tx)) {
        sp.textContent = tx.replace(/0-20[枚张]/, '0-20' + unitChar).replace(/\*[枚张]/g, '*' + unitChar);
      }
    });

    var state = {
      certType: '身份证',
      branchValues: [],
      branchDone: false,
      date: '',
      submitted: false
    };

    // 真实页面打开时的初始值
    iCertType.value = '身份证';
    iQty.value = '10';

    /* ---------- 通用提示 ---------- */
    var nameCounter = null;
    try {
      nameCounter = iName.closest('.el-input').querySelector('.el-input__count-inner');
    } catch (e) {}
    function updateNameCounter() {
      if (nameCounter) {
        nameCounter.textContent = ' ' + String(iName.value || '').length + '/20 ';
      }
    }
    on(iName, 'input', updateNameCounter);
    updateNameCounter();

    /* ---------- el-select 下拉（证件类型 / 三级网点） ---------- */
    var openDropdown = null;
    function closeDropdown() {
      if (!openDropdown) {
        return;
      }
      openDropdown.dd.style.display = 'none';
      if (openDropdown.box) {
        openDropdown.box.classList.remove('is-focus');
      }
      openDropdown = null;
    }
    function getDropdown(box) {
      if (box.__mockDD) {
        return box.__mockDD;
      }
      var old = box.querySelector('.el-select-dropdown');
      if (old && old.parentNode) {
        old.parentNode.removeChild(old);
      }
      var dd = document.createElement('div');
      dd.className = 'el-select-dropdown el-popper';
      dd.setAttribute('x-placement', 'bottom-start');
      dd.style.display = 'none';
      dd.style.position = 'absolute';
      dd.style.zIndex = '2003';
      document.body.appendChild(dd);
      box.__mockDD = dd;
      return dd;
    }
    function fillDropdown(dd, options) {
      dd.innerHTML = '';
      var scroll = document.createElement('div');
      scroll.className = 'el-scrollbar';
      var wrap = document.createElement('div');
      wrap.className = 'el-select-dropdown__wrap el-scrollbar__wrap el-scrollbar__wrap--hidden-default';
      var ul = document.createElement('ul');
      ul.className = 'el-scrollbar__view el-select-dropdown__list';
      options.forEach(function (opt) {
        var li = document.createElement('li');
        li.className = 'el-select-dropdown__item';
        var span = document.createElement('span');
        span.textContent = typeof opt === 'string' ? opt : opt.name;
        li.appendChild(span);
        ul.appendChild(li);
      });
      wrap.appendChild(ul);
      scroll.appendChild(wrap);
      dd.appendChild(scroll);
      var arrow = document.createElement('div');
      arrow.className = 'popper__arrow';
      arrow.setAttribute('x-arrow', '');
      arrow.style.left = '35px';
      dd.appendChild(arrow);
    }
    function openSelect(box, input, options, onPick) {
      closeDropdown();
      closeDatePanel();
      var dd = getDropdown(box);
      fillDropdown(dd, options);
      dd.style.display = 'block';
      dd.style.minWidth = Math.max(Math.round(input.getBoundingClientRect().width), 100) + 'px';
      var r = input.getBoundingClientRect();
      var ph = dd.offsetHeight || 200;
      var top = r.bottom + window.pageYOffset + 4;
      if (r.bottom + ph + 4 > window.innerHeight) {
        top = Math.max(0, r.top + window.pageYOffset - ph - 4);
      }
      dd.style.left = (r.left + window.pageXOffset) + 'px';
      dd.style.top = top + 'px';
      var items = all('.el-select-dropdown__item', dd);
      items.forEach(function (li, idx) {
        on(li, 'mouseenter', function () {
          items.forEach(function (x) { x.classList.remove('hover'); });
          li.classList.add('hover');
        });
        on(li, 'mouseleave', function () {
          li.classList.remove('hover');
        });
        on(li, 'click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          onPick(options[idx], idx);
          closeDropdown();
        });
      });
      openDropdown = { box: box, dd: dd };
      box.classList.add('is-focus');
    }
    function bindSelect(box, input, getOptions, onPick) {
      on(box, 'click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        if (openDropdown && openDropdown.box === box) {
          closeDropdown();
          return;
        }
        var options = typeof getOptions === 'function' ? getOptions() : getOptions;
        openSelect(box, input, options, onPick);
      });
    }
    function findExistingDropdown() {
      return openDropdown && openDropdown.box && openDropdown.box.contains(document.activeElement) ? openDropdown : null;
    }
    on(document, 'mousedown', function (e) {
      if (openDropdown && !openDropdown.dd.contains(e.target) && !openDropdown.box.contains(e.target)) {
        closeDropdown();
      }
      if (datePanelOpen && !datePanel.contains(e.target) && !(e.target.closest && e.target.closest('.el-date-editor'))) {
        closeDatePanel();
      }
    });

    // 证件类型：真实站点只提供“身份证”
    var certBox = iCertType.closest('.el-select');
    bindSelect(certBox, iCertType, ['身份证'], function (val) {
      iCertType.value = val;
      state.certType = val;
    });

    // 兑换网点：省分行 → 市分行 → 支行/网点（逐级追加，与真实页面一致）
    var ORGS = window.__ABC_ORGS__ || null;
    function toOrgs(arr) {
      return (arr || []).map(function (x) {
        return Array.isArray(x) ? { code: x[0], name: x[1] } : { code: x.code, name: x.name };
      });
    }
    var provinceOpts = ORGS ? toOrgs(ORGS.provinces) : [];
    var citiesByProv = {};
    var branchesByCity = {};
    var outletsByBranch = {};
    if (ORGS) {
      Object.keys(ORGS.cities || {}).forEach(function (k) { citiesByProv[k] = toOrgs(ORGS.cities[k]); });
      Object.keys(ORGS.branches || {}).forEach(function (k) { branchesByCity[k] = toOrgs(ORGS.branches[k]); });
      Object.keys(ORGS.outlets || {}).forEach(function (k) { outletsByBranch[k] = toOrgs(ORGS.outlets[k]); });
    }

    var branchBox = iBranch.closest('.el-select');
    var branchContent = branchBox ? branchBox.parentElement : null;
    var branchBoxes = branchBox ? [branchBox] : [];
    var branchInputs = [iBranch];

    function removeBranchLevelsAfter(level) {
      for (var i = branchBoxes.length - 1; i > level; i--) {
        if (branchBoxes[i] && branchBoxes[i].parentNode) {
          branchBoxes[i].parentNode.removeChild(branchBoxes[i]);
        }
      }
      branchBoxes.length = level + 1;
      branchInputs.length = level + 1;
      state.branchValues.length = level + 1;
      state.branchDone = false;
    }
    function addBranchSelect(level, options) {
      if (!branchContent) {
        return null;
      }
      removeBranchLevelsAfter(level - 1);
      var clone = branchBoxes[0].cloneNode(true);
      var inp = clone.querySelector('input.el-input__inner');
      inp.value = '';
      inp.setAttribute('placeholder', '请选择兑换网点');
      branchContent.appendChild(clone);
      branchBoxes[level] = clone;
      branchInputs[level] = inp;
      bindSelect(clone, inp, options, function (opt) {
        var val = opt && opt.name ? opt.name : opt;
        var code = opt && opt.code ? opt.code : '';
        inp.value = val;
        state.branchValues[level] = val;
        var next = [];
        if (level === 0) {
          next = citiesByProv[code] || [];
        } else if (level === 1) {
          next = branchesByCity[code] || [];
        } else if (level === 2) {
          next = outletsByBranch[code] || [];
        }
        if (next.length) {
          addBranchSelect(level + 1, next);
          state.branchDone = false;
        } else {
          state.branchDone = true;
        }
      });
      return clone;
    }
    if (branchBox) {
      bindSelect(branchBox, iBranch, provinceOpts, function (opt) {
        var val = opt && opt.name ? opt.name : opt;
        var code = opt && opt.code ? opt.code : '';
        iBranch.value = val;
        state.branchValues = [val];
        var next = citiesByProv[code] || [];
        if (next.length) {
          addBranchSelect(1, next);
          state.branchDone = false;
        } else {
          state.branchDone = true;
        }
      });
    }

    /* ---------- 日期面板（复制 Element UI 真实面板结构） ---------- */
    var DATE_MIN = '2027-01-05';
    var DATE_MAX = '2027-01-11';
    var datePanel = null;
    var datePanelOpen = false;
    var now = new Date();
    var dateViewY = now.getFullYear();
    var dateViewM = now.getMonth() + 1;

    function ensureDatePanel() {
      if (datePanel) {
        return datePanel;
      }
      datePanel = document.createElement('div');
      datePanel.className = 'el-picker-panel el-date-picker el-popper';
      datePanel.setAttribute('x-placement', 'bottom-start');
      datePanel.style.display = 'none';
      datePanel.style.position = 'absolute';
      datePanel.style.zIndex = '2003';
      datePanel.innerHTML =
        '<div class="el-picker-panel__body-wrapper">' +
          '<div class="el-picker-panel__body">' +
            '<div class="el-date-picker__header">' +
              '<button type="button" aria-label="前一年" class="el-picker-panel__icon-btn el-date-picker__prev-btn el-icon-d-arrow-left"></button>' +
              '<button type="button" aria-label="上个月" class="el-picker-panel__icon-btn el-date-picker__prev-btn el-icon-arrow-left"></button>' +
              '<span role="button" class="el-date-picker__header-label" data-role="year"></span>' +
              '<span role="button" class="el-date-picker__header-label" data-role="month"></span>' +
              '<button type="button" aria-label="后一年" class="el-picker-panel__icon-btn el-date-picker__next-btn el-icon-d-arrow-right"></button>' +
              '<button type="button" aria-label="下个月" class="el-picker-panel__icon-btn el-date-picker__next-btn el-icon-arrow-right"></button>' +
            '</div>' +
            '<div class="el-picker-panel__content">' +
              '<table cellspacing="0" cellpadding="0" class="el-date-table"><tbody></tbody></table>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="el-picker-panel__footer" style="display: none;"></div>' +
        '<div x-arrow="" class="popper__arrow" style="left: 35px;"></div>';
      document.body.appendChild(datePanel);
      on(datePanel, 'mousedown', function (e) {
        e.preventDefault();
      });
      on(datePanel.querySelector('.el-icon-d-arrow-left'), 'click', function () { dateViewY--; renderDatePanel(); });
      on(datePanel.querySelector('.el-icon-arrow-left'), 'click', function () {
        dateViewM--;
        if (dateViewM < 1) { dateViewM = 12; dateViewY--; }
        renderDatePanel();
      });
      on(datePanel.querySelector('.el-icon-d-arrow-right'), 'click', function () { dateViewY++; renderDatePanel(); });
      on(datePanel.querySelector('.el-icon-arrow-right'), 'click', function () {
        dateViewM++;
        if (dateViewM > 12) { dateViewM = 1; dateViewY++; }
        renderDatePanel();
      });
      return datePanel;
    }
    function inDateRange(y, m, d) {
      if (!state.branchDone) {
        return false;
      }
      var s = y + '-' + pad2(m) + '-' + pad2(d);
      return s >= DATE_MIN && s <= DATE_MAX;
    }
    function renderDatePanel() {
      if (!datePanel) {
        return;
      }
      datePanel.querySelector('[data-role=year]').textContent = dateViewY + ' 年';
      datePanel.querySelector('[data-role=month]').textContent = dateViewM + ' 月';
      var tbody = datePanel.querySelector('.el-date-table tbody');
      tbody.innerHTML = '';
      var head = document.createElement('tr');
      ['日', '一', '二', '三', '四', '五', '六'].forEach(function (w) {
        var th = document.createElement('th');
        th.textContent = w;
        head.appendChild(th);
      });
      tbody.appendChild(head);

      var firstDow = new Date(dateViewY, dateViewM - 1, 1).getDay();
      var daysInMonth = new Date(dateViewY, dateViewM, 0).getDate();
      var prevMonthDays = new Date(dateViewY, dateViewM - 1, 0).getDate();
      var todayStr = new Date().getFullYear() + '-' + pad2(new Date().getMonth() + 1) + '-' + pad2(new Date().getDate());
      var cells = [];
      for (var i = firstDow - 1; i >= 0; i--) {
        cells.push({ day: prevMonthDays - i, cls: 'prev-month disabled', avail: false });
      }
      for (var d = 1; d <= daysInMonth; d++) {
        var ds = dateViewY + '-' + pad2(dateViewM) + '-' + pad2(d);
        var avail = inDateRange(dateViewY, dateViewM, d);
        var cls = 'normal' + (avail ? ' available' : ' disabled');
        if (ds === todayStr) { cls += ' today'; }
        if (ds === state.date) { cls += ' current'; }
        cells.push({ day: d, cls: cls, avail: avail, date: ds });
      }
      var nextDay = 1;
      while (cells.length % 7 !== 0 || cells.length < 42) {
        cells.push({ day: nextDay++, cls: 'next-month disabled', avail: false });
      }
      for (var r = 0; r < cells.length; r += 7) {
        var tr = document.createElement('tr');
        tr.className = 'el-date-table__row';
        for (var c = 0; c < 7; c++) {
          var cell = cells[r + c];
          var td = document.createElement('td');
          td.className = cell.cls;
          var div = document.createElement('div');
          var span = document.createElement('span');
          span.textContent = ' ' + cell.day + ' ';
          div.appendChild(span);
          td.appendChild(div);
          if (cell.avail) {
            (function (dateStr) {
              on(td, 'click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                iDate.value = dateStr;
                state.date = dateStr;
                closeDatePanel();
              });
            })(cell.date);
          }
          tr.appendChild(td);
        }
        tbody.appendChild(tr);
      }
    }
    function closeDatePanel() {
      if (datePanel) {
        datePanel.style.display = 'none';
      }
      datePanelOpen = false;
    }
    function openDatePanel() {
      closeDropdown();
      var p = ensureDatePanel();
      if (!state.date) {
        dateViewY = now.getFullYear();
        dateViewM = now.getMonth() + 1;
      }
      datePanelOpen = true;
      p.style.display = 'block';
      renderDatePanel();
      var r = iDate.getBoundingClientRect();
      var ph = p.offsetHeight || 260;
      var top = r.bottom + window.pageYOffset + 4;
      var placement = 'bottom-start';
      if (r.bottom + ph + 4 > window.innerHeight) {
        top = Math.max(0, r.top + window.pageYOffset - ph - 4);
        placement = 'top-start';
      }
      p.setAttribute('x-placement', placement);
      p.style.left = (r.left + window.pageXOffset) + 'px';
      p.style.top = top + 'px';
    }
    on(iDate, 'focus', openDatePanel);
    on(iDate, 'click', function (e) {
      e.stopPropagation();
      openDatePanel();
    });
    on(iDate, 'change', function () {
      var v = String(iDate.value || '').trim();
      if (/^\d{4}-\d{2}-\d{2}$/.test(v) && v >= DATE_MIN && v <= DATE_MAX) {
        state.date = v;
      } else {
        iDate.value = '';
        state.date = '';
      }
    });

    /* ---------- 图形验证码 ---------- */
    var CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    var captchaText = '';
    var canvas = document.createElement('canvas');
    canvas.width = 78;
    canvas.height = 24;
    var capImg = document.createElement('img');
    capImg.className = 'el-image__inner captcha-img';
    capImg.alt = '验证码';
    capImg.width = 78;
    capImg.height = 24;
    capImg.style.width = '78px';
    capImg.style.height = '24px';
    capImg.style.cursor = 'pointer';
    capImg.title = '点击刷新验证码';

    var elImage = all('.el-image').filter(isVisible)[0];
    if (elImage) {
      elImage.innerHTML = '';
      elImage.appendChild(capImg);
    }

    function rnd(n) {
      return Math.floor(Math.random() * n);
    }
    function newCaptcha() {
      var ctx = canvas.getContext('2d');
      var w = canvas.width;
      var h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);
      var i;
      for (i = 0; i < 3; i++) {
        ctx.strokeStyle = 'rgba(' + (120 + rnd(100)) + ',' + (120 + rnd(100)) + ',' + (120 + rnd(100)) + ',0.55)';
        ctx.beginPath();
        ctx.moveTo(rnd(w), rnd(h));
        ctx.lineTo(rnd(w), rnd(h));
        ctx.stroke();
      }
      for (i = 0; i < 30; i++) {
        ctx.fillStyle = 'rgba(' + (90 + rnd(130)) + ',' + (90 + rnd(130)) + ',' + (90 + rnd(130)) + ',0.5)';
        ctx.fillRect(rnd(w), rnd(h), 1, 1);
      }
      captchaText = '';
      for (i = 0; i < 4; i++) {
        var ch = CHARS.charAt(rnd(CHARS.length));
        captchaText += ch;
        ctx.save();
        var x = 4 + i * 18 + rnd(2);
        var y = 18 + rnd(3) - 1;
        ctx.translate(x, y);
        ctx.rotate((rnd(20) - 10) * Math.PI / 180);
        ctx.font = 'bold 17px Arial, Helvetica, sans-serif';
        ctx.fillStyle = 'rgb(' + rnd(70) + ',' + rnd(70) + ',' + rnd(70) + ')';
        ctx.fillText(ch, 0, 0);
        ctx.restore();
      }
      capImg.src = canvas.toDataURL('image/png');
      iCaptcha.value = '';
      window.__mockCaptcha = captchaText;
    }
    on(capImg, 'click', newCaptcha);
    all('span').filter(function (s) {
      return isVisible(s) && text(s).indexOf('看不清') >= 0;
    }).forEach(function (s) {
      s.style.cursor = 'pointer';
      on(s, 'click', newCaptcha);
    });
    newCaptcha();

    /* ---------- 获取短信验证码：已获取 → 15 秒 → 获取短信验证码 ---------- */
    var smsBtn = all('button.submitButton').filter(function (b) {
      return isVisible(b) && /短信验证码/.test(text(b));
    })[0];
    if (smsBtn) {
      var smsSpan = smsBtn.querySelector('span') || smsBtn;
      var smsOrig = text(smsSpan) || '获取短信验证码';
      on(smsBtn, 'click', function (e) {
        e.preventDefault();
        if (smsBtn.disabled) {
          return;
        }
        if (!/^1\d{10}$/.test(String(iMobile.value || '').trim())) {
          toast('请填写正确的手机号码', 'warning');
          return;
        }
        smsSpan.textContent = '已获取';
        smsBtn.disabled = true;
        smsBtn.classList.add('is-disabled');
        setTimeout(function () {
          smsSpan.textContent = smsOrig;
          smsBtn.disabled = false;
          smsBtn.classList.remove('is-disabled');
        }, 15000);
      });
    }

    /* ---------- 预约数量 ---------- */
    var qtyNumber = iQty.closest('.el-input-number');
    var qtyDec = qtyNumber ? qtyNumber.querySelector('.el-input-number__decrease') : null;
    var qtyInc = qtyNumber ? qtyNumber.querySelector('.el-input-number__increase') : null;
    function syncQtyButtons() {
      var n = parseInt(String(iQty.value || '').trim(), 10);
      if (!isFinite(n)) {
        n = 0;
      }
      if (qtyDec) {
        qtyDec.classList.toggle('is-disabled', n <= 0);
      }
      if (qtyInc) {
        qtyInc.classList.toggle('is-disabled', n >= 20);
      }
      iQty.setAttribute('aria-valuenow', String(n));
    }
    function setQty(n) {
      if (!isFinite(n)) {
        n = 0;
      }
      n = Math.max(0, Math.min(20, n));
      iQty.value = String(n);
      iQty.setAttribute('aria-valuenow', String(n));
      iQty.dispatchEvent(new Event('input', { bubbles: true }));
      iQty.dispatchEvent(new Event('change', { bubbles: true }));
      syncQtyButtons();
    }
    on(qtyDec, 'click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var n = parseInt(String(iQty.value || '').trim(), 10);
      setQty((isFinite(n) ? n : 0) - 1);
    });
    on(qtyInc, 'click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var n = parseInt(String(iQty.value || '').trim(), 10);
      setQty((isFinite(n) ? n : 0) + 1);
    });
    on(iQty, 'input', function () {
      var v = String(iQty.value || '').replace(/[^\d]/g, '').slice(0, 2);
      if (iQty.value !== v) {
        iQty.value = v;
      }
      syncQtyButtons();
    });
    on(iQty, 'blur', function () {
      var n = parseInt(String(iQty.value || '').trim(), 10);
      setQty(isFinite(n) ? n : 0);
    });
    syncQtyButtons();

    /* ---------- 提交（等短信验证码填好才可点） ---------- */
    var submitBtn = all('button.submitButton').filter(function (b) {
      return isVisible(b) && text(b) === '提交';
    })[0];
    var submitSpan = submitBtn ? (submitBtn.querySelector('span') || submitBtn) : null;
    var submitOrig = submitSpan ? text(submitSpan) : '提交';

    on(submitBtn, 'click', function (e) {
      e.preventDefault();
      if (!submitBtn || state.submitted) {
        return;
      }
      var name = String(iName.value || '').trim();
      var certNo = String(iCertNo.value || '').trim();
      var mobile = String(iMobile.value || '').trim();
      var cap = String(iCaptcha.value || '').trim();
      var sms = String(iSms.value || '').trim();
      var qty = parseInt(String(iQty.value || '').trim(), 10);
      if (!name) { toast('请填写姓名', 'error'); return; }
      if (!state.certType) { toast('请选择证件类型', 'error'); return; }
      if (!/^\d{17}[\dXx]$/.test(certNo)) { toast('证件号码格式不正确（需 18 位）', 'error'); return; }
      if (!/^1\d{10}$/.test(mobile)) { toast('手机号码格式不正确', 'error'); return; }
      if (!cap) { toast('请填写图形验证码', 'error'); return; }
      if (cap.toLowerCase() !== captchaText.toLowerCase()) {
        toast('图形验证码错误，请重新输入', 'error');
        newCaptcha();
        return;
      }
      if (!sms) { toast('请填写短信验证码', 'error'); return; }
      if (!state.branchDone) { toast('请选择兑换网点', 'error'); return; }
      if (!state.date) { toast('请选择预约兑换日期', 'error'); return; }
      if (!(qty >= 1 && qty <= 20)) { toast('预约数量需为 1-20', 'error'); return; }

      state.submitted = true;
      submitBtn.disabled = true;
      submitBtn.classList.add('is-disabled');
      submitSpan.textContent = '已预约';
    toast('预约成功（模拟）：' + name + ' · 数量 ' + qty + unitChar, 'success');
      setTimeout(function () {
        state.submitted = false;
        submitSpan.textContent = submitOrig;
        submitBtn.disabled = false;
        submitBtn.classList.remove('is-disabled');
      }, 15000);
    });

    return true;
  }

  if (!initIndex()) {
    if (!initList()) {
      initForm();
    }
  }
})();
