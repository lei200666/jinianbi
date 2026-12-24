/* 中国邮政储蓄银行纪念币预约模拟交互层
 * 页面使用官方 mvc 流程模板（remind / input_step1 / result_step3）+ 官方 CSS；
 * 纪念币数据使用官方 data_coin.js；网点区域数据为按官方字段结构整理的模拟数据；
 * 本文件只做本地模拟交互，不会向邮储银行提交真实预约。
 */
(function () {
  'use strict';

  function all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function text(el) { return String((el && el.textContent) || '').replace(/\s+/g, ' ').trim(); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function escapeHtml(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  /* ---------------- 结果页 ---------------- */
  function initResult() {
    var m1 = document.getElementById('message1');
    if (!m1) return false;
    var params = new URLSearchParams(location.search);
    var name = params.get('name') || '';
    var orderNo = params.get('orderNo') || '';
    var m2 = document.getElementById('message2');
    if (orderNo) {
      m1.textContent = '预约申请已受理，预约编号：' + orderNo + '。';
      if (m2) m2.textContent = '尊敬的客户：' + name + '，您的预约申请我行已受理，预约期结束后将提交中国人民银行进行核查，请注意查收核查结果短信或使用“预约记录查询/修改/取消”交易查询预约申请提交结果。';
    } else {
      m1.textContent = '未成功返回预约编号，您可通过“预约记录查询/修改/取消”功能查看预约结果。';
    }
    var back = document.getElementById('upPrev');
    if (back) back.addEventListener('click', function (e) { e.preventDefault(); location.href = 'index.html?v=5'; });
    return true;
  }

  /* ---------------- 入口页 ---------------- */
  function initEntry() {
    var coinListEl = document.getElementById('coinList');
    if (!coinListEl) return false;
    var already = document.getElementById('alreadySign');
    var host = document.getElementById('psbc-notice-host');
    var coins;
    try { coins = new Coins().filter('可预约'); } catch (e) { coins = null; }
    if (!coins) return false;
    var list = coins.getList();

    function fmtOrder(coin) {
      var s = coin.orderBeginDate, e = coin.orderEndDate;
      var start = s.getFullYear() + '/' + pad(s.getMonth() + 1) + '/' + pad(s.getDate()) + ' ' + pad(s.getHours()) + ':' + pad(s.getMinutes());
      var end;
      if (e.getHours() === 0 && e.getMinutes() === 0) {
        var d = new Date(e.getTime() - 86400000);
        end = ' - ' + d.getFullYear() + '/' + pad(d.getMonth() + 1) + '/' + pad(d.getDate()) + ' 24:00';
      } else {
        end = ' - ' + e.getFullYear() + '/' + pad(e.getMonth() + 1) + '/' + pad(e.getDate()) + ' ' + pad(e.getHours()) + ':' + pad(e.getMinutes());
      }
      return start + end;
    }
    function fmtExchange(coin) {
      var s = coin.exchangeBeginDate, e = coin.exchangeEndDate;
      return s.getFullYear() + '/' + pad(s.getMonth() + 1) + '/' + pad(s.getDate()) + e.getFullYear() + '/' + pad(e.getMonth() + 1) + '/' + pad(e.getDate());
    }
    function renderCoins() {
      if (coinListEl.__rendered) return;
      coinListEl.__rendered = true;
      var html = '<div class="bannerImg"><img src="' + escapeHtml(coins.imgPath) + '"></div>';
      list.forEach(function (coin) {
        html += '<div class="coinInfo" style="height:auto;">' +
          '<li style="line-height:60px;"><img class="coinImg" src="' + escapeHtml(coin.imgPath) + '"><span class="coinName">' + escapeHtml(coin.name) + '</span></li>' +
          '<li style="line-height:40px;"><img class="infoImg" src="images/icon/coin-order-2x.png"><span class="label">预约时间：</span><span class="info">' + fmtOrder(coin) + '</span></li>' +
          '<li style="line-height:40px;"><img class="infoImg" src="images/icon/coin-exchange-2x.png"><span class="label">兑换时间：</span><span class="info">' + fmtExchange(coin) + '</span></li>' +
          '<li style="height:auto;margin-top:15px;"><img class="infoImg" src="images/icon/coin-branch-2x.png"><span class="label">发行分行：</span><span class="info branch">' + escapeHtml(coin.branchList) + '</span></li>' +
          '<li style="line-height:60px;"><button class="coinOrder enabled" coinno="' + escapeHtml(coin.coinNo) + '" batchno="' + escapeHtml(coin.batchNo) + '">我要预约</button></li>' +
          '</div>';
      });
      coinListEl.innerHTML = html;
      all('.coinOrder', coinListEl).forEach(function (btn) {
        btn.addEventListener('click', function () {
          location.href = 'form.html?coin=' + encodeURIComponent(btn.getAttribute('coinno')) + '&batch=' + encodeURIComponent(btn.getAttribute('batchno') || '01') + '&v=5';
        });
      });
    }
    function showNotice() {
      host.innerHTML = '<div class="psbc-notice-mask"><div class="psbc-notice-card"><div class="psbc-notice-title">纪念币预约提示</div><div class="psbc-notice-body">' + coins.notice + '</div><div class="psbc-notice-btns"><button id="psbc-notice-agree">同意</button><button id="psbc-notice-no" class="gray">不同意</button></div></div></div>';
      document.getElementById('psbc-notice-agree').addEventListener('click', function () {
        host.innerHTML = '';
        already.style.display = 'block';
        renderCoins();
      });
      document.getElementById('psbc-notice-no').addEventListener('click', function () {
        host.innerHTML = '<div class="psbc-notice-mask"><div class="psbc-notice-card"><div class="psbc-notice-title">纪念币预约提示</div><div class="psbc-notice-body"><p>只有同意才可以进行纪念币预约</p></div><div class="psbc-notice-btns"><button id="psbc-notice-back">返回</button></div></div></div>';
        document.getElementById('psbc-notice-back').addEventListener('click', showNotice);
      });
    }
    showNotice();
    return true;
  }

  /* ---------------- 信息录入页 ---------------- */
  function initForm() {
    if (!document.getElementById('name') || !document.getElementById('coinName')) return false;
    var params = new URLSearchParams(location.search);
    var coinNo = params.get('coin') || '201949';
    var batchNo = params.get('batch') || '01';
    var coin = null;
    try { coin = new Coins().getCoin(coinNo, batchNo) || new Coins().getCoin(coinNo, '01'); } catch (e) {}
    if (!coin) {
      try { coin = new Coins().getList()[0]; } catch (e) {}
    }
    if (!coin) return false;

    var coinNameEl = document.getElementById('coinName');
    var iName = document.getElementById('name');
    var iId = document.getElementById('idNo');
    var iPhone = document.getElementById('phone');
    var iNum = document.getElementById('num');
    var iCaptcha = document.getElementById('checkCode');
    var verifyImg = document.getElementById('verifyImg');
    var sendLink = document.getElementById('sendPassword');
    var sendCount = document.getElementById('send_pwd_count');
    var iSms = document.getElementById('mobileVerifyCode');
    var submitBtn = document.getElementById('submit');
    var branchHint = document.getElementById('branchHintNum');

    coinNameEl.textContent = coin.nickname || coin.name;
    if (iNum) iNum.setAttribute('placeholder', '最大预约数量 ' + coin.maxNum);
    var unitsEl = document.getElementById('units');
    if (unitsEl) unitsEl.textContent = coin.units || '';
    var sumEl = document.getElementById('sumAmount');
    if (sumEl) sumEl.textContent = '面值：' + (coin.faceName || '');

    /* ---------------- 图形验证码（114×40，四位红色大号） ---------------- */
    var ALL = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    var SMALL = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    var cvs = document.createElement('canvas');
    cvs.width = 114; cvs.height = 40;
    var captchaText = '';
    function rnd(n) { return Math.floor(Math.random() * n); }
    function newCaptcha() {
      var ctx = cvs.getContext('2d');
      ctx.clearRect(0, 0, 114, 40);
      ctx.fillStyle = '#f5f7fa';
      ctx.fillRect(0, 0, 114, 40);
      var i;
      // 小号干扰字符
      for (i = 0; i < 6; i++) {
        ctx.save();
        ctx.font = '12px Arial, Helvetica, sans-serif';
        ctx.fillStyle = 'rgba(' + (90 + rnd(80)) + ',' + (90 + rnd(80)) + ',' + (90 + rnd(80)) + ',0.75)';
        ctx.translate(rnd(104), 10 + rnd(24));
        ctx.rotate((rnd(30) - 15) * Math.PI / 180);
        ctx.fillText(SMALL.charAt(rnd(SMALL.length)), 0, 0);
        ctx.restore();
      }
      // 线条
      for (i = 0; i < 4; i++) {
        ctx.strokeStyle = 'rgba(' + (140 + rnd(80)) + ',' + (140 + rnd(80)) + ',' + (140 + rnd(80)) + ',0.55)';
        ctx.beginPath(); ctx.moveTo(rnd(114), rnd(40)); ctx.lineTo(rnd(114), rnd(40)); ctx.stroke();
      }
      // 四位红色大号字符
      captchaText = '';
      for (i = 0; i < 4; i++) {
        var ch = ALL.charAt(rnd(ALL.length));
        captchaText += ch;
        ctx.save();
        ctx.translate(14 + i * 24 + rnd(3), 29 + rnd(4) - 2);
        ctx.rotate((rnd(18) - 9) * Math.PI / 180);
        ctx.font = 'bold 27px Arial, Helvetica, sans-serif';
        ctx.fillStyle = '#e60012';
        ctx.fillText(ch, 0, 0);
        ctx.restore();
      }
      if (verifyImg) {
        verifyImg.src = cvs.toDataURL('image/png');
        verifyImg.style.width = '114px';
        verifyImg.style.height = '40px';
      }
      if (iCaptcha) iCaptcha.value = '';
      window.__mockCaptcha = captchaText;
    }
    if (verifyImg) {
      verifyImg.addEventListener('click', newCaptcha);
      newCaptcha();
    }

    /* ---------------- 省/市/地区 三级 + 网点 ---------------- */
    var areas = window.__PSBC_AREAS__ || [];
    var province = null, city = null, county = null, branch = null;
    var selProv = document.querySelector('.e-select-province');
    var selCity = document.querySelector('.e-select-city');
    var selCountry = document.querySelector('.e-select-country');
    var selBranch = document.querySelector('.e-select-branch');
    var areaList = document.querySelector('.area-select-list');
    var branchList = document.querySelector('.branch-select-list');
    function hideLists() { if (areaList) areaList.style.display = 'none'; if (branchList) branchList.style.display = 'none'; }
    function quotaOf(nodes) {
      var n = 0;
      (nodes || []).forEach(function (x) { n += (x.orderNum || 0); });
      return n;
    }
    function renderAreaList(level) {
      if (!areaList) return;
      if (branchList) branchList.style.display = 'none';
      var items = '', type = '', title = '';
      if (level === 'p') {
        type = 'p'; title = '请选择省';
        items = areas.map(function (p) {
          var q = 0; (p.cities || []).forEach(function (c) { (c.counties || []).forEach(function (co) { q += quotaOf(co.branches); }); });
          return '<div class="e-select-list-item" code="' + p.code + '" type="p" name="' + escapeHtml(p.name) + '" hintNum="' + q + '"><span class="b1">' + escapeHtml(p.name) + '</span><span class="b2">' + q + coin.units + '</span></div>';
        }).join('');
      } else if (level === 'c' && province) {
        type = 'c'; title = '请选择市';
        items = (province.cities || []).map(function (c) {
          var q = 0; (c.counties || []).forEach(function (co) { q += quotaOf(co.branches); });
          return '<div class="e-select-list-item" code="' + c.code + '" type="c" name="' + escapeHtml(c.name) + '" hintNum="' + q + '"><span class="b1">' + escapeHtml(c.name) + '</span><span class="b2">' + q + coin.units + '</span></div>';
        }).join('');
      } else if (level === 'a' && city) {
        type = 'a'; title = '请选择地区';
        items = (city.counties || []).map(function (co) {
          var q = quotaOf(co.branches);
          return '<div class="e-select-list-item" code="' + co.code + '" type="a" name="' + escapeHtml(co.name) + '" hintNum="' + q + '"><span class="b1">' + escapeHtml(co.name) + '</span><span class="b2">' + q + coin.units + '</span></div>';
        }).join('');
      } else {
        return;
      }
      areaList.innerHTML = '<div class="e-select-list-title"><span class="a">' + title + '</span></div>' + items;
      areaList.style.display = 'block';
      all('.e-select-list-item', areaList).forEach(function (item) {
        item.addEventListener('click', function (e) {
          e.stopPropagation();
          var t = item.getAttribute('type');
          var code = item.getAttribute('code');
          var name = item.getAttribute('name');
          if (t === 'p') {
            province = areas.find(function (p) { return p.code === code; }) || null;
            city = null; county = null; branch = null;
            if (selProv) { selProv.textContent = name; selProv.setAttribute('code', code); selProv.classList.remove('default'); }
            if (selCity) { selCity.textContent = '请选择市'; selCity.setAttribute('code', ''); selCity.classList.add('default'); }
            if (selCountry) { selCountry.textContent = '请选择地区'; selCountry.setAttribute('code', ''); selCountry.classList.add('default'); }
            if (selBranch) { selBranch.textContent = '请选择预约网点'; selBranch.setAttribute('code', ''); selBranch.classList.add('default'); }
            hideLists(); renderAreaList('c');
          } else if (t === 'c') {
            city = province ? (province.cities || []).find(function (c) { return c.code === code; }) || null : null;
            county = null; branch = null;
            if (selCity) { selCity.textContent = name; selCity.setAttribute('code', code); selCity.classList.remove('default'); }
            if (selCountry) { selCountry.textContent = '请选择地区'; selCountry.setAttribute('code', ''); selCountry.classList.add('default'); }
            if (selBranch) { selBranch.textContent = '请选择预约网点'; selBranch.setAttribute('code', ''); selBranch.classList.add('default'); }
            hideLists(); renderAreaList('a');
          } else if (t === 'a') {
            county = city ? (city.counties || []).find(function (c) { return c.code === code; }) || null : null;
            branch = null;
            if (selCountry) { selCountry.textContent = name; selCountry.setAttribute('code', code); selCountry.classList.remove('default'); }
            if (selBranch) { selBranch.textContent = '请选择预约网点'; selBranch.setAttribute('code', ''); selBranch.classList.add('default'); }
            hideLists(); renderBranchList();
          }
        });
      });
    }
    function renderBranchList() {
      if (!branchList || !county) return;
      var rows = (county.branches || []).map(function (b) {
        return '<div class="e-select-list-item" code="' + b.code + '" type="b" name="' + escapeHtml(b.name) + '" hintNum="' + b.orderNum + '"><span class="c1">' + escapeHtml(b.name) + '</span><span class="c2">' + b.orderNum + coin.units + '</span><span class="c3">' + escapeHtml(b.address || '') + '</span></div>';
      }).join('');
      branchList.innerHTML = '<div class="e-select-list-title"><span class="a">请选择预约网点</span></div>' + rows;
      branchList.style.display = 'block';
      all('.e-select-list-item', branchList).forEach(function (item) {
        item.addEventListener('click', function (e) {
          e.stopPropagation();
          branch = {
            code: item.getAttribute('code'),
            name: item.getAttribute('name'),
            hintNum: item.getAttribute('hintNum')
          };
          if (selBranch) { selBranch.textContent = branch.name; selBranch.setAttribute('code', branch.code); selBranch.classList.remove('default'); }
          if (branchHint) branchHint.textContent = '可预约' + branch.hintNum + coin.units;
          hideLists();
        });
      });
    }
    function nextAreaLevel() {
      if (!province) return 'p';
      if (!city) return 'c';
      if (!county) return 'a';
      return 'b';
    }
    function openNextArea() {
      hideLists();
      var lv = nextAreaLevel();
      if (lv === 'b') renderBranchList(); else renderAreaList(lv);
    }
    if (selProv) selProv.addEventListener('click', function (e) { e.stopPropagation(); hideLists(); renderAreaList('p'); });
    if (selCity) selCity.addEventListener('click', function (e) { e.stopPropagation(); hideLists(); renderAreaList(province ? 'c' : 'p'); });
    if (selCountry) selCountry.addEventListener('click', function (e) { e.stopPropagation(); hideLists(); renderAreaList(city ? 'a' : nextAreaLevel()); });
    if (selBranch) selBranch.addEventListener('click', function (e) { e.stopPropagation(); hideLists(); if (county) renderBranchList(); else renderAreaList(nextAreaLevel()); });
    var branchShowEl = document.getElementById('branchSelect');
    if (branchShowEl) branchShowEl.addEventListener('click', function (e) {
      if (e.target === selBranch) return;
      e.stopPropagation();
      hideLists();
      if (county) renderBranchList(); else renderAreaList(nextAreaLevel());
    });
    var areaSelectEl = document.getElementById('areaSelect');
    if (areaSelectEl) areaSelectEl.addEventListener('click', function (e) {
      if (e.target !== selProv && e.target !== selCity && e.target !== selCountry) { e.stopPropagation(); openNextArea(); }
    });
    document.addEventListener('click', function () { hideLists(); });

    /* ---------------- 兑换日期 ---------------- */
    var edateSelect = document.getElementById('edateSelect');
    var edateList = document.querySelector('.edate-select-list');
    var selEdate = document.querySelector('.e-select-edate');
    function renderDateList() {
      if (!edateList) return;
      var s = coin.exchangeBeginDate, e = coin.exchangeEndDate;
      var d = new Date(s.getFullYear(), s.getMonth(), s.getDate());
      var end = new Date(e.getFullYear(), e.getMonth(), e.getDate());
      var html = '<div class="e-select-list-title"><span class="a">兑换日期</span></div>';
      while (d <= end) {
        var code = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate());
        var name = d.getFullYear() + ' 年 ' + pad(d.getMonth() + 1) + ' 月 ' + pad(d.getDate()) + ' 日';
        html += '<div class="e-select-list-item" code="' + code + '" name="' + name + '"><span class="a">' + name + '</span></div>';
        d.setDate(d.getDate() + 1);
      }
      edateList.innerHTML = html;
      edateList.style.display = 'block';
      all('.e-select-list-item', edateList).forEach(function (item) {
        item.addEventListener('click', function (e) {
          e.stopPropagation();
          if (selEdate) {
            selEdate.textContent = item.getAttribute('name');
            selEdate.setAttribute('code', item.getAttribute('code'));
            selEdate.classList.remove('default');
          }
          edateList.style.display = 'none';
        });
      });
    }
    if (edateSelect) edateSelect.addEventListener('click', function (e) { e.stopPropagation(); hideLists(); renderDateList(); });
    document.addEventListener('click', function () { if (edateList) edateList.style.display = 'none'; });

    /* ---------------- 图形验证码 / 短信验证码 ---------------- */
    function setTip(id, msg) { var el = document.getElementById(id); if (el) el.textContent = msg || ''; }
    function clearTips() {
      ['tipName', 'tipCertNo', 'tipPhone', 'tipBranchName', 'tipNum', 'tipEdate', 'tipCheckCode', 'tipmobileVerify'].forEach(function (id) { setTip(id, ''); });
    }
    if (sendLink) sendLink.addEventListener('click', function (e) {
      e.preventDefault();
      clearTips();
      var code = String(iCaptcha && iCaptcha.value || '').trim();
      if (!code) { setTip('tipCheckCode', '请输入图形验证码'); return; }
      var phone = String(iPhone && iPhone.value || '').trim();
      if (!phone) { setTip('tipPhone', '手机号码不能为空'); return; }
      if (!/^(1[1-9])[0-9]{9}$/.test(phone)) { setTip('tipPhone', '手机号码格式错误'); return; }
      if (sendLink) sendLink.style.display = 'none';
      if (sendCount) { sendCount.style.display = 'inline'; sendCount.textContent = '正在发送...'; }
      setTimeout(function () {
        var left = 60;
        if (iSms) {
          iSms.removeAttribute('readonly');
          iSms.setAttribute('placeholder', '请输入短信验证码');
        }
        function tick() {
          if (!sendCount) return;
          if (left <= 0) {
            sendCount.style.display = 'none';
            if (sendLink) sendLink.style.display = 'inline';
            return;
          }
          sendCount.textContent = left + '秒后重发';
          left--;
          setTimeout(tick, 1000);
        }
        tick();
      }, 800);
    });

    /* ---------------- 下一步 / 上一步 ---------------- */
    var prev = document.querySelector('button[data-toggle="prev"]');
    if (prev) prev.addEventListener('click', function (e) { e.preventDefault(); location.href = 'index.html?v=5'; });
    if (submitBtn) submitBtn.addEventListener('click', function (e) {
      e.preventDefault();
      clearTips();
      var ok = true;
      var name = String(iName.value || '').trim();
      var idNo = String(iId.value || '').trim();
      var phone = String(iPhone.value || '').trim();
      var num = String(iNum.value || '').trim();
      var edate = selEdate && selEdate.getAttribute('code') || '';
      var branchCode = selBranch && selBranch.getAttribute('code') || '';
      var code = String(iCaptcha.value || '').trim();
      var sms = String(iSms.value || '').trim();
      if (!name) { setTip('tipName', '客户姓名不能为空'); ok = false; }
      if (!idNo) { setTip('tipCertNo', '证件号码不能为空'); ok = false; }
      else if (!/^\d{17}[\dXx]$/.test(idNo)) { setTip('tipCertNo', '请输入正确的证件号码'); ok = false; }
      if (!phone) { setTip('tipPhone', '手机号码不能为空'); ok = false; }
      else if (!/^(1[1-9])[0-9]{9}$/.test(phone)) { setTip('tipPhone', '手机号码格式错误'); ok = false; }
      if (!branchCode) { setTip('tipBranchName', '预约网点不能为空'); ok = false; }
      if (!num) { setTip('tipNum', '预约数量不能为空'); ok = false; }
      else if (!/^\d+$/.test(num) || parseInt(num, 10) < 1 || parseInt(num, 10) > parseInt(coin.maxNum, 10)) { setTip('tipNum', '请输入正确的预约数量（1-' + coin.maxNum + '）'); ok = false; }
      if (!edate) { setTip('tipEdate', '兑换日期不能为空'); ok = false; }
      if (!code) { setTip('tipCheckCode', '请输入图形验证码'); ok = false; }
      else if (code.toLowerCase() !== String(captchaText || '').toLowerCase()) { setTip('tipCheckCode', '图形验证码错误'); ok = false; }
      if (!sms) { setTip('tipmobileVerify', '短信验证码不能为空'); ok = false; }
      else if (!/^\d{4,8}$/.test(sms)) { setTip('tipmobileVerify', '请输入正确的短信验证码'); ok = false; }
      if (!ok) return;
      var orderNo = 'PSBC' + String(Date.now()).slice(-8);
      location.href = 'result.html?orderNo=' + encodeURIComponent(orderNo) + '&name=' + encodeURIComponent(name) + '&coin=' + encodeURIComponent(coin.coinNo) + '&v=5';
    });
    return true;
  }

  if (!initResult() && !initEntry()) {
    initForm();
  }
})();
