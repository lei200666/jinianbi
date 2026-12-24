/* 工商银行纪念币预约模拟交互层
 * 页面外观使用官方静态页面快照 + 官方 CSS；
 * 网点数据来自官方 coinBookInitData_Cache.js；
 * 本文件只做本地交互模拟（不会向工行提交真实预约）。
 */
(function () {
  'use strict';

  function all(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }
  function text(el) {
    return String((el && el.textContent) || '').replace(/\s+/g, ' ').trim();
  }
  function isVisible(el) {
    if (!el) return false;
    var cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }
  function toast(message, type) {
    var box = document.createElement('div');
    box.className = 'el-message el-message--' + (type || 'info');
    box.style.cssText = 'position:fixed;left:50%;top:20px;transform:translateX(-50%);z-index:99999;min-width:300px;padding:12px 20px;border-radius:4px;background:#fef0f0;color:#f56c6c;border:1px solid #fde2e2;text-align:center;font-size:14px;';
    box.textContent = message;
    document.body.appendChild(box);
    setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 2400);
  }

  /* ---------------- 入口页 ---------------- */
  function initLanding() {
    var btns = all('.book-sure-btn');
    if (!btns.length) return false;
    btns.forEach(function (btn, idx) {
      btn.style.cursor = 'pointer';
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        location.href = 'form.html?coin=' + (idx === 0 ? '52' : '53') + '&v=5';
      }, true);
    });
    return true;
  }

  /* ---------------- 表单页 ---------------- */
  function initForm() {
    var form = document.querySelector('.form-wrapper');
    if (!form) return false;

    var params = new URLSearchParams(location.search);
    var coin = params.get('coin') || '52';
    var allTrees = window.__ICBC_ORGS__ || {};
    var tree = allTrees[coin] || allTrees['52'] || [];
    var coinDataWrap = window.__ICBC_COINDATA__ || {};
    var cd = coinDataWrap.coindata || {};
    var coinName = (cd.cointype && cd.cointype[coin]) || (coin === '53' ? '2027年贺岁钞' : '2027年贺岁币');
    var units = '枚';
    try { units = JSON.parse(cd.coinTypeUnitStr || '{}')[coin] || units; } catch (e) {}

    var inputs = all('input.el-input__inner');
    function byPh(ph) {
      return inputs.filter(function (x) { return x.placeholder === ph; })[0] || null;
    }
    var iName = byPh('请输入客户姓名');
    var iId = byPh('请输入证件号码');
    var iPhone = byPh('请输入正确的手机号码');
    var iProv = byPh('请选择省份');
    var iCity = byPh('请选择城市');
    var iCounty = byPh('请选择区县');
    var iBranch = byPh('请选择网点');
    var iQty = byPh('请输入预约数量');
    var iDate = byPh('请选择兑换时间');

    /* 预约币种文案 */
    all('.el-form-item').forEach(function (row) {
      var lab = text(row.querySelector('.el-form-item__label'));
      if (lab.indexOf('预约币种') >= 0) {
        var span = row.querySelector('.el-form-item__content > span');
        if (span) span.textContent = coinName;
      }
    });
    all('.exchangeDesc').forEach(function (el) {
      el.textContent = '预约数量上限为10' + units;
    });
    document.title = '纪念币预约';

    /* ---------------- 四级网点联动 ---------------- */
    var cityList = [];
    var countyList = [];
    var branchList = [];
    var provinceNode = null;
    var cityNode = null;
    var countyNode = null;
    var branchNode = null;

    function clearDownstream(fromLevel) {
      if (fromLevel <= 1) {
        if (iCity) iCity.value = '';
        cityNode = null;
        countyList = [];
        branchList = [];
      }
      if (fromLevel <= 2) {
        if (iCounty) iCounty.value = '';
        countyNode = null;
        branchList = [];
      }
      if (fromLevel <= 3) {
        if (iBranch) iBranch.value = '';
        branchNode = null;
      }
    }

    /* ---------------- 下拉框（复用官方 el-select 下拉 DOM） ---------------- */
    var openDrop = null;
    function closeDrop() {
      if (!openDrop) return;
      openDrop.dd.style.display = 'none';
      if (openDrop.box) openDrop.box.classList.remove('is-focus');
      openDrop = null;
    }
    function ensureDD(box) {
      if (box.__mockDD) return box.__mockDD;
      var dd = box.querySelector('.el-select-dropdown');
      if (!dd) {
        dd = document.createElement('div');
        dd.className = 'el-select-dropdown el-popper';
        dd.innerHTML = '<div class="el-scrollbar"><div class="el-select-dropdown__wrap el-scrollbar__wrap el-scrollbar__wrap--hidden-default"><ul class="el-scrollbar__view el-select-dropdown__list"></ul></div></div>';
      }
      dd.style.display = 'none';
      document.body.appendChild(dd);
      box.__mockDD = dd;
      return dd;
    }
    function fillDD(dd, options) {
      var ul = dd.querySelector('.el-select-dropdown__list');
      if (!ul) {
        ul = document.createElement('ul');
        ul.className = 'el-scrollbar__view el-select-dropdown__list';
        dd.appendChild(ul);
      }
      ul.innerHTML = '';
      var scroll = dd.querySelector('.el-scrollbar');
      if (scroll) {
        scroll.style.display = options.length ? 'block' : 'none';
      }
      var empty = dd.querySelector('.el-select-dropdown__empty');
      if (empty) empty.style.display = options.length ? 'none' : 'block';
      options.forEach(function (name) {
        var li = document.createElement('li');
        li.className = 'el-select-dropdown__item';
        var span = document.createElement('span');
        span.textContent = name;
        li.appendChild(span);
        li.addEventListener('mouseenter', function () { li.classList.add('hover'); });
        li.addEventListener('mouseleave', function () { li.classList.remove('hover'); });
        ul.appendChild(li);
      });
    }
    function openSelect(input, options, onPick) {
      if (!input) return;
      var box = input.closest('.el-select');
      if (!box) return;
      if (openDrop && openDrop.box === box) { closeDrop(); return; }
      closeDrop();
      var dd = ensureDD(box);
      fillDD(dd, options);
      var r = input.getBoundingClientRect();
      dd.style.position = 'absolute';
      dd.style.zIndex = '2003';
      dd.style.display = 'block';
      dd.style.minWidth = Math.max(Math.round(r.width), 100) + 'px';
      var h = dd.offsetHeight || 240;
      var top = r.bottom + window.pageYOffset + 4;
      if (r.bottom + h + 4 > window.innerHeight) {
        top = Math.max(0, r.top + window.pageYOffset - h - 4);
      }
      dd.style.left = (r.left + window.pageXOffset) + 'px';
      dd.style.top = top + 'px';
      var items = all('.el-select-dropdown__item', dd);
      items.forEach(function (li, idx) {
        li.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          onPick(options[idx], idx);
          closeDrop();
        });
      });
      openDrop = { box: box, dd: dd };
      box.classList.add('is-focus');
    }
    function bindSelect(input, getOptions, onPick) {
      if (!input) return;
      var box = input.closest('.el-select');
      if (!box) return;
      box.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        openSelect(input, getOptions(), onPick);
      });
    }
    function sortZh(arr) {
      return arr.slice().sort(function (a, b) { return String(a).localeCompare(String(b), 'zh-CN'); });
    }
    document.addEventListener('mousedown', function (e) {
      if (openDrop && !openDrop.dd.contains(e.target) && !openDrop.box.contains(e.target)) {
        closeDrop();
      }
    });

    bindSelect(iProv, function () {
      return sortZh(tree.map(function (p) { return p.name; }));
    }, function (name) {
      iProv.value = name;
      provinceNode = tree.find(function (p) { return p.name === name; }) || null;
      clearDownstream(1);
      cityList = (provinceNode && provinceNode.children) ? provinceNode.children : [];
    });
    bindSelect(iCity, function () {
      return sortZh(cityList.map(function (c) { return c.name; }));
    }, function (name) {
      iCity.value = name;
      cityNode = cityList.find(function (c) { return c.name === name; }) || null;
      clearDownstream(2);
      countyList = (cityNode && cityNode.children) ? cityNode.children : [];
    });
    bindSelect(iCounty, function () {
      return sortZh(countyList.map(function (c) { return c.name; }));
    }, function (name) {
      iCounty.value = name;
      countyNode = countyList.find(function (c) { return c.name === name; }) || null;
      clearDownstream(3);
      branchList = (countyNode && countyNode.children) ? countyNode.children : [];
    });
    bindSelect(iBranch, function () {
      return sortZh(branchList.map(function (b) { return b.name; }));
    }, function (name) {
      iBranch.value = name;
      branchNode = branchList.find(function (b) { return b.name === name; }) || null;
    });

    /* 兑换时间：保留快照里官方的日期选项（2027-01-05 ~ 2027-01-11） */
    var dateOpts = [];
    if (iDate) {
      var dateBox = iDate.closest('.el-select');
      var dateDD = dateBox && dateBox.querySelector('.el-select-dropdown');
      if (dateDD) {
        dateOpts = all('.el-select-dropdown__item', dateDD).map(function (li) { return text(li); });
      }
    }
    if (!dateOpts.length) {
      dateOpts = ['2027-01-05', '2027-01-06', '2027-01-07', '2027-01-08', '2027-01-09', '2027-01-10', '2027-01-11'];
    }
    bindSelect(iDate, function () { return dateOpts; }, function (name) {
      iDate.value = name;
    });

    /* ---------------- 按关键字查询网点（对应官方 .keyWordQuery 链接） ---------------- */
    var kwLink = document.querySelector('.keyWordQuery');
    var kwBox = null, kwInput = null, kwList = null, kwCount = null, kwIndex = null, kwMatched = [];
    function kwBuild() {
      if (kwIndex) return kwIndex;
      kwIndex = [];
      (tree || []).forEach(function (p) {
        (p.children || []).forEach(function (c) {
          (c.children || []).forEach(function (co) {
            (co.children || []).forEach(function (b) {
              kwIndex.push({ p: p, c: c, co: co, b: b });
            });
          });
        });
      });
      return kwIndex;
    }
    function kwPick(x) {
      provinceNode = x.p; cityNode = x.c; countyNode = x.co; branchNode = x.b;
      cityList = x.p.children || [];
      countyList = x.c.children || [];
      branchList = x.co.children || [];
      if (iProv) iProv.value = x.p.name;
      if (iCity) iCity.value = x.c.name;
      if (iCounty) iCounty.value = x.co.name;
      if (iBranch) iBranch.value = x.b.name;
      if (kwList) kwList.style.display = 'none';
      toast('已选择网点：' + x.b.name);
    }
    function kwRender() {
      if (!kwInput || !kwList) return;
      var kw = String(kwInput.value || '').replace(/\s+/g, '');
      kwMatched = [];
      if (kw) {
        kwBuild().forEach(function (x) {
          var hay = (x.b.name + ' ' + x.co.name + ' ' + x.c.name + ' ' + x.p.name).replace(/\s+/g, '');
          if (hay.indexOf(kw) >= 0) kwMatched.push(x);
        });
      }
      kwList.innerHTML = '';
      if (!kw || !kwMatched.length) {
        kwList.style.display = 'none';
        if (kwCount) kwCount.textContent = kw ? '没有匹配的网点' : '输入网点关键字后显示匹配结果，点击即可选择';
        return;
      }
      kwMatched.slice(0, 60).forEach(function (x) {
        var row = document.createElement('div');
        row.style.cssText = 'padding:8px 12px;cursor:pointer;border-bottom:1px solid #f2f2f2;';
        var t1 = document.createElement('div');
        t1.style.cssText = 'font-size:13px;color:#303133;';
        t1.textContent = x.b.name;
        var t2 = document.createElement('div');
        t2.style.cssText = 'font-size:12px;color:#909399;';
        t2.textContent = x.p.name + ' / ' + x.c.name + ' / ' + x.co.name;
        row.appendChild(t1);
        row.appendChild(t2);
        row.addEventListener('mouseenter', function () { row.style.background = '#F5F7FA'; });
        row.addEventListener('mouseleave', function () { row.style.background = '#fff'; });
        row.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          kwPick(x);
        });
        kwList.appendChild(row);
      });
      kwList.style.display = 'block';
      if (kwCount) kwCount.textContent = '匹配 ' + kwMatched.length + ' 个网点' + (kwMatched.length > 60 ? '（显示前 60 个）' : '');
    }
    function kwEnsure() {
      if (kwBox) return kwBox;
      var host = iBranch && iBranch.closest('.el-form-item__content');
      if (!host) return null;
      kwBox = document.createElement('div');
      kwBox.style.cssText = 'margin-top:10px;width:510px;';
      kwInput = document.createElement('input');
      kwInput.type = 'text';
      kwInput.placeholder = '输入网点关键字（如：安庆），点击下方结果选择';
      kwInput.autocomplete = 'off';
      kwInput.style.cssText = 'width:510px;height:34px;line-height:34px;padding:0 10px;border:1px solid #DCDFE6;border-radius:4px;font-size:13px;box-sizing:border-box;';
      kwCount = document.createElement('div');
      kwCount.style.cssText = 'font-size:12px;color:#909399;margin-top:4px;';
      kwList = document.createElement('div');
      kwList.style.cssText = 'display:none;margin-top:4px;max-height:240px;overflow:auto;background:#fff;border:1px solid #E4E7ED;border-radius:4px;box-shadow:0 2px 12px rgba(0,0,0,.1);';
      kwBox.appendChild(kwInput);
      kwBox.appendChild(kwCount);
      kwBox.appendChild(kwList);
      host.appendChild(kwBox);
      kwInput.addEventListener('input', kwRender);
      kwInput.addEventListener('click', function (e) { e.stopPropagation(); kwRender(); });
      document.addEventListener('click', function (e) {
        if (kwList && kwBox && !kwBox.contains(e.target) && e.target !== kwLink) {
          kwList.style.display = 'none';
        }
      });
      return kwBox;
    }
    if (kwLink) {
      kwLink.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var box = kwEnsure();
        if (!box) return;
        box.style.display = (box.style.display === 'none') ? '' : 'none';
        if (box.style.display !== 'none') {
          kwInput.value = '';
          kwRender();
          setTimeout(function () { try { kwInput.focus(); } catch (e2) {} }, 30);
        }
      });
    }

    /* 预约数量：只允许数字 */
    if (iQty) {
      iQty.addEventListener('input', function () {
        var v = String(iQty.value || '').replace(/[^\d]/g, '').slice(0, 2);
        if (iQty.value !== v) iQty.value = v;
      });
    }

    /* ---------------- 表单校验提示 ---------------- */
    function setError(input, msg) {
      if (!input) return;
      var item = input.closest('.el-form-item');
      if (!item) return;
      var content = item.querySelector('.el-form-item__content');
      if (!content) return;
      all('.el-form-item__error', item).forEach(function (e) { e.remove(); });
      if (msg) {
        item.classList.add('is-error');
        var d = document.createElement('div');
        d.className = 'el-form-item__error';
        d.textContent = msg;
        content.appendChild(d);
      } else {
        item.classList.remove('is-error');
      }
    }
    function clearErrors() {
      all('.el-form-item__error').forEach(function (e) { e.remove(); });
      all('.is-error').forEach(function (e) { e.classList.remove('is-error'); });
    }
    function findItemByLabel(keyword) {
      return all('.el-form-item').find(function (row) {
        return text(row.querySelector('.el-form-item__label')).indexOf(keyword) >= 0;
      });
    }
    [iName, iId, iPhone, iProv, iCity, iCounty, iBranch, iQty, iDate].forEach(function (inp) {
      if (inp) inp.addEventListener('input', function () { setError(inp, ''); });
    });

    /* ---------------- 复选框 + 服务须知 ---------------- */
    var cbLabel = document.querySelector('.el-checkbox');
    var cbInput = cbLabel && cbLabel.querySelector('.el-checkbox__original');
    var cbBox = cbLabel && cbLabel.querySelector('.el-checkbox__input');
    function setChecked(on) {
      if (!cbInput) return;
      cbInput.checked = !!on;
      if (cbBox) cbBox.classList.toggle('is-checked', !!on);
    }
    function isChecked() { return !!(cbInput && cbInput.checked); }
    if (cbLabel) {
      cbLabel.addEventListener('click', function (e) {
        if (e.target && e.target.closest && e.target.closest('.notice-link')) return;
        e.preventDefault();
        setChecked(!isChecked());
      });
    }

    var noticeDialog = document.querySelector('.page-noticeDialog');
    function openNotice() {
      if (!noticeDialog) { toast('纪念币/钞预约兑换服务须知'); return; }
      var table = noticeDialog.querySelector('.page-noticeDialog-table');
      if (table && !table.innerHTML.trim()) {
        table.innerHTML = (cd.businessNotes || '');
      }
      noticeDialog.style.display = 'block';
    }
    function closeNotice() {
      if (noticeDialog) noticeDialog.style.display = 'none';
    }
    if (noticeDialog) {
      var first = noticeDialog.querySelector('.first-button');
      var second = noticeDialog.querySelector('.second-button');
      if (first) first.addEventListener('click', function (e) { e.preventDefault(); closeNotice(); });
      if (second) second.addEventListener('click', function (e) {
        e.preventDefault();
        setChecked(true);
        closeNotice();
      });
    }
    all('.el-checkbox__label span').forEach(function (s) {
      if (text(s).indexOf('预约兑换服务须知') >= 0) {
        s.classList.add('notice-link');
        s.style.cursor = 'pointer';
        s.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          openNotice();
        });
      }
    });

    /* ---------------- 短信验证弹窗 ---------------- */
    var msgBox = document.querySelector('.page-msgcode-box');
    var msgInput = msgBox && msgBox.querySelector('input[placeholder="请输入6位数字"]');
    var msgOK = msgBox && msgBox.querySelector('.msg-ok');
    var msgCancel = msgBox && msgBox.querySelector('.msg-cancel');
    var msgResend = msgBox && msgBox.querySelector('.huoqu');
    var smsSent = false;

    function phoneMask(p) {
      return p && p.length >= 7 ? p.slice(0, 3) + '****' + p.slice(-4) : p || '';
    }
    function showSmsDialog() {
      if (!msgBox) { toast('短信验证（模拟）'); return; }
      smsSent = true;
      if (msgInput) msgInput.value = '';
      var wrap = msgBox.querySelector('.message-wrap');
      var desc = msgBox.querySelector('.messageSendDesc');
      if (!desc && wrap) {
        desc = document.createElement('div');
        desc.className = 'messageSendDesc';
        wrap.appendChild(desc);
      }
      if (desc) {
        desc.textContent = '请输入' + phoneMask(iPhone ? iPhone.value : '') + '接收到的验证码（编号1）';
      }
      msgBox.style.display = 'block';
      msgBox.style.zIndex = '10';
      if (msgInput) setTimeout(function () { try { msgInput.focus(); } catch (e) {} }, 100);
    }
    function hideSmsDialog() {
      if (msgBox) {
        msgBox.style.display = 'none';
        msgBox.style.zIndex = '0';
      }
    }
    if (msgCancel) msgCancel.addEventListener('click', function (e) { e.preventDefault(); hideSmsDialog(); });
    if (msgInput) msgInput.addEventListener('input', function () {
      msgInput.value = String(msgInput.value || '').replace(/[^\d]/g, '').slice(0, 6);
    });
    if (msgResend) msgResend.addEventListener('click', function (e) {
      e.preventDefault();
      if (msgInput) msgInput.value = '';
      toast('验证码已重新发送（模拟）');
    });
    if (msgOK) msgOK.addEventListener('click', function (e) {
      e.preventDefault();
      var code = String(msgInput ? msgInput.value : '').trim();
      if (!/^\d{6}$/.test(code)) {
        if (msgInput) msgInput.classList.add('errinput');
        toast('请输入6位短信验证码');
        return;
      }
      if (msgInput) msgInput.classList.remove('errinput');
      hideSmsDialog();
      showSuccess();
    });

    function showSuccess() {
      var mask = document.createElement('div');
      mask.className = 'el-message-box__wrapper';
      mask.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:9999;display:flex;align-items:center;justify-content:center;';
      var box = document.createElement('div');
      box.className = 'el-message-box';
      box.style.cssText = 'width:420px;background:#fff;border-radius:4px;padding:20px;box-sizing:border-box;font-size:14px;';
      box.innerHTML = '<div style="font-size:16px;color:#303133;margin-bottom:12px;">提示</div><div style="color:#606266;line-height:1.6;margin-bottom:18px;">预约成功（模拟）：' + (text(coinName) || coinName) + '，' + (iQty ? iQty.value : '') + units + '</div><div style="text-align:right;"><button type="button" class="el-button el-button--primary el-button--small"><span>确定</span></button></div>';
      mask.appendChild(box);
      document.body.appendChild(mask);
      box.querySelector('button').addEventListener('click', function () { mask.remove(); });
    }

    /* ---------------- 确认预约 ---------------- */
    var submitBtn = document.querySelector('.mybutton');
    if (submitBtn) {
      submitBtn.style.cursor = 'pointer';
      submitBtn.addEventListener('click', function (e) {
        e.preventDefault();
        closeDrop();
        clearErrors();
        var ok = true;
        if (!iName || !iName.value.trim()) { setError(iName, '请输入客户姓名'); ok = false; }
        if (!iId || !/^\d{17}[\dXx]$/.test(iId.value.trim())) { setError(iId, '请输入正确的证件号码'); ok = false; }
        if (!iPhone || !/^1[3-9]\d{9}$/.test(iPhone.value.trim())) { setError(iPhone, '请输入正确的手机号码'); ok = false; }
        if (!iProv || !iProv.value) setError(iProv, '请选择省份'), ok = false;
        if (!iCity || !iCity.value) setError(iCity, '请选择城市'), ok = false;
        if (!iCounty || !iCounty.value) setError(iCounty, '请选择区县'), ok = false;
        if (!iBranch || !iBranch.value) setError(iBranch, '请选择网点'), ok = false;
        var qty = iQty ? parseInt(iQty.value, 10) : NaN;
        if (!isFinite(qty) || qty < 1 || qty > 10) { setError(iQty, '请输入正确的预约数量'); ok = false; }
        if (!iDate || !iDate.value) { setError(iDate, '请选择兑换时间'); ok = false; }
        if (!ok) return;
        if (!isChecked()) {
          toast('请先阅读并同意纪念币/钞预约兑换服务须知');
          return;
        }
        showSmsDialog();
      });
    }

    return true;
  }

  if (!initLanding()) {
    initForm();
  }
})();
