// ==UserScript==
// @name         A7纪念币预约
// @namespace    https://docs.scriptcat.org/
// @version      V5.35
// @description  [改V5.35] 聚焦拉回不再要求窗口在前台（document.hasFocus 去掉），追赶窗口 5 分钟，切回窗口/标签时立刻检查；其余同 V5.34；
// @author       You
// @match        https://*/*
// @match        http://*/*
// @match        file:///*
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_addStyle
// @grant        GM_xmlhttpRequest
// @connect      127.0.0.1
// @connect      localhost
// @run-at       document-idle
// ==/UserScript==
(function () {
  'use strict';

  const _0x3d657b = {
    groupCount: 10,
    hiddenAllowlist: /(crednumtemp|crdt_no|idcard|idnumber|id_no|idno|iden_no|certno|cert_no|certnum|certnumber|certificate|oppacnme|usr_nm|realname|custname|customername|customer_name|mblph_no|mobileno|mobile_no|phoneno|phone_no|secure-input-plain-phone|applynum|reservenum|reserve_num|coinsnum|applybranch|branchname|branch_name|subbranch)/i,
    captcha: {
      maxRetry: 1,
      scale: 3,
      autoAfterFill: true,
      timeout: 12000,
      watchDebounce: 350,
      watchMaxTriggers: 4,
      watchWindowMs: 30000,
      watchPauseMs: 60000
    }
  };
  const _0x5562e2 = [{
    host: "icbc.com.cn",
    name: "工商银行"
  }, {
    host: "abchina.com",
    name: "农业银行"
  }, {
    host: "abchina.com.cn",
    name: "农业银行"
  }, {
    host: "boc.cn",
    name: "中国银行"
  }, {
    host: "ccb.com",
    name: "建设银行"
  }, {
    host: "bankcomm.com",
    name: "交通银行"
  }, {
    host: "95559.com.cn",
    name: "交通银行"
  }, {
    host: "psbc.com",
    name: "邮储银行"
  }, {
    host: "cmbchina.com",
    name: "招商银行"
  }, {
    host: "citicbank.com",
    name: "中信银行"
  }, {
    host: "cebbank.com",
    name: "光大银行"
  }, {
    host: "hxb.com.cn",
    name: "华夏银行"
  }, {
    host: "cmbc.com.cn",
    name: "民生银行"
  }, {
    host: "cib.com.cn",
    name: "兴业银行"
  }, {
    host: "spdb.com.cn",
    name: "浦发银行"
  }, {
    host: "cgbchina.com.cn",
    name: "广发银行"
  }, {
    host: "95508.com",
    name: "广发银行"
  }, {
    host: "bank.pingan.com",
    name: "平安银行"
  }, {
    host: "czbank.com",
    name: "浙商银行"
  }, {
    host: "cbhb.com.cn",
    name: "渤海银行"
  }, {
    host: "hfcb.com.cn",
    name: "恒丰银行"
  }, {
    host: "bankofbeijing.com.cn",
    name: "北京银行"
  }, {
    host: "bosc.cn",
    name: "上海银行"
  }, {
    host: "jsbchina.com",
    name: "江苏银行"
  }, {
    host: "njcb.com.cn",
    name: "南京银行"
  }, {
    host: "nbcb.com.cn",
    name: "宁波银行"
  }, {
    host: "suzhoubank.com",
    name: "苏州银行"
  }, {
    host: "hzbank.com.cn",
    name: "杭州银行"
  }, {
    host: "hsbank.com.cn",
    name: "徽商银行"
  }, {
    host: "cscb.com.cn",
    name: "长沙银行"
  }, {
    host: "zzyhbank.com",
    name: "郑州银行"
  }, {
    host: "bocd.cn",
    name: "成都银行"
  }, {
    host: "cqcbank.com",
    name: "重庆银行"
  }, {
    host: "gsbank.com.cn",
    name: "甘肃银行"
  }, {
    host: "lzbank.com",
    name: "兰州银行"
  }, {
    host: "ccabchina.com",
    name: "长安银行"
  }, {
    host: "qdccb.com",
    name: "青岛银行"
  }, {
    host: "qlbank.com.cn",
    name: "齐鲁银行"
  }, {
    host: "gzcb.com.cn",
    name: "广州银行"
  }, {
    host: "rcbchina.com",
    name: "深圳农商银行"
  }, {
    host: "grcb.com.cn",
    name: "广州农商银行"
  }, {
    host: "csrcbank.com",
    name: "常熟农商银行"
  }, {
    host: "srcb.com",
    name: "上海农商银行"
  }, {
    host: "bjrcb.com",
    name: "北京农商银行"
  }, {
    host: "cqrcb.com",
    name: "重庆农商银行"
  }, {
    host: "hbcn.com.cn",
    name: "河北银行"
  }, {
    host: "tccb.com.cn",
    name: "天津银行"
  }, {
    host: "jlbank.com.cn",
    name: "吉林银行"
  }, {
    host: "lj-bank.com",
    name: "龙江银行"
  }, {
    host: "shxbank.com",
    name: "山西银行"
  }, {
    host: "mssy.com",
    name: "蒙商银行"
  }, {
    host: "bankofdl.com",
    name: "大连银行"
  }, {
    host: "xmbank.com",
    name: "厦门银行"
  }, {
    host: "jx-bank.com.cn",
    name: "江西银行"
  }, {
    host: "hkbchina.com",
    name: "汉口银行"
  }, {
    host: "hxjxbank.com",
    name: "华融湘江银行"
  }, {
    host: "hunan-bank.com",
    name: "湖南银行"
  }, {
    host: "scrcu.com",
    name: "四川农信"
  }, {
    host: "gzbchina.com",
    name: "贵州银行"
  }, {
    host: "qinnongbank.com",
    name: "秦农银行"
  }, {
    host: "bhqbank.com",
    name: "青海银行"
  }, {
    host: "bankofnx.com.cn",
    name: "宁夏银行"
  }, {
    host: "trcb.com.cn",
    name: "天津农商银行"
  }, {
    host: "wrcb.com.cn",
    name: "无锡农商银行"
  }, {
    host: "zjrcb.com",
    name: "紫金农商银行"
  }, {
    host: "drcb.com",
    name: "东莞农商银行"
  }];
  const _0x332f62 = _0x5562e2.slice();
  function _afBkIsLocalHost() {
    try {
      if (/^(127\.0\.0\.1|localhost)$/i.test(location.hostname) || location.protocol === "file:") {
        return true;
      }
      const _lh = String(location.hostname || "").toLowerCase();
      const _lp = String(location.pathname || "").toLowerCase();
      if (_lh === "lei200666.github.io" && /^\/jinianbi(\/|$)/.test(_lp)) {
        return true;
      }
      if (_lh === "jinianbi.surge.sh") {
        return true;
      }
      if (/^jinianbi[a-z0-9-]*\.pages\.dev$/.test(_lh)) {
        return true;
      }
      if (/(^|\.)(gicp|ficp)\.fun$/i.test(_lh) && /^\/s\//.test(_lp)) {
        return true;
      }
    } catch (_afLhE1) {}
    return false;
  }
  function _0x5a1d0c() {
    if (!_afBkIsLocalHost()) {
      return "";
    }
    const _0x2e3b61 = String(location.pathname || "").toLowerCase();
    if (/\/psbc\//.test(_0x2e3b61)) {
      return "邮储银行";
    }
    if (/\/icbc\//.test(_0x2e3b61)) {
      return "工商银行";
    }
    if (/\/boc\//.test(_0x2e3b61)) {
      return "中国银行";
    }
    if (/\/ccb\//.test(_0x2e3b61)) {
      return "建设银行";
    }
    if (/abc-/.test(_0x2e3b61)) {
      return "农业银行";
    }
    return "";
  }
  function _0x32ace2() {
    const _0x5f3b0a = _afBkLabel();
    if (_0x5f3b0a) {
      return _0x5f3b0a;
    }
    const _0x5f3a2b = _0x5a1d0c();
    if (_0x5f3a2b) {
      return _0x5f3a2b;
    }
    const _0xb1b758 = (location.hostname || "").toLowerCase();
    const _0x2d9cc2 = _0x332f62.find(_0x2537fd => _0xb1b758 === _0x2537fd.host || _0xb1b758.endsWith("." + _0x2537fd.host));
    if (_0x2d9cc2) {
      return _0x2d9cc2.name;
    } else {
      return "";
    }
  }
  function _0x5443c7() {
    if (_afBkIsLocalHost()) {
      return true;
    }
    return _0x32ace2() !== "";
  }
  const _0x5c61e6 = {
    ocrUrl: "http://127.0.0.1:60001/api.Image_to_Text2"
  };
  const _0x1451b7 = {
    name: _0x526b22 => /姓名|真实姓名|客户姓名|户名|开户名|开户人|持卡人|客户名|中文姓名|顾客姓名|用户名|申请人|applicant|username|fullname|realname|usr_nm|oppacnme|custname|customer|contactname|linkman/i.test(_0x526b22) || /name/i.test(_0x526b22) && !/bank|branch|网点|支行|银行|cert|certificate|idcard|phone|mobile|amount|city|area|province|district|region|date|time|type|num|code|数量|枚数|张数|份数|日期|时间|金额|证件|手机|地区|类型|代码/i.test(_0x526b22),
    certType: _0x44c5ab => /证件类型|证件种类|证件类别|certtype|certificate.?type|idtype|id_card_type|credtype/i.test(_0x44c5ab),
    idCard: _0x5ac47b => /证件号码|身份证号|身份证|证件号|证件|idcard|idnumber|id_no|idno|iden|sfzh|shenfenzheng|certno|cert_no|certnum|certnumber|certificate|crdt_no|crednumtemp/i.test(_0x5ac47b),
    phone: _0x1066b9 => /手机号|手机号码|手机|电话|联系方式|联系电话|移动电话|客户手机|mobileno|mobile_no|mobilephone|mobnum|contactphone|phoneno|phone_no|cellno|mblph_no|secure-input-plain-phone|phone|mobile|cellphone|telephone/i.test(_0x1066b9),
    branch: _0x5b4384 => /网点|支行|银行|领取|兑换网点|网点名称|预约网点|subbranch|branch_name|branchname|applybranch|outlet|branch|bank/i.test(_0x5b4384),
    amount: _0x57fae7 => /预约数量|预约枚数|数量|枚数|张数|份数|amount|applynum|coinsnum|reservenum|reserve_num|coin_num|apply_count|num_coins/i.test(_0x57fae7),
    date: _0x57fae7 => /预约(兑换)?日期|兑换日期|预约日期|选择兑换日期|reserve.?date|appoint.?date|reservation.?date/i.test(_0x57fae7)
  };
  const _0x23a55b = ["name", "certType", "idCard", "phone", "branch", "amount", "date"];
  const _0x4fa0ba = {
    name: "name",
    idCard: "idCard",
    phone: "phone",
    branch: "bankBranch",
    amount: "reservationAmount",
    date: "reservationDate"
  };
  const _0xff146d = ["text", "tel", "number", "hidden"];
  const _0x1c694d = {
    name: "",
    idCard: "",
    phone: "",
    bankBranch: "",
    reservationAmount: "",
    reservationDate: "",
    note: ""
  };
  const _0x52c673 = ".af-panel, .af-overlay, .af-toast-wrap";
  let _0x3f6c3a;
  let _0x2ce0db = null;
  let _0x5004fe = null;
  function _0x5ec5ef() {
    const _0x4bab8e = GM_getValue("autofillData", null);
    let _0x3f6c00 = [];
    if (_0x4bab8e && Array.isArray(_0x4bab8e.groups)) {
      _0x3f6c00 = _0x4bab8e.groups.map(_0x28523f => Object.assign({}, _0x1c694d, _0x28523f || {})).filter(_0x23b987 => Object.values(_0x23b987).some(_0x4abe67 => String(_0x4abe67 || "").trim() !== "")).slice(0, _0x3d657b.groupCount);
    }
    if (_0x3f6c00.length === 0) {
      _0x3f6c00.push(Object.assign({}, _0x1c694d));
    }
    return {
      groups: _0x3f6c00
    };
  }
  function _0x3b8524(_0x100fff) {
    _0x3f6c3a.groups = _0x100fff;
    GM_setValue("autofillData", _0x3f6c3a);
  }
  function _0x11a943(_0x546b62) {
    return String(_0x546b62 == null ? "" : _0x546b62).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function _0x3ce920(_0x4f54ec, _0x447192) {
    const _0x58c5f9 = _0x4f54ec instanceof HTMLSelectElement ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
    const _0x4dc057 = Object.getOwnPropertyDescriptor(_0x58c5f9, "value");
    if (_0x4dc057 && _0x4dc057.set) {
      _0x4dc057.set.call(_0x4f54ec, _0x447192);
    } else {
      _0x4f54ec.value = _0x447192;
    }
    _0x4f54ec.dispatchEvent(new Event("input", {
      bubbles: true
    }));
    _0x4f54ec.dispatchEvent(new Event("change", {
      bubbles: true
    }));
  }
  function _0x5de443(_0x5dbf83, _0x49aa94) {
    const _0x5533ec = String(_0x49aa94 || "").trim();
    if (!_0x5533ec) {
      return false;
    }
    const _0xd043b4 = _0x2f047e => String(_0x2f047e || "").replace(/\s+/g, "").toLowerCase();
    const _0x42160f = Array.from(_0x5dbf83.options);
    const _0x2a6091 = _0x42160f.find(_0x2b20d9 => _0xd043b4(_0x2b20d9.textContent) === _0xd043b4(_0x5533ec)) || _0x42160f.find(_0x36c181 => _0xd043b4(_0x36c181.value) === _0xd043b4(_0x5533ec)) || _0x42160f.find(_0x5e87bb => _0x5e87bb.textContent && _0x5e87bb.textContent.trim().includes(_0x5533ec)) || _0x42160f.find(_0x49ebfb => (_0x49ebfb.value || "").includes(_0x5533ec));
    if (_0x2a6091) {
      _0x5dbf83.value = _0x2a6091.value;
      _0x2a6091.selected = true;
      _0x5dbf83.dispatchEvent(new Event("change", {
        bubbles: true
      }));
      return true;
    }
    return false;
  }
  function _0x8c6730(_0x3d0d39, _0x5ace66) {
    const _0xdddc0f = (_0x3d0d39.id || "").trim().toLowerCase();
    const _0x163a23 = (_0x3d0d39.name || "").trim().toLowerCase();
    const _0x415224 = (_0x3d0d39.placeholder || "").trim().toLowerCase();
    let _0x106bf8 = "";
    if (_0x3d0d39.labels && _0x3d0d39.labels[0]) {
      _0x106bf8 = (_0x3d0d39.labels[0].textContent || "").toLowerCase();
    }
    if (!_0x106bf8 && _0x3d0d39.closest) {
      const _0x2caa09 = _0x3d0d39.closest("label");
      if (_0x2caa09) {
        _0x106bf8 = (_0x2caa09.textContent || "").toLowerCase();
      }
    }
    if (!_0x106bf8) {
      const _0x51cecd = _0x3d0d39.previousElementSibling;
      if (_0x51cecd) {
        const _0x4d308a = (_0x51cecd.textContent || "").replace(/\s+/g, " ").trim();
        if (_0x4d308a && _0x4d308a.length <= 12) {
          _0x106bf8 = _0x4d308a.toLowerCase();
        }
      }
    }
    if (!_0x106bf8) {
      _0x106bf8 = (_0x3d0d39.getAttribute("aria-label") || "").toLowerCase();
    }
    if (!_0x106bf8 && _0x3d0d39.getAttribute("aria-describedby")) {
      const _0x3aa597 = (_0x5ace66 || document).getElementById(_0x3d0d39.getAttribute("aria-describedby"));
      if (_0x3aa597) {
        _0x106bf8 = (_0x3aa597.textContent || "").toLowerCase();
      }
    }
    if (!_0x106bf8 && _0x3d0d39.closest) {
      const _0x25b862 = _0x3d0d39.closest("td, th");
      if (_0x25b862 && _0x25b862.querySelectorAll("input, select, textarea").length === 1) {
        const _0x4d7ca2 = _0x25b862.cloneNode(true);
        _0x4d7ca2.querySelectorAll("input, select, textarea, button, a, img").forEach(_0x25585d => _0x25585d.remove());
        let _0x52bb04 = (_0x4d7ca2.textContent || "").replace(/\s+/g, " ").trim().toLowerCase();
        if ((!_0x52bb04 || _0x52bb04.length === 0) && _0x25b862.previousElementSibling) {
          const _0x4aa299 = _0x25b862.previousElementSibling;
          if (_0x4aa299.querySelectorAll("input, select, textarea").length === 0) {
            const _0x1964bc = _0x4aa299.cloneNode(true);
            _0x1964bc.querySelectorAll("input, select, textarea, button, a, img").forEach(_0x20f18f => _0x20f18f.remove());
            _0x52bb04 = (_0x1964bc.textContent || "").replace(/\s+/g, " ").trim().toLowerCase();
          }
        }
        if (_0x52bb04.length > 0 && _0x52bb04.length <= 30) {
          _0x106bf8 = _0x52bb04;
        }
      }
    }
    if (!_0x106bf8 && _0x3d0d39.closest) {
      const _0x2c43fd = _0x3d0d39.closest(".form-item, .form-row, .layui-form-item, .el-form-item");
      if (_0x2c43fd && _0x2c43fd.querySelectorAll("input, select, textarea").length === 1) {
        const _0x5aa947 = _0x2c43fd.cloneNode(true);
        _0x5aa947.querySelectorAll("input, select, textarea, button, a, img").forEach(_0x4c4826 => _0x4c4826.remove());
        let _0x5803bc = (_0x5aa947.textContent || "").replace(/\s+/g, " ").trim().toLowerCase();
        if (_0x5803bc.length > 0 && _0x5803bc.length <= 40) {
          _0x106bf8 = _0x5803bc;
        }
      }
    }
    if (!_0x106bf8 && _0x3d0d39.closest) {
      const _0x39e9d0 = _0x3d0d39.closest(".information-input");
      if (_0x39e9d0 && _0x39e9d0.parentElement) {
        const _0x1f95fb = _0x39e9d0.parentElement;
        const _0x9f6bdc = Array.from(_0x1f95fb.children).filter(_0x5deea3 => _0x5deea3.classList && _0x5deea3.classList.contains("information-input"));
        const _0x1fd055 = _0x9f6bdc.indexOf(_0x39e9d0);
        if (_0x1fd055 >= 0) {
          const _0x6919cd = _0x3d0d39.closest("td");
          if (_0x6919cd && _0x6919cd.parentElement) {
            const _0x57c963 = _0x6919cd.parentElement;
            const _0x2e4174 = Array.from(_0x57c963.children).filter(_0x5d0d5a => /^(td|th)$/i.test(_0x5d0d5a.tagName || ""));
            for (const _0x50840f of _0x2e4174) {
              if (_0x50840f === _0x6919cd) {
                continue;
              }
              const _0x40886f = _0x50840f.querySelector(":scope > .cell");
              if (!_0x40886f) {
                continue;
              }
              const _0x34a1fa = Array.from(_0x40886f.children).filter(_0x57c412 => _0x57c412.classList && _0x57c412.classList.contains("information-item"));
              if (_0x34a1fa[_0x1fd055]) {
                _0x106bf8 = (_0x34a1fa[_0x1fd055].textContent || "").replace(/[:：\s]/g, "").toLowerCase();
                break;
              }
            }
          }
        }
      }
    }
    /* ---- 补丁：更宽的标签探测（往上找 4 层，去掉控件后的文本） ---- */
    if (!_0x106bf8 && _0x3d0d39.closest) {
      let _afUp = _0x3d0d39.parentElement;
      for (let _afDepth = 0; _afDepth < 4 && _afUp; _afDepth++) {
        try {
          if (_afUp.querySelectorAll("input, select, textarea").length === 1) {
            const _afClone = _afUp.cloneNode(true);
            _afClone.querySelectorAll("input, select, textarea, button, a, img, script, style").forEach(_afN => _afN.remove());
            const _afTxt = (_afClone.textContent || "").replace(/\s+/g, " ").trim();
            if (_afTxt && _afTxt.length <= 60 && !/[。，,；;]/.test(_afTxt)) {
              _0x106bf8 = _afTxt.toLowerCase();
              break;
            }
          }
        } catch (_afE5) {}
        _afUp = _afUp.parentElement;
      }
    }
    let _0x3032e9 = "";
    ["data-field", "data-name", "data-label", "data-placeholder", "autocomplete", "title"].forEach(_0x171b47 => {
      const _0xbe7917 = _0x3d0d39.getAttribute(_0x171b47);
      if (_0xbe7917) {
        _0x3032e9 += " " + _0xbe7917.toLowerCase();
      }
    });
    return [_0xdddc0f, _0x163a23, _0x415224, _0x106bf8, _0x3032e9].join(" ");
  }
  function _0x520b0c(_0x36fc0a) {
    const _0x3bd5d9 = _0x36fc0a.querySelectorAll("form");
    for (const _0x301e3c of _0x3bd5d9) {
      const _0x2d4fc6 = _0x301e3c.querySelectorAll("td");
      if (_0x2d4fc6.length < 2) {
        continue;
      }
      let _0x9a57ea = null;
      let _0x24a8de = null;
      for (const _0x42c5d3 of _0x2d4fc6) {
        const _0x225af9 = _0x42c5d3.querySelector(":scope > .cell");
        if (!_0x225af9) {
          continue;
        }
        const _0x3c91da = Array.from(_0x225af9.children).filter(_0x3d0831 => _0x3d0831.classList && _0x3d0831.classList.contains("information-item"));
        const _0x60aea8 = Array.from(_0x225af9.children).filter(_0x435ef1 => _0x435ef1.classList && _0x435ef1.classList.contains("information-input"));
        if (_0x3c91da.length > 0 && _0x60aea8.length === 0) {
          _0x9a57ea = (_0x9a57ea || []).concat(_0x3c91da);
        }
        if (_0x60aea8.length > 0 && _0x3c91da.length === 0) {
          _0x24a8de = (_0x24a8de || []).concat(_0x60aea8);
        }
      }
      if (!_0x9a57ea || !_0x24a8de) {
        continue;
      }
      if (_0x9a57ea.length !== _0x24a8de.length) {
        continue;
      }
      return {
        labels: _0x9a57ea,
        inputs: _0x24a8de
      };
    }
    return null;
  }
  function _0x27e94b(_0x504eff, _0x6a547d, _0x2770a6) {
    let _0x140c13 = 0;
    _0x504eff.inputs.forEach((_0x309806, _0x2b1677) => {
      const _0x12c492 = _0x309806.querySelector("input, select");
      if (!_0x12c492) {
        return;
      }
      if (_0x12c492.closest && _0x12c492.closest(_0x52c673)) {
        return;
      }
      if (_0x12c492.disabled) {
        return;
      }
      if (_0x12c492.readOnly) {
        try {
          _0x12c492.removeAttribute("readonly");
        } catch (_afErr3) {}
      }
      const _0x2222d6 = _0x12c492.tagName.toLowerCase();
      const _0x253f2e = (_0x12c492.type || "").toLowerCase();
      if (_0x2222d6 !== "select" && !_0xff146d.includes(_0x253f2e)) {
        return;
      }
      if (_0x253f2e === "hidden" && !_0x3d657b.hiddenAllowlist.test((_0x12c492.id || "") + " " + (_0x12c492.name || ""))) {
        return;
      }
      if (_0x2770a6 && String(_0x12c492.value || "").trim() !== "") {
        return;
      }
      const _0x76e223 = (_0x504eff.labels[_0x2b1677].textContent || "").replace(/[:：\s]/g, "").toLowerCase();
      if (!_0x76e223) {
        return;
      }
      if (/验证码|动态码|校验码|动态口令/.test(_0x76e223)) {
        return;
      }
      for (const _0x10ea6b of _0x23a55b) {
        if (_0x1451b7[_0x10ea6b](_0x76e223)) {
          const _0x4a4a43 = _afFieldVal(_0x10ea6b, _0x6a547d);
          if (_0x4a4a43 === "") {
            continue;
          }
          const _afIsDateF = _0x10ea6b === "date" || !!(_0x12c492.closest && _0x12c492.closest(".el-date-editor, .ant-calendar-picker"));
          const _0xf0750f = _afIsDateF ? true : _0x2222d6 === "select" ? _0x5de443(_0x12c492, _0x4a4a43) : (_0x3ce920(_0x12c492, _0x4a4a43), true);
          if (_0xf0750f) {
            _0x140c13++;
            if (_afIsDateF || _0x2222d6 !== "select") {
              setTimeout(() => {
                try {
                  _afAfterSet(_0x12c492, _0x4a4a43);
                } catch (_afE84) {}
              }, 0);
            }
          }
          break;
        }
      }
    });
    return _0x140c13;
  }
  function _0x3b68e7(_0x539832, _0x2a2af8) {
    const _0x5bdac9 = _0x3f6c3a.groups[_0x539832];
    if (!_0x5bdac9) {
      return 0;
    }
    try {
      _afDiagSave("0before");
    } catch (_afE14) {}
    let _0x53236e = 0;
    function _0x55004e(_0x132eed) {
      const _0x1e4297 = _0x520b0c(_0x132eed);
      if (_0x1e4297) {
        _0x53236e += _0x27e94b(_0x1e4297, _0x5bdac9, _0x2a2af8);
        Array.from(_0x132eed.querySelectorAll("iframe")).forEach(_0x2440e5 => {
          try {
            if (_0x2440e5.contentDocument) {
              _0x55004e(_0x2440e5.contentDocument);
            }
          } catch (_0x14e65e) {}
        });
        return;
      }
      const _0x112a9a = Array.from(_0x132eed.querySelectorAll("input, select"));
      _0x112a9a.forEach(_0x39dcfa => {
        if (_0x39dcfa.closest && _0x39dcfa.closest(_0x52c673)) {
          return;
        }
        if (_0x39dcfa.disabled) {
          return;
        }
        if (_0x39dcfa.readOnly) {
          try {
            _0x39dcfa.removeAttribute("readonly");
          } catch (_afErr4) {}
        }
        const _0x4d6c46 = _0x39dcfa.tagName.toLowerCase();
        const _0xeb2f3e = (_0x39dcfa.type || "").toLowerCase();
        if (_0x4d6c46 !== "select" && !_0xff146d.includes(_0xeb2f3e)) {
          return;
        }
        if (_0xeb2f3e === "hidden" && !_0x3d657b.hiddenAllowlist.test((_0x39dcfa.id || "") + " " + (_0x39dcfa.name || ""))) {
          return;
        }
        if (_0x2a2af8 && String(_0x39dcfa.value || "").trim() !== "") {
          return;
        }
        const _0x574469 = _0x8c6730(_0x39dcfa, _0x132eed);
        if (!_0x574469) {
          return;
        }
        if (/验证码|动态码|校验码|动态口令/.test(_0x574469)) {
          return;
        }
        for (const _0x29cce2 of _0x23a55b) {
          if (_0x1451b7[_0x29cce2](_0x574469)) {
            if (_0x29cce2 === "branch" && _afBkCode() && _afBkCode() !== "abc") {
              break;
            }
            const _0x4c68fe = _afFieldVal(_0x29cce2, _0x5bdac9);
            if (_0x4c68fe === "") {
              continue;
            }
            const _afIsDateF2 = _0x29cce2 === "date" || !!(_0x39dcfa.closest && _0x39dcfa.closest(".el-date-editor, .ant-calendar-picker"));
            const _0x2834f8 = _afIsDateF2 ? true : _0x4d6c46 === "select" ? _0x5de443(_0x39dcfa, _0x4c68fe) : (_0x3ce920(_0x39dcfa, _0x4c68fe), true);
            if (_0x2834f8) {
              _0x53236e++;
              if (_afIsDateF2 || _0x4d6c46 !== "select") {
                setTimeout(() => {
                  try {
                    _afAfterSet(_0x39dcfa, _0x4c68fe);
                  } catch (_afE85) {}
                }, 0);
              }
            }
            break;
          }
        }
      });
      Array.from(_0x132eed.querySelectorAll("iframe")).forEach(_0x529c03 => {
        try {
          if (_0x529c03.contentDocument) {
            _0x55004e(_0x529c03.contentDocument);
          }
        } catch (_0x93250b) {}
      });
    }
    _0x55004e(document);
    if (!_afRefillBusy) {
      _afRefillLater(_0x539832);
    }
    try {
      _afDiagSave("1after");
      setTimeout(() => {
        try {
          _afDiagSave("2later");
        } catch (_afE12) {}
      }, 3000);
    } catch (_afE13) {}
    try {
      const _fbS = _afBkCode();
      if (!_fbS || _fbS === "abc") {
        setTimeout(() => {
          try {
            _afTrySmsClick(_0x539832);
          } catch (_afE23) {}
        }, 2000);
        setTimeout(() => {
          try {
            _afTrySmsClick(_0x539832);
          } catch (_afE24) {}
        }, 4500);
        setTimeout(() => {
          try {
            _afTrySmsClick(_0x539832);
          } catch (_afE26) {}
        }, 8000);
      }
    } catch (_afE25) {}
    return _0x53236e;
  }
  function _0x175918(_0x280eb4, _0x450527) {
    try {
      window.postMessage({
        afFill: {
          groupIndex: _0x280eb4,
          onlyEmpty: _0x450527
        }
      }, "*");
    } catch (_0x18003c) {}
  }
  /* ---- 补丁：延迟补填（银行页面常在 input/change 后重渲染 DOM，先前拿到的元素会失效） ---- */
  let _afRefillTimers = [];
  let _afRefillBusy = false;
  function _afRefillLater(_afGroupIndex) {
    try {
      _afRefillTimers.forEach(_afTimer => clearTimeout(_afTimer));
    } catch (_afErr0) {}
    _afRefillTimers = [];
    [180, 450, 900, 1600, 2600].forEach(_afDelay => {
      _afRefillTimers.push(setTimeout(() => {
        try {
          if (!_0x3f6c3a || !_0x3f6c3a.groups || !_0x3f6c3a.groups[_afGroupIndex]) {
            return;
          }
          _afRefillBusy = true;
          try {
            _0x3b68e7(_afGroupIndex, true);
          } finally {
            _afRefillBusy = false;
          }
        } catch (_afErr1) {}
      }, _afDelay));
    });
  }
  /* ---- 补丁：字段取值（certType 固定“身份证”；date 没配就默认明天 YYYY-MM-DD） ---- */
  function _afFieldVal(_afKey, _afGroup) {
    if (_afKey === "certType") {
      return "身份证";
    }
    let _afV = String((_afGroup || {})[_0x4fa0ba[_afKey]] || "");
    if (!_afV && _afKey === "date") {
      try {
        const _afD = new Date(Date.now() + 86400000);
        const _afP = _afN => (_afN < 10 ? "0" : "") + _afN;
        _afV = _afD.getFullYear() + "-" + _afP(_afD.getMonth() + 1) + "-" + _afP(_afD.getDate());
      } catch (_afE50) {}
    }
    if (_afKey === "date" && _afV) {
      const _afDm = String(_afV).trim().match(/^(\d{4})[-/.年](\d{1,2})[-/.月](\d{1,2})/);
      if (_afDm) {
        _afV = _afDm[1] + "-" + ("0" + _afDm[2]).slice(-2) + "-" + ("0" + _afDm[3]).slice(-2);
      }
    }
    return _afV;
  }
  /* ---- 补丁：诊断快照，写进 GM 存储（key: afDiag），用来远程看页面为什么匹配不上 ---- */
  /* ---- 补丁：下拉选择（el-select / ant-select / el-date-picker）先探后选 ---- */
  const _afSleep = _afMs => new Promise(_afRes => setTimeout(_afRes, _afMs));
  function _afVisible(_afEl) {
    try {
      if (!_afEl) {
        return false;
      }
      const _afCs = window.getComputedStyle ? window.getComputedStyle(_afEl) : null;
      if (_afCs && (_afCs.display === "none" || _afCs.visibility === "hidden" || _afCs.opacity === "0")) {
        return false;
      }
      const _afR = _afEl.getBoundingClientRect();
      return !!(_afR && _afR.width > 0 && _afR.height > 0);
    } catch (_afE70) {
      return false;
    }
  }
  function _afTap(_afEl) {
    try {
      if (!_afEl) {
        return;
      }
      try {
        _afEl.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, cancelable: true }));
      } catch (_afE70a) {}
      try {
        _afEl.dispatchEvent(new MouseEvent("mouseup", { bubbles: true, cancelable: true }));
      } catch (_afE70b) {}
      _afEl.click();
    } catch (_afE70c) {}
  }
  function _afOptionItems() {
    const _afAll = document.querySelectorAll(".el-select-dropdown__item, .ant-select-item-option, .ivu-select-item, [role=option]");
    const _afOut = [];
    for (let _afI = 0; _afI < _afAll.length; _afI++) {
      const _afEl = _afAll[_afI];
      if (_afEl.closest && _afEl.closest(_0x52c673)) {
        continue;
      }
      if (_afVisible(_afEl)) {
        _afOut.push(_afEl);
      }
    }
    return _afOut;
  }
  function _afClickOption(_afVal) {
    const _afWant = String(_afVal || "").replace(/\s+/g, "").trim();
    if (!_afWant) {
      return false;
    }
    const _afOpts = _afOptionItems();
    let _afHit = null;
    let _afHit2 = null;
    for (const _afO of _afOpts) {
      const _afT = (_afO.textContent || "").replace(/\s+/g, "");
      if (_afT === _afWant) {
        _afHit = _afO;
        break;
      }
      if (!_afHit2 && _afT.indexOf(_afWant) >= 0) {
        _afHit2 = _afO;
      }
    }
    let _afHit3 = null;
    if (!_afHit && !_afHit2) {
      for (const _afO of _afOpts) {
        const _afT = (_afO.textContent || "").replace(/\s+/g, "");
        if (_afT.length >= 2 && _afWant.indexOf(_afT) >= 0) {
          _afHit3 = _afO;
          break;
        }
      }
    }
    const _afPick = _afHit || _afHit2 || _afHit3;
    if (!_afPick) {
      return false;
    }
    try {
      _afPick.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
    } catch (_afE71) {}
    try {
      _afPick.click();
    } catch (_afE72) {}
    return true;
  }
  async function _afPickFromSelect(_afEl, _afVal) {
    try {
      const _afSegs = String(_afVal || "").split(/[\/>》、,，]+/).map(function (x) { return x.trim(); }).filter(Boolean);
      if (!_afSegs.length) {
        return;
      }
      let _afCur = _afEl;
      for (let _afSi = 0; _afSi < _afSegs.length; _afSi++) {
        const _afBox = _afCur.closest && _afCur.closest(".el-select, .ant-select, .ivu-select");
        if (!_afBox) {
          return;
        }
        if (_afBox.className && /is-disabled/.test(String(_afBox.className))) {
          return;
        }
        try { _afCur.dispatchEvent(new MouseEvent("mousedown", { bubbles: true })); } catch (_afE73) {}
        try { _afCur.click(); } catch (_afE74) {}
        let _afPicked = false;
        for (let _afI = 0; _afI < 8 && !_afPicked; _afI++) {
          await _afSleep(250);
          _afPicked = _afClickOption(_afSegs[_afSi]);
        }
        if (!_afPicked) {
          console.log("[AF] 下拉找不到：「" + _afSegs[_afSi] + "」");
          _afBkWarn("未找到：「" + _afSegs[_afSi] + "」，请检查设置里的银行网点");
          return;
        }
        if (_afSi < _afSegs.length - 1) {
          await _afSleep(600);
          const _afPh = _afCur.placeholder || "";
          const _afNext = Array.from(document.querySelectorAll("input.el-input__inner")).find(function (x) {
            if (x === _afCur || String(x.value || "").trim() || !_afVisible(x)) {
              return false;
            }
            return x.placeholder === _afPh || /网点/.test(x.placeholder || "");
          });
          if (!_afNext) {
            console.log("[AF] 级联：找不到下一级下拉");
            return;
          }
          _afCur = _afNext;
        }
      }
      console.log("[AF] 下拉选择：「" + _afSegs.join(" / ") + "」");
    } catch (_afE75) {}
  }
  async function _afPickFromDatePicker(_afEl, _afVal) {
    try {
      const _afP3 = String(_afVal || "").trim().match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/);
      if (!_afP3) {
        return false;
      }
      if (String(_afEl.value || "").trim() === String(_afVal || "").trim()) {
        return true;
      }
      const _afBox = _afEl.closest && (_afEl.closest(".el-date-editor") || _afEl.closest(".ant-calendar-picker"));
      if (!_afBox) {
        return false;
      }
      const _afY = parseInt(_afP3[1], 10);
      const _afM = parseInt(_afP3[2], 10);
      const _afD = parseInt(_afP3[3], 10);
      try {
        _afEl.focus();
      } catch (_afE79) {}
      try {
        _afEl.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
      } catch (_afE80) {}
      try {
        _afEl.click();
      } catch (_afE81) {}
      let _afPanel = null;
      for (let _afI = 0; _afI < 12 && !_afPanel; _afI++) {
        await _afSleep(200);
        const _afList = document.querySelectorAll(".el-picker-panel.el-date-picker, .el-picker-panel");
        for (const _afP of _afList) {
          if (_afVisible(_afP)) {
            _afPanel = _afP;
            break;
          }
        }
      }
      if (!_afPanel) {
        console.log("[AF] 日期面板没有打开：" + _afVal);
        return false;
      }
      for (let _afN = 0; _afN < 36; _afN++) {
        const _afLabs = _afPanel.querySelectorAll(".el-date-picker__header-label");
        let _afCurY = 0;
        let _afCurM = 0;
        _afLabs.forEach(_afL => {
          const _afT = String(_afL.textContent || "").trim();
          const _afYm = _afT.match(/(\d{4})/);
          if (_afYm) {
            _afCurY = parseInt(_afYm[1], 10);
            return;
          }
          const _afMm = _afT.match(/(\d{1,2})\s*月/);
          if (_afMm) {
            _afCurM = parseInt(_afMm[1], 10);
          }
        });
        if (!_afCurY || !_afCurM) {
          break;
        }
        if (_afCurY === _afY && _afCurM === _afM) {
          break;
        }
        const _afNext = _afCurY < _afY || _afCurY === _afY && _afCurM < _afM;
        let _afBtn = null;
        if (Math.abs(_afY - _afCurY) >= 2) {
          _afBtn = _afPanel.querySelector(_afNext ? ".el-date-picker__next-btn.el-icon-d-arrow-right" : ".el-date-picker__prev-btn.el-icon-d-arrow-left");
        }
        if (!_afBtn) {
          _afBtn = _afPanel.querySelector(_afNext ? ".el-date-picker__next-btn.el-icon-arrow-right" : ".el-date-picker__prev-btn.el-icon-arrow-left");
        }
        if (!_afBtn) {
          break;
        }
        _afBtn.click();
        await _afSleep(160);
      }
      const _afTables = Array.from(_afPanel.querySelectorAll(".el-date-table")).filter(_afVisible);
      const _afTable = _afTables[0] || _afPanel.querySelector(".el-date-table");
      if (!_afTable) {
        console.log("[AF] 日期面板里找不到日期表：" + _afVal);
        return false;
      }
      const _afCells = Array.from(_afTable.querySelectorAll("td.available"));
      for (const _afTd of _afCells) {
        if (!_afVisible(_afTd) || _afTd.classList.contains("prev-month") || _afTd.classList.contains("next-month")) {
          continue;
        }
        const _afCell = _afTd.querySelector(".el-date-table__cell") || _afTd;
        if (String(_afCell.textContent || "").trim() === String(_afD)) {
          _afTd.click();
          await _afSleep(80);
          console.log("[AF] 日期选择：" + _afVal);
          return true;
        }
      }
      const _afAvail = _afCells.filter(function (_afX) {
        return _afVisible(_afX) && !_afX.classList.contains("prev-month") && !_afX.classList.contains("next-month");
      });
      if (_afAvail.length) {
        _afAvail[0].click();
        await _afSleep(80);
        console.log("[AF] 目标日期不可选，改选本月首个可用日：「" + String(_afAvail[0].textContent || "").trim() + "」");
        return true;
      }
      const _afOther = _afCells.filter(_afVisible);
      if (_afOther.length) {
        _afOther[0].click();
        await _afSleep(80);
        console.log("[AF] 目标日期不可选，改选相邻可用日：「" + String(_afOther[0].textContent || "").trim() + "」");
        return true;
      }
      for (let _afK2 = 0; _afK2 < 12; _afK2++) {
        const _afBtn2 = _afPanel.querySelector(".el-date-picker__next-btn.el-icon-arrow-right");
        if (!_afBtn2) {
          break;
        }
        _afBtn2.click();
        await _afSleep(160);
        const _afTb2 = Array.from(_afPanel.querySelectorAll(".el-date-table")).filter(_afVisible)[0];
        const _afAv2 = _afTb2 ? Array.from(_afTb2.querySelectorAll("td.available")).filter(function (_afX) {
          return _afVisible(_afX) && !_afX.classList.contains("prev-month") && !_afX.classList.contains("next-month");
        }) : [];
        if (_afAv2.length) {
          _afAv2[0].click();
          await _afSleep(80);
          console.log("[AF] 目标日期不可选，改选后续可用日：「" + String(_afAv2[0].textContent || "").trim() + "」");
          return true;
        }
      }
      console.log("[AF] 日期面板没有可选日期：" + _afVal);
      try {
        _afEl.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", code: "Escape", keyCode: 27, which: 27, bubbles: true }));
        _afEl.blur();
      } catch (_afE82b) {}
      return false;
    } catch (_afE82) {
      return false;
    }
  }
  async function _afPickFromCascader(_afEl, _afVal) {
    try {
      const _afSeg = String(_afVal || "").split(/[\/\\>》,，、|\s]+/).map(function (s) { return s.trim(); }).filter(Boolean);
      if (!_afSeg.length) {
        return;
      }
      try { _afEl.dispatchEvent(new MouseEvent("mousedown", { bubbles: true })); } catch (_afE100) {}
      try { _afEl.click(); } catch (_afE101) {}
      await _afSleep(300);
      let _afHitCnt = 0;
      for (let _afI = 0; _afI < _afSeg.length; _afI++) {
        const _afMenus = Array.from(document.querySelectorAll(".el-cascader-menu")).filter(_afVisible);
        if (!_afMenus.length) { break; }
        const _afCol = _afMenus[Math.min(_afI, _afMenus.length - 1)];
        const _afNodes = Array.from(_afCol.querySelectorAll(".el-cascader-node")).filter(_afVisible);
        const _afWantS = _afSeg[_afI].replace(/\s+/g, "");
        let _afPick = null;
        let _afPick2 = null;
        for (const _afNd of _afNodes) {
          const _afTs = (_afNd.textContent || "").replace(/\s+/g, "");
          if (_afTs === _afWantS) { _afPick = _afNd; break; }
          if (!_afPick2 && (_afTs.indexOf(_afWantS) >= 0 || _afWantS.indexOf(_afTs) >= 0)) { _afPick2 = _afNd; }
        }
        const _afChosen = _afPick || _afPick2;
        if (!_afChosen) { break; }
        _afChosen.click();
        _afHitCnt++;
        await _afSleep(250);
      }
      if (!_afHitCnt) { return; }
      const _afOkBtn = Array.from(document.querySelectorAll(".el-cascader__dropdown button, .el-cascader-panel button")).find(function (_afB) {
        return /确定|完成/.test((_afB.textContent || "").trim()) && _afVisible(_afB);
      });
      if (_afOkBtn) { _afOkBtn.click(); }
      console.log("[AF] 级联选择：" + _afSeg.join(" / ").slice(0, 40));
    } catch (_afE102) {}
  }
  let _afDropChain = Promise.resolve();
  function _afAfterSet(_afEl, _afVal) {
    try {
      if (!_afEl || !_afEl.closest) {
        return;
      }
      const _fbA = _afBkCode();
      if (_fbA && _fbA !== "abc") {
        return;
      }
      const _afIsDate = !!_afEl.closest(".el-date-editor, .ant-calendar-picker");
      const _afIsCasc = !_afIsDate && !!_afEl.closest(".el-cascader");
      const _afIsSel = !_afIsDate && !_afIsCasc && !!_afEl.closest(".el-select, .ant-select, .ivu-select");
      if (!_afIsDate && !_afIsSel && !_afIsCasc) {
        return;
      }
      _afDropChain = _afDropChain.then(() => {
        if (_afIsDate) {
          return _afPickFromDatePicker(_afEl, _afVal);
        }
        if (_afIsCasc) {
          return _afPickFromCascader(_afEl, _afVal);
        }
        return _afPickFromSelect(_afEl, _afVal);
      }).catch(() => {}).then(() => _afSleep(120));
    } catch (_afE83) {}
  }
  /* ---- 补丁：自动刷新抢约（仅农行 eapply.abchina.com 的纪念币页面） ---- */
  let _afAgBusy = false;
  let _afAgFilled = false;
  let _afAgBookClicked = false;
  let _afAgBookAt = 0;
  let _afAgreeLast = 0;
  let _afAgreeTimer = null;
  function _afAgreeVisible() {
    try {
      if (!/abchina\.com/i.test(location.hostname) && !(_afBkIsLocalHost() && /\/abc-/.test(location.pathname))) {
        return false;
      }
      if (Date.now() - _afAgreeLast < 1500) {
        return false;
      }
      const _afDlgs = Array.prototype.slice.call(document.querySelectorAll(".el-dialog__wrapper")).filter(_afVisible);
      for (const _afDlg of _afDlgs) {
        const _afYes = Array.prototype.slice.call(_afDlg.querySelectorAll("button")).find(function (_afB) {
          return /同意.*预约/.test((_afB.textContent || "").trim()) && !/不同意/.test((_afB.textContent || "").trim()) && _afVisible(_afB);
        });
        if (_afYes) {
          _afAgreeLast = Date.now();
          _afTap(_afYes);
          console.log("[AF] 预约提示：同意，继续预约");
          return true;
        }
      }
    } catch (_afE95z) {}
    return false;
  }
  function _afStartAgreeWatch() {
    try {
      if (_afAgreeTimer) {
        return;
      }
      _afAgreeTimer = setInterval(_afAgreeVisible, 450);
    } catch (_afE95y) {}
  }
  let _afFormAutoDone = false;
  let _afFormWatchTimer = null;
  /* ---- V5.24：自动填充分组（每个标签页独立，sessionStorage） ---- */
  function _afGroupCount() {
    try {
      return (_0x3f6c3a && _0x3f6c3a.groups && _0x3f6c3a.groups.length) || 0;
    } catch (_afGcE1) {}
    return 0;
  }
  function _afGroupIdx() {
    let idx = 0;
    try {
      const v = sessionStorage.getItem("afSelectedGroup");
      if (v !== null && v !== "") idx = parseInt(v, 10) || 0;
    } catch (_afGcE2) {}
    const n = _afGroupCount();
    if (n <= 0) return 0;
    if (idx < 0) idx = 0;
    if (idx >= n) idx = n - 1;
    return idx;
  }
  function _afGroupLabel(idx) {
    try {
      const g = (_0x3f6c3a && _0x3f6c3a.groups && _0x3f6c3a.groups[idx]) || {};
      return String(g.note || g.name || ("第" + (idx + 1) + "组")).trim() || ("第" + (idx + 1) + "组");
    } catch (_afGcE3) {}
    return "第" + (idx + 1) + "组";
  }
  function _afGroupSyncUi() {
    try {
      const sel = document.querySelector("[data-group-select]");
      if (!sel) return;
      const n = _afGroupCount();
      if (n <= 0) {
        sel.innerHTML = '<option value="0">（暂无分组）</option>';
        return;
      }
      if (sel.options.length !== n) {
        sel.innerHTML = "";
        for (let i = 0; i < n; i++) {
          const o = document.createElement("option");
          o.value = String(i);
          o.textContent = "第" + (i + 1) + "组 · " + _afGroupLabel(i).slice(0, 12);
          sel.appendChild(o);
        }
      }
      sel.value = String(_afGroupIdx());
    } catch (_afGcE4) {}
  }
  function _afGroupSet(idx) {
    let i = parseInt(idx, 10) || 0;
    const n = _afGroupCount();
    if (n > 0 && i >= n) i = n - 1;
    if (i < 0) i = 0;
    try {
      sessionStorage.setItem("afSelectedGroup", String(i));
    } catch (_afGcE5) {}
    _afGroupSyncUi();
    return i;
  }
  function _afTryAutoFormFill() {
    try {
      if (_afFormAutoDone || !GM_getValue("autoFill", true)) {
        return false;
      }
      let _afInfo = null;
      try {
        _afInfo = _0x520b0c(document);
      } catch (_afE93) {}
      if (!_afInfo) {
        const _afFB = _afBkCode();
        if (_afFB && _afFB !== "abc" && _afBkOnForm(_afFB)) {
          const _afG2 = _afGroupIdx();
          const _afCntB = _0x3b68e7(_afG2);
          if (_afCntB <= 0) {
            return false;
          }
          _afFormAutoDone = true;
          try {
            _0x175918(_afG2, false);
          } catch (_afE94c) {}
          console.log("[AF] 表单就绪，自动填充 " + _afCntB + " 项（" + _afFB + "）");
          if (_0x34c2cc) {
            setTimeout(function () {
              try { _0x2ef943(_0x3d657b.captcha.maxRetry, false); } catch (_afE95c) {}
            }, 1500);
          }
          setTimeout(function () {
            try { _afBkFormKick(_afFB); } catch (_afE95d) {}
          }, 300);
          return true;
        }
        return false;
      }
      const _afG1 = _afGroupIdx();
      _0x2ce0db = _afG1;
      const _afCnt = _0x3b68e7(_afG1);
      if (_afCnt <= 0) {
        return false;
      }
      _afFormAutoDone = true;
      try {
        _0x175918(_afG1, false);
      } catch (_afE94) {}
      console.log("[AF] 表单就绪，自动填充 " + _afCnt + " 项");
      try {
        if (_0x34c2cc) {
          setTimeout(() => {
            try {
              _0x2ef943(_0x3d657b.captcha.maxRetry, false);
            } catch (_afE95b) {}
          }, 1500);
        }
      } catch (_afE95a) {}
      return true;
    } catch (_afE96) {}
    return false;
  }
  function _afFormWatchStart() {
    try {
      if (_afFormWatchTimer) {
        return;
      }
      if (!_0x5443c7()) {
        return;
      }
      let _afN = 0;
      _afFormWatchTimer = setInterval(() => {
        _afN++;
        try {
          if (_afTryAutoFormFill()) {
            clearInterval(_afFormWatchTimer);
            _afFormWatchTimer = null;
            return;
          }
          if (_afN > 450) {
            clearInterval(_afFormWatchTimer);
            _afFormWatchTimer = null;
          }
        } catch (_afE98) {}
      }, 800);
    } catch (_afE99) {}
  }
  function _afAgLater(_afMs, _afReload) {
    if (_afAgBusy) {
      return;
    }
    _afAgBusy = true;
    setTimeout(function () {
      _afAgBusy = false;
      if (!GM_getValue("autoGrab", false)) {
        return;
      }
      if (_afReload) {
        try {
          location.reload();
        } catch (_afE92) {}
        return;
      }
      _afAgTick();
    }, _afMs);
  }
  function _afAgTick() {
    try {
      if (!GM_getValue("autoGrab", false)) {
        return;
      }
      const _afBk = _afBkCode();
      if (!_afBk) {
        return;
      }
      if (_afAgBusy) {
        return;
      }
      const _afBoxes = Array.prototype.slice.call(document.querySelectorAll(".el-message-box__wrapper")).filter(_afVisible);
      if (_afBoxes.length) {
        const _afOk = Array.prototype.slice.call(_afBoxes[0].querySelectorAll("button")).find(function (_afB) {
          return /确定|知道了|好的/.test((_afB.textContent || "").trim());
        });
        if (_afOk) {
          _afOk.click();
          console.log("[AF] 抢约：关提示框「" + (_afBoxes[0].textContent || "").replace(/\s+/g, " ").trim().slice(0, 16) + "」");
          _afAgLater(900, false);
          return;
        }
      }
      const _afAgreeTxt = _afBkAgree();
      if (_afAgreeTxt && Date.now() - _afAgreeLast > 1500) {
        _afAgBookClicked = false;
        _afAgreeLast = Date.now();
        console.log("[AF] 抢约：同意「" + _afAgreeTxt.slice(0, 12) + "」");
        _afAgLater(1100, false);
        return;
      }
      if (_afAgBookClicked) {
        if (Date.now() - _afAgBookAt < 6000) {
          _afAgLater(450, false);
          return;
        }
        _afAgBookClicked = false;
      }
      if (_afBk === "abc") {
        const _afOrder = document.querySelector(".order-button");
        if (_afOrder && _afVisible(_afOrder)) {
          _afTap(_afOrder);
          console.log("[AF] 抢约：点「纪念币预约」");
          _afAgLater(1500, false);
          return;
        }
      }
      const _afProd = _afBkPickProduct();
      if (_afProd) {
        _afTap(_afProd.el);
        _afAgBookClicked = true;
        _afAgBookAt = Date.now();
        _afFormAutoDone = false;
        console.log("[AF] 抢约：选择「" + _afProd.name.slice(0, 24) + "」（" + (_afProd.kind === "note" ? "钞" : "币") + "）");
        _afAgLater(1300, false);
        return;
      }
      if (_afBkOnForm(_afBk)) {
        if (_afBk === "abc") {
          if (_afFormAutoDone || _afTryAutoFormFill()) {
            return;
          }
          try {
            if (!GM_getValue("autoFill", true) && _0x520b0c(document)) {
              return;
            }
          } catch (_afE95y) {}
          _afAgLater(1500, false);
          return;
        }
        _afBkFormKick(_afBk);
        _afAgLater(1500, false);
        return;
      }
      console.log("[AF] 抢约：稍等刷新…");
      _afAgLater(2500 + Math.floor(Math.random() * 2000), true);
    } catch (_afE95) {}
  }
  function _afAutoGrabInit() {
    try {
      const _afBody = document.querySelector(".af-panel .af-panel-body");
      const _afUnlocked = document.querySelector(".af-panel .af-unlocked");
      if (!document.getElementById("af-switch-group-css")) {
        const _afSt = document.createElement("style");
        _afSt.id = "af-switch-group-css";
        _afSt.textContent = ".af-switch-group{display:flex;flex-direction:column;gap:6px;padding:5px;border:1px solid #e5e7eb;border-radius:10px;background:#f8fafc;}.af-switch-group>.af-ocr-toggle{margin:0;background:#fff;padding:7px 8px;font-size:12px;white-space:nowrap;gap:4px;}.af-switch-group>.af-ocr-toggle>span:first-child{overflow:hidden;text-overflow:ellipsis;}";
        document.head.appendChild(_afSt);
      }
      if (!document.getElementById("af-panel-v2-css")) {
        const _afS2 = document.createElement("style");
        _afS2.id = "af-panel-v2-css";
        _afS2.textContent = ".af-panel{width:272px !important;}.af-panel-header{padding:9px 10px 9px 12px !important;gap:6px;}.af-panel-tools{display:flex;align-items:center;gap:2px;flex:0 0 auto;}.af-panel-tools .af-icon-btn{width:22px;height:22px;font-size:14px;}.af-zoom-btn{min-width:42px;height:22px;border:none;border-radius:6px;background:rgba(255,255,255,.18);color:#fff;font-size:11px;font-weight:700;cursor:pointer;padding:0 4px;line-height:22px;}.af-zoom-btn:hover{background:rgba(255,255,255,.3);}.af-panel-body{max-height:none !important;overflow:visible !important;padding:12px !important;gap:10px !important;}.af-sec-h{display:flex;align-items:baseline;justify-content:space-between;font-size:12px;font-weight:700;color:#166534;margin:0 2px;}.af-sec-h .af-sec-sub{font-weight:400;font-size:11px;color:#94a3b8;}.af-group-list{display:grid !important;grid-template-columns:1fr 1fr;gap:6px;}.af-group-list .af-group-btn{padding:7px 8px !important;font-size:12px !important;min-width:0;}.af-group-list .af-group-btn .af-group-badge{min-width:17px;height:17px !important;font-size:10px !important;}.af-group-list .af-group-name{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.af-group-list .af-empty-hint{grid-column:1 / -1;}.af-flow-box{padding:10px !important;gap:7px !important;}.af-flow-row select{max-width:136px !important;padding:3px 4px !important;}.af-switch-group{padding:6px !important;}.af-panel .af-btn{width:100%;}.af-panel .af-divider{margin:0;}";
        document.head.appendChild(_afS2);
      }
      let _afSwGroup = document.getElementById("af-switch-group");
      const _afOcrWrap = _afUnlocked && _afUnlocked.querySelector("[data-ocr-toggle-wrap]");
      if (!_afSwGroup && _afUnlocked) {
        _afSwGroup = document.createElement("div");
        _afSwGroup.id = "af-switch-group";
        _afSwGroup.className = "af-switch-group";
        _afUnlocked.insertBefore(_afSwGroup, _afOcrWrap || _afUnlocked.firstChild);
        if (_afOcrWrap) {
          _afSwGroup.appendChild(_afOcrWrap);
        }
      }
      if (_afUnlocked && !document.getElementById("af-flow-box")) {
        if (!document.getElementById("af-flow-box-css")) {
          const _afFlowCss = document.createElement("style");
          _afFlowCss.id = "af-flow-box-css";
          _afFlowCss.textContent = ".af-flow-box{display:flex;flex-direction:column;gap:6px;padding:8px;border:1px solid #e5e7eb;border-radius:10px;background:#f8fafc;}.af-flow-row{display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:12px;color:#374151;}.af-flow-row>span{white-space:nowrap;}.af-flow-row>select{flex:1;min-width:0;max-width:118px;padding:3px 5px;border:1px solid #d1d5db;border-radius:6px;background:#fff;font-size:12px;color:#111827;outline:none;cursor:pointer;}.af-flow-row>select:focus{border-color:#16a34a;box-shadow:0 0 0 2px rgba(22,163,74,.15);}";
          document.head.appendChild(_afFlowCss);
        }
        const _afFlowBox = document.createElement("div");
        _afFlowBox.id = "af-flow-box";
        _afFlowBox.className = "af-flow-box";
        _afFlowBox.innerHTML =
          '<label class="af-flow-row"><span>🏦 预约银行</span><select data-bank-select>' +
          '<option value="">自动识别</option><option value="abc">农业银行</option><option value="icbc">工商银行</option><option value="boc">中国银行</option><option value="ccb">建设银行</option><option value="psbc">邮储银行</option>' +
          '</select></label>' +
          '<label class="af-flow-row"><span>🎯 预约类型</span><select data-coin-kind>' +
          '<option value="auto">自动（第一个）</option><option value="coin">纪念币</option><option value="note">纪念钞</option>' +
          '</select></label>' +
          '<label class="af-flow-row"><span>👤 自动分组</span><select data-group-select></select></label>';
        _afUnlocked.insertBefore(_afFlowBox, _afSwGroup || _afUnlocked.firstChild);
        const _afBankSel = _afFlowBox.querySelector("[data-bank-select]");
        const _afKindSel = _afFlowBox.querySelector("[data-coin-kind]");
        try {
          _afBankSel.value = String(GM_getValue("forceBank", "") || "");
          _afKindSel.value = String(GM_getValue("coinKind", "auto") || "auto");
        } catch (_afBkUiE1) {}
        _afBankSel.addEventListener("change", function () {
          try { GM_setValue("forceBank", _afBankSel.value); } catch (_afBkUiE2) {}
          try { _0x570f3f(); } catch (_afBkUiE3) {}
          const nm = _afBkLabel();
          _0xa0816(nm ? ("已切换：" + nm + " 流程") : "已切换：自动识别银行");
          _afFormAutoDone = false;
          _afBkMemoHref = "";
        });
        _afKindSel.addEventListener("change", function () {
          try { GM_setValue("coinKind", _afKindSel.value); } catch (_afBkUiE4) {}
          _0xa0816(_afKindSel.value === "coin" ? "预约类型：纪念币" : _afKindSel.value === "note" ? "预约类型：纪念钞" : "预约类型：自动（第一个）");
        });
        const _afGroupSel = _afFlowBox.querySelector("[data-group-select]");
        if (_afGroupSel) {
          _afGroupSyncUi();
          _afGroupSel.addEventListener("focus", function () { _afGroupSyncUi(); });
          _afGroupSel.addEventListener("mousedown", function () { setTimeout(function () { _afGroupSyncUi(); }, 0); });
          _afGroupSel.addEventListener("change", function () {
            const gi = _afGroupSet(parseInt(_afGroupSel.value, 10) || 0);
            _0x2ce0db = gi;
            _afFormAutoDone = false;
            _afBkMemoHref = "";
            _0xa0816("自动填充将使用：第 " + (gi + 1) + " 组 · " + _afGroupLabel(gi).slice(0, 12));
          });
        }
      }
      const _afToggleParent = _afSwGroup || _afBody;
      if (_afToggleParent && !document.getElementById("af-autofill-wrap")) {
        const _afAfWrap = document.createElement("label");
        _afAfWrap.id = "af-autofill-wrap";
        _afAfWrap.className = "af-ocr-toggle";
        _afAfWrap.innerHTML = '<span>🪄 自动填充表单</span><input type="checkbox" id="af-autofill-cb"><span class="af-switch"></span>';
        if (_afSwGroup && _afOcrWrap && _afOcrWrap.parentNode === _afSwGroup) {
          _afSwGroup.insertBefore(_afAfWrap, _afOcrWrap);
        } else {
          _afToggleParent.appendChild(_afAfWrap);
        }
        const _afAfCb = _afAfWrap.querySelector("input");
        _afAfCb.checked = GM_getValue("autoFill", true) !== false;
        _afAfCb.addEventListener("change", function () {
          try { GM_setValue("autoFill", _afAfCb.checked); } catch (_afE98e) {}
          if (_afAfCb.checked) { try { _afTryAutoFormFill(); } catch (_afE98f) {} }
        });
      }
      if (_afToggleParent && !document.getElementById("af-ag-wrap")) {
        const _afWrap = document.createElement("label");
        _afWrap.id = "af-ag-wrap";
        _afWrap.className = "af-ocr-toggle";
        _afWrap.innerHTML = '<span>⏰ 自动刷新抢约</span><input type="checkbox" id="af-ag-cb"><span class="af-switch"></span>';
        _afToggleParent.appendChild(_afWrap);
        const _afCb = _afWrap.querySelector("input");
        _afCb.checked = !!GM_getValue("autoGrab", false);
        _afCb.addEventListener("change", function () {
          try {
            GM_setValue("autoGrab", _afCb.checked);
          } catch (_afE96) {}
          if (_afCb.checked) {
            _afAgBusy = false;
            _afAgTick();
          }
        });
      }
      if (GM_getValue("autoGrab", false)) {
        setTimeout(_afAgTick, 600);
      }
      _afFormWatchStart();
    } catch (_afE97) {}
  }
  let _afDiagData = null;
  function _afDiagSnap() {
    const _afOut = [];
    const _afWalk = (_afDoc, _afTag) => {
      try {
        const _afAll = _afDoc.querySelectorAll("input, select, textarea");
        for (let _afI = 0; _afI < _afAll.length; _afI++) {
          const _afEl = _afAll[_afI];
          if (_afEl.closest && _afEl.closest(_0x52c673)) {
            continue;
          }
          let _afLab = "";
          try {
            _afLab = _0x8c6730(_afEl, _afDoc);
          } catch (_afE6) {}
          let _afM = "";
          try {
            for (const _afK of _0x23a55b) {
              if (_0x1451b7[_afK](_afLab)) {
                _afM = _afK;
                break;
              }
            }
          } catch (_afE7) {}
          _afOut.push([_afTag, _afI, (_afEl.type || "").slice(0, 6), (_afEl.id || "").slice(0, 18), (_afEl.name || "").slice(0, 18),
            (_afEl.placeholder || "").slice(0, 18), _afEl.disabled ? 1 : 0, _afEl.readOnly ? 1 : 0,
            String(_afEl.value || "").slice(0, 16), String(_afLab || "").slice(0, 70), _afM]);
        }
      } catch (_afE8) {}
      try {
        const _afFr = _afDoc.querySelectorAll("iframe");
        for (let _afJ = 0; _afJ < _afFr.length; _afJ++) {
          if (_afFr[_afJ].contentDocument) {
            _afWalk(_afFr[_afJ].contentDocument, _afTag + "." + _afJ);
          }
        }
      } catch (_afE9) {}
    };
    _afWalk(document, "0");
    return _afOut;
  }
  function _afDiagSave(_afStage) {
    try {
      if (!_afDiagData) {
        _afDiagData = {};
      }
      try {
        _afDiagData.table = !!_0x520b0c(document);
      } catch (_afE10) {}
      _afDiagData[_afStage] = [Date.now(), String(location.href).slice(0, 120), _afDiagSnap()];
      GM_setValue("afDiag", JSON.stringify(_afDiagData));
    } catch (_afE11) {}
  }
  /* ---- 补丁：填完手机号后自动点击「获取（短信）验证码」 ---- */
  let _afSmsLast = 0;
  function _afFindSmsBtn() {
    const _afRe = /(获取|发送|重发|重新获取|重新发送|点击获取).{0,3}(短信|动态)?验证码|获取动态码/;
    const _afBad = /秒|已发送|已获取|倒计时|后重发|重发\s*[（(]|正在发送/;
    const _afAll = document.querySelectorAll("button, a, span, div, input[type=button], input[type=submit], li, p");
    let _afWeak = null;
    for (let _afI = 0; _afI < _afAll.length; _afI++) {
      const _afEl = _afAll[_afI];
      if (_afEl.closest && _afEl.closest(_0x52c673)) {
        continue;
      }
      const _afTxt = (_afEl.textContent || _afEl.value || "").trim();
      if (!_afTxt || _afTxt.length > 14) {
        continue;
      }
      if (!_afVisible(_afEl)) {
        continue;
      }
      if (!_afRe.test(_afTxt)) {
        continue;
      }
      if (_afBad.test(_afTxt)) {
        continue;
      }
      if (_afEl.disabled) {
        continue;
      }
      const _afB2 = _afEl.closest && _afEl.closest("button");
      if (_afB2 && _afB2.disabled) {
        continue;
      }
      if (_afEl.getAttribute && _afEl.getAttribute("aria-disabled") === "true") {
        continue;
      }
      if (_afEl.className && typeof _afEl.className === "string" && /disabled/i.test(_afEl.className)) {
        continue;
      }
      if (_afEl.children && _afEl.children.length === 0) {
        return _afEl;
      }
      if (!_afWeak) {
        _afWeak = _afEl;
      }
    }
    return _afWeak;
  }
  function _afTrySmsClick(_afG) {
    try {
      if (Date.now() - _afSmsLast < 120000) {
        return;
      }
      let _afPh = "";
      try {
        _afPh = String((_0x3f6c3a.groups[_afG] || {}).phone || "").replace(/\D/g, "");
      } catch (_afE21) {}
      if (!_afPh) {
        return;
      }
      let _afHas = false;
      document.querySelectorAll("input").forEach(_afEl => {
        if (!_afHas && String(_afEl.value || "").replace(/\D/g, "").indexOf(_afPh) === 0) {
          _afHas = true;
        }
      });
      if (!_afHas) {
        return;
      }
      const _afBtn = _afFindSmsBtn();
      if (!_afBtn) {
        return;
      }
      _afSmsLast = Date.now();
      _afBtn.click();
      try { _afSmsSentAt = Date.now(); _afSmsFocusEl = null; } catch (_afFe8) {}
      console.log("[AF] 已自动点击「" + ((_afBtn.textContent || _afBtn.value || "").trim().slice(0, 12)) + "」");
    } catch (_afE22) {}
  }
  /* ---- 补丁：验证码识别并填入成功后，自动点「确定预约 / 提交预约」 ---- */
  let _afSubmitLast = 0;
  function _afFormReadyToSubmit() {
    try {
      let _afSawSms = false;
      let _afSmsOk = false;
      let _afSawDate = false;
      let _afDateOk = false;
      const _afIns = Array.prototype.slice.call(document.querySelectorAll("input")).filter(_afVisible);
      for (const _afIn of _afIns) {
        let _afLab = "";
        try {
          _afLab = String(_0x8c6730(_afIn, document) || "") + " " + String(_afIn.placeholder || "") + " " + String(_afIn.getAttribute("aria-label") || "") + " " + String(_afIn.name || "") + " " + String(_afIn.id || "");
        } catch (_afE91a) {}
        _afLab = _afLab.toLowerCase();
        if ((/短信/.test(_afLab) || /手机验证码|phonechar/i.test(_afLab)) && /验证码|码|sms/.test(_afLab)) {
          _afSawSms = true;
          if (String(_afIn.value || "").trim().length >= 4) {
            _afSmsOk = true;
          }
        }
        if (/兑换日期|预约日期|兑换时间|预约时间/.test(_afLab) || _afIn.closest && _afIn.closest(".el-date-editor")) {
          _afSawDate = true;
          if (String(_afIn.value || "").trim() !== "") {
            _afDateOk = true;
          }
        }
      }
      if (_afSawSms && !_afSmsOk) {
        return false;
      }
      if (_afSawDate && !_afDateOk) {
        return false;
      }
    } catch (_afE91) {}
    return true;
  }
  function _afFindSubmitBtn() {
    const _afRe = /^(确定预约|确认预约|立即预约|预约|提交预约|提交|下一步|确认|确定)$/;
    const _afAll = document.querySelectorAll("button, a, span, div, input[type=button], input[type=submit]");
    let _afBest = null;
    let _afBestScore = 0;
    for (let _afI = 0; _afI < _afAll.length; _afI++) {
      const _afEl = _afAll[_afI];
      if (_afEl.closest && _afEl.closest(_0x52c673)) {
        continue;
      }
      const _afTxt = (_afEl.textContent || _afEl.value || "").trim();
      if (!_afTxt || _afTxt.length > 8) {
        continue;
      }
      if (!_afVisible(_afEl)) {
        continue;
      }
      if (!_afRe.test(_afTxt)) {
        continue;
      }
      if (_afEl.disabled) {
        continue;
      }
      const _afB1 = _afEl.closest && _afEl.closest("button");
      if (_afB1 && _afB1.disabled) {
        continue;
      }
      if (_afEl.getAttribute && _afEl.getAttribute("aria-disabled") === "true") {
        continue;
      }
      if (_afEl.className && typeof _afEl.className === "string" && /disabled/i.test(_afEl.className)) {
        continue;
      }
      if (_afEl.children && _afEl.children.length > 0) {
        continue;
      }
      if (/^(预约|立即预约)$/.test(_afTxt) && _afEl.closest && _afEl.closest(".tabs-m, .tabs, .tab, nav, .nav, .menu, .header, .header-nav, [role=tab], .el-menu, .el-tabs, .el-tabs__item")) {
        continue;
      }
      let _afScore = 1;
      const _afHold = _afEl.closest && _afEl.closest("a, button");
      const _afSig = String(_afEl.id || "") + " " + String(_afEl.className || "") + " " + String(_afHold && _afHold.id || "") + " " + String(_afHold && _afHold.className || "");
      if (/submit|nextstep|next-step|confirm|mybutton|btn_next|btn-next/i.test(_afSig)) {
        _afScore += 6;
      }
      if (/^(确认|确定|确认预约|确定预约|提交|提交预约|下一步)$/.test(_afTxt)) {
        _afScore += 4;
      }
      if (_afScore > _afBestScore) {
        _afBestScore = _afScore;
        _afBest = _afEl;
      }
    }
    return _afBest;
  }
  function _afTrySubmit() {
    try {
      if (!_afBkAllowSubmit()) {
        return false;
      }
      if (Date.now() - _afSubmitLast < 5000) {
        return true;
      }
      if (!_afFormReadyToSubmit()) {
        return false;
      }
      const _afBtn = _afFindSubmitBtn();
      if (!_afBtn) {
        return false;
      }
      _afSubmitLast = Date.now();
      _afTap(_afBtn);
      try {
        GM_setValue("autoGrab", false);
      } catch (_afE90) {}
      console.log("[AF] 已自动点击「" + ((_afBtn.textContent || _afBtn.value || "").trim().slice(0, 8)) + "」");
      return true;
    } catch (_afE32) {}
    return false;
  }
  let _afSubmitWatchTimer = null;
  function _afStartSubmitWatch() {
    try {
      if (_afSubmitWatchTimer) {
        return;
      }
      let _afTicks = 0;
      _afSubmitWatchTimer = setInterval(() => {
        _afTicks++;
        try {
          if (_afTicks > 300) {
            clearInterval(_afSubmitWatchTimer);
            _afSubmitWatchTimer = null;
            return;
          }
          const _afBtn = _afFindSubmitBtn();
          if (_afBtn && _afTrySubmit()) {
            clearInterval(_afSubmitWatchTimer);
            _afSubmitWatchTimer = null;
          }
        } catch (_afE33) {}
      }, 600);
    } catch (_afE34) {}
  }
  /* ======================================================================
   * V5.23 多银行预约流程（农行 / 工商 / 中行 / 建设 / 邮储）
   *  - 面板可选「预约银行」：自动识别 / 农业 / 工商 / 中国 / 建设 / 邮储
   *  - 面板可选「预约类型」：自动 / 纪念币 / 纪念钞；首屏按文字识别币、钞，
   *    位置互换也能选中正确的那一个，不按按钮顺序
   *  - 各银行的入口、「同意」弹窗、四级网点、兑换日期、协议勾选、图形验证码、
   *    短信验证码、提交按钮分别适配
   * ==================================================================== */
  const _afBkNames = { abc: "农业银行", icbc: "工商银行", boc: "中国银行", ccb: "建设银行", psbc: "邮储银行" };
  const _afBkPh = {
    icbc: ["请选择省份", "请选择城市", "请选择区县", "请选择网点"]
  };
  let _afBkFlowRunning = false;
  let _afBkFlowAt = 0;
  let _afBkRetry = 0;
  let _afBkMemo = { branch: false, date: false, ocr: false, sms: false, submit: false };
  let _afBkMemoHref = "";

  function _afBkDetect() {
    try {
      const h = String(location.hostname || "").toLowerCase();
      if (/abchina\.com/.test(h)) return "abc";
      if (/icbc\.com\.cn/.test(h)) return "icbc";
      if (/(^|\.)boc\.cn$/.test(h)) return "boc";
      if (/(^|\.)ccb\.com$/.test(h)) return "ccb";
      if (/(^|\.)psbc\.com$/.test(h)) return "psbc";
      if (_afBkIsLocalHost()) {
        const p = String(location.pathname || "").toLowerCase();
        if (/abc-index|abc-list|abc-real|abc-mock|\/abc-/.test(p)) return "abc";
        if (/\/icbc\//.test(p)) return "icbc";
        if (/\/boc\//.test(p)) return "boc";
        if (/\/ccb\//.test(p)) return "ccb";
        if (/\/psbc\//.test(p)) return "psbc";
      }
    } catch (_afBkE1) {}
    return "";
  }
  function _afBkCode() {
    try {
      const f = String(GM_getValue("forceBank", "") || "").toLowerCase();
      if (f && _afBkNames[f]) return f;
    } catch (_afBkE2) {}
    return _afBkDetect();
  }
  function _afBkLabel() {
    const b = _afBkCode();
    return b && _afBkNames[b] ? _afBkNames[b] : "";
  }
  function _afBkLocal() { return _afBkIsLocalHost(); }
  function _afBkTxt(el) { return String((el && (el.textContent || el.value)) || "").replace(/\s+/g, " ").trim(); }
  function _afBkMatch(a, b) {
    const x = String(a || "").replace(/\s+/g, "").trim();
    const y = String(b || "").replace(/\s+/g, "").trim();
    if (!x || !y) return 0;
    if (x === y) return 3;
    if (x.indexOf(y) >= 0) return 2;
    if (y.indexOf(x) >= 0) return 1;
    const nx = _afBkNormTxt(a), ny = _afBkNormTxt(b);
    if (nx && ny) {
      if (nx === ny) return 3;
      if (nx.indexOf(ny) >= 0) return 2;
      if (ny.indexOf(nx) >= 0) return 1;
    }
    return 0;
  }
  function _afBkNormTxt(s) {
    return String(s || "").replace(/\s+/g, "")
      .replace(/中国邮政储蓄银行|中国农业银行|中国工商银行|中国建设银行|中国银行/g, "")
      .replace(/股份有限公司|有限公司/g, "")
      .replace(/分行|支行|营业部|营业厅|营业室|分理处|储蓄所/g, "");
  }
  function _afBkCityMatch(optText, want, provName) {
    const sc0 = _afBkMatch(optText, want);
    if (sc0 > 0) return sc0;
    const o = String(optText || "").replace(/\s+/g, "");
    const w = String(want || "").replace(/\s+/g, "");
    const p = String(provName || "").replace(/\s+/g, "");
    // 直辖市：官方市一级只有“市辖区”，设置里写“北京市/北京市/…”也应能对上
    if (o.indexOf("市辖区") >= 0 && p && w && (w === p || w + "市" === p || p.indexOf(w) === 0)) return 2;
    return 0;
  }
  let _afBkWarned = {};
  function _afBkWarn(msg) {
    try {
      const key = String(msg).slice(0, 60);
      if (_afBkWarned[key]) return;
      _afBkWarned[key] = 1;
      setTimeout(function () { try { delete _afBkWarned[key]; } catch (_afBkWe1) {} }, 8000);
    } catch (_afBkWe2) {}
    try { _0xa0816(msg, "warn"); } catch (_afBkWe3) {}
    try { console.warn("[AF] " + msg); } catch (_afBkWe4) {}
  }
  function _afBkKindOf(txt) {
    const t = String(txt || "").replace(/\s+/g, "");
    if (/纪念钞|贺岁钞|纸钞|（钞）|\(钞\)/.test(t)) return "note";
    if (/纪念币|贺岁币|普通纪念币|（币）|\(币\)/.test(t)) return "coin";
    if (/钞/.test(t) && !/币/.test(t)) return "note";
    if (/币/.test(t) && !/钞/.test(t)) return "coin";
    return "";
  }
  function _afBkProductSel(bank) {
    if (bank === "abc") return ".main-box .basic-button";
    if (bank === "icbc") return ".book-sure-btn";
    if (bank === "boc") return ".btn_apply";
    if (bank === "ccb") return "a.btn_blue";
    if (bank === "psbc") return ".coinOrder";
    return "";
  }
  function _afBkProducts() {
    const bank = _afBkCode();
    const sel = _afBkProductSel(bank);
    if (!sel) return [];
    let els = Array.prototype.slice.call(document.querySelectorAll(sel)).filter(function (el) {
      if (!_afVisible(el)) return false;
      if (el.closest && el.closest(_0x52c673)) return false;
      const t = _afBkTxt(el);
      if (!t || t.length > 10) return false;
      if (bank === "abc") return t === "预约";
      if (bank === "ccb") return t === "我要预约";
      return /预约/.test(t);
    });
    const out = [];
    for (const el of els) {
      let cur = el;
      let card = _afBkTxt(el);
      for (let i = 0; i < 9 && cur && cur !== document.body; i++) {
        const t = _afBkTxt(cur);
        if (t.length > card.length && t.length <= 1600 && /贺岁|纪念[币钞]/.test(t)) {
          card = t;
          break;
        }
        cur = cur.parentElement;
      }
      const kind = _afBkKindOf(card);
      if (!kind) continue;
      out.push({ el: el, kind: kind, name: card.slice(0, 90) });
    }
    return out;
  }
  function _afBkPickProduct() {
    const cands = _afBkProducts();
    if (!cands.length) return null;
    const want = String(GM_getValue("coinKind", "auto") || "auto");
    if (want === "coin" || want === "note") {
      return cands.find(function (c) { return c.kind === want; }) || null;
    }
    return cands[0] || null;
  }
  function _afBkAgree() {
    try {
      const p1 = document.getElementById("psbc-notice-agree");
      if (p1 && _afVisible(p1)) {
        _afTap(p1);
        return "邮储预约提示";
      }
      const els = Array.prototype.slice.call(document.querySelectorAll("button, a, input[type=button], div, span"));
      for (const el of els) {
        if (!_afVisible(el)) continue;
        if (el.closest && el.closest(_0x52c673)) continue;
        const t = _afBkTxt(el);
        if (!t || t.length > 16) continue;
        if (/不同意/.test(t)) continue;
        if (!/同意/.test(t)) continue;
        const inDialog = el.closest && el.closest(".el-dialog__wrapper, .el-message-box__wrapper, .bu-pop, .psbc-notice-mask, .page-noticeDialog, [role=dialog]");
        if (/同意并继续|同意，继续|同意并预约|同意并继续预约/.test(t) || inDialog) {
          _afTap(el);
          return t;
        }
      }
    } catch (_afBkE4) {}
    return "";
  }
  function _afBkOnForm(bank) {
    try {
      if (bank === "psbc") return !!(document.getElementById("name") || document.querySelector(".e-query-list-1"));
      if (bank === "icbc") return !!document.querySelector(".form-wrapper") || !!document.querySelector('input[placeholder="请输入客户姓名"]');
      if (bank === "boc") return !!document.getElementById("txt_name_1956714");
      if (bank === "ccb") return !!document.getElementById("Scr_PD_ECD") && !!document.getElementById("USR_NM");
      if (bank === "abc") return !!_0x520b0c(document) || !!document.querySelector(".el-form");
    } catch (_afBkE5) {}
    return false;
  }
  function _afBkSegs(str) {
    return String(str || "").split(/[\/\\>》、,，|\n]+/).map(function (s) { return s.trim(); }).filter(Boolean);
  }
  function _afBkClearBranchInputs(bank) {
    try {
      if (bank === "icbc") {
        Array.prototype.slice.call(document.querySelectorAll("input.el-input__inner")).forEach(function (x) {
          if (/请选择省份|请选择城市|请选择区县|请选择网点/.test(x.placeholder || "")) { x.value = ""; }
        });
      } else if (bank === "boc") {
        const d = document.getElementById("dept_name");
        if (d) d.value = "";
      } else if (bank === "ccb") {
        const x2 = document.getElementById("xzwd");
        if (x2) x2.value = "";
      }
    } catch (_afBkCbE1) {}
  }
  function _afBkMemoSync() {
    if (_afBkMemoHref !== location.href) {
      _afBkMemoHref = location.href;
      _afBkRetry = 0;
      _afBkMemo = { branch: false, date: false, ocr: false, sms: false, submit: false };
      _afFormAutoDone = false;
    }
  }
  function _afBkSubmitLikelyOk(bank) {
    try {
      const t = String(document.body ? document.body.innerText : "");
      if (/预约成功（模拟）|预约成功：|预约申请已受理|已预约/.test(t)) return true;
    } catch (_afBkE6b) {}
    return false;
  }
  function _afBkCapInput() {
    try {
      const c = _0x470245();
      return c && c.input ? c.input : null;
    } catch (_afBkE6) {}
    return null;
  }
  async function _afBkPickElOption(want) {
    for (let k = 0; k < 8; k++) {
      await _afSleep(200);
      const opts = Array.prototype.slice.call(document.querySelectorAll(".el-select-dropdown__item")).filter(_afVisible);
      let best = null, bestScore = 0;
      for (const o of opts) {
        const sc = _afBkMatch(o.textContent, want);
        if (sc > bestScore) { bestScore = sc; best = o; }
      }
      if (best) { _afTap(best); await _afSleep(120); return true; }
    }
    return false;
  }
  async function _afBkIcbcBranch(segs) {
    const phs = _afBkPh.icbc;
    for (let i = 0; i < segs.length && i < phs.length; i++) {
      const inp = Array.prototype.slice.call(document.querySelectorAll("input.el-input__inner")).find(function (x) {
        return x.placeholder === phs[i] && _afVisible(x);
      });
      if (!inp) continue;
      if (String(inp.value || "").trim()) {
        if (_afBkMatch(inp.value, segs[i]) >= 3) continue;
        inp.value = "";
      }
      const box = inp.closest(".el-select") || inp;
      _afTap(box);
      const ok = await _afBkPickElOption(segs[i]);
      if (!ok) { console.log("[AF] 工商网点选项未找到：" + segs[i]); _afBkWarn("未找到网点：「" + segs[i] + "」，请检查设置里的银行网点"); return false; }
      await _afSleep(220);
    }
    return true;
  }
  async function _afBkIcbcDate(dateStr) {
    const inp = Array.prototype.slice.call(document.querySelectorAll("input.el-input__inner")).find(function (x) {
      return x.placeholder === "请选择兑换时间" && _afVisible(x);
    });
    if (!inp) return false;
    if (String(inp.value || "").trim() === dateStr) return true;
    _afTap(inp.closest(".el-select") || inp);
    for (let k = 0; k < 8; k++) {
      await _afSleep(200);
      const opts = Array.prototype.slice.call(document.querySelectorAll(".el-select-dropdown__item")).filter(_afVisible);
      let best = null;
      for (const o of opts) {
        const t = String(o.textContent || "").replace(/\s+/g, "");
        if (t.indexOf(dateStr) >= 0 || t.indexOf(dateStr.replace(/-/g, "/")) >= 0 || t.indexOf(dateStr.replace(/-/g, "")) >= 0) { best = o; break; }
      }
      if (best) { _afTap(best); await _afSleep(150); return true; }
    }
    return false;
  }
  function _afBkIcbcAgree() {
    const lab = document.querySelector(".el-checkbox");
    const cb = lab && lab.querySelector(".el-checkbox__original");
    if (lab && cb && !cb.checked) _afTap(lab);
  }
  async function _afBkBocPick(selId, want, provName) {
    const sel = document.getElementById(selId);
    if (!sel) return false;
    const title = sel.querySelector(".title");
    if (title) _afTap(title);
    await _afSleep(180);
    const links = Array.prototype.slice.call(sel.querySelectorAll("ul.list li a")).filter(_afVisible);
    let best = null, bestScore = 0;
    for (const a of links) {
      const sc = selId === "sel_city"
        ? _afBkCityMatch(a.textContent || a.getAttribute("title") || "", want, provName)
        : _afBkMatch(a.textContent || a.getAttribute("title") || "", want);
      if (sc > bestScore) { bestScore = sc; best = a; }
    }
    if (best) { _afTap(best); await _afSleep(220); return true; }
    _afBkWarn("未找到：「" + want + "」，请检查设置里的银行网点");
    return false;
  }
  async function _afBkBocBranch(segs) {
    const popup = document.getElementById("choose_branch");
    const openBtn = document.getElementById("btn_change__1383915");
    if (!popup || !openBtn) return false;
    if (!_afVisible(popup)) {
      _afTap(openBtn);
      await _afSleep(420);
    }
    if (segs[0] && !(await _afBkBocPick("sel_province", segs[0]))) { return false; }
    if (segs[0]) { await _afSleep(160); }
    if (segs[1] && !(await _afBkBocPick("sel_city", segs[1], segs[0]))) { return false; }
    if (segs[1]) { await _afSleep(160); }
    if (segs[2] && !(await _afBkBocPick("sel_county_0826", segs[2]))) { return false; }
    if (segs[2]) { await _afSleep(280); }
    const rows = Array.prototype.slice.call(document.querySelectorAll("#branch_List tr")).filter(function (tr) {
      return tr.querySelector("a[bankid]") && _afVisible(tr);
    });
    let best = null, bestScore = 0;
    for (const tr of rows) {
      const sc = _afBkMatch(tr.textContent, segs[3] || "");
      if (sc > bestScore) { bestScore = sc; best = tr; }
    }
    if (best) {
      const a = best.querySelector("a[bankid]");
      if (a) { _afTap(a); await _afSleep(320); return true; }
    }
    _afBkWarn("未找到预约网点：「" + (segs[3] || "") + "」，请检查设置里的银行网点");
    return false;
  }
  function _afBkBocAgree() {
    try {
      const chk = document.getElementById("has_checked");
      const p = document.getElementById("protocal_checkbox");
      if (p && chk && chk.classList.contains("hide")) _afTap(p);
    } catch (_afBkE7) {}
  }
  async function _afBkBocDate(dateStr) {
    const m = String(dateStr || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return false;
    const inp = document.getElementById("date-picker");
    if (!inp) return false;
    if (String(inp.value || "").trim() === dateStr) return true;
    try { inp.focus(); } catch (_afBkE8) {}
    _afTap(inp);
    await _afSleep(320);
    let box = document.querySelector(".JsDatePickBox");
    if (!box || !_afVisible(box)) return false;
    const wantDay = String(parseInt(m[3], 10));
    for (let k = 0; k < 3; k++) {
      const cells = Array.prototype.slice.call(box.querySelectorAll("a")).filter(function (a) {
        return _afVisible(a) && !/dayDisabled|skipDay/.test(a.className) && /^\d{1,2}$/.test(String(a.textContent || "").trim());
      });
      const hit = cells.find(function (a) { return String(a.textContent || "").trim() === wantDay; });
      if (hit) {
        _afTap(hit);
        await _afSleep(220);
        return String(inp.value || "").trim() !== "";
      }
      break;
    }
    return false;
  }
  function _afBkCcbSetSelect(id, want, provName) {
    const s = document.getElementById(id);
    if (!s || s.tagName !== "SELECT" || s.options.length <= 1) return false;
    let best = -1, bestScore = 0;
    for (let i = 1; i < s.options.length; i++) {
      const sc = id === "City_Cd"
        ? _afBkCityMatch(s.options[i].textContent, want, provName)
        : _afBkMatch(s.options[i].textContent, want);
      if (sc > bestScore) { bestScore = sc; best = i; }
    }
    if (best < 0) {
      _afBkWarn("未找到：「" + want + "」，请检查设置里的银行网点");
      return false;
    }
    s.selectedIndex = best;
    s.dispatchEvent(new Event("change", { bubbles: true }));
    return true;
  }
  async function _afBkCcbBranch(segs) {
    if (segs[0]) { if (!_afBkCcbSetSelect("Prov_Cd", segs[0])) return false; await _afSleep(240); }
    if (segs[1]) { if (!_afBkCcbSetSelect("City_Cd", segs[1], segs[0])) return false; await _afSleep(240); }
    if (segs[2]) { if (!_afBkCcbSetSelect("CntyAndDstc_Cd", segs[2])) return false; await _afSleep(340); }
    const inp = document.getElementById("xzwd");
    if (inp) {
      inp.value = "";
      try { inp.focus(); } catch (_afBkE9) {}
      inp.dispatchEvent(new Event("focus", { bubbles: true }));
    }
    await _afSleep(260);
    const pickRow = function (want) {
      const rows = Array.prototype.slice.call(document.querySelectorAll("#ccb-quickquery li")).filter(_afVisible);
      let best = null, bestScore = 0;
      for (const r of rows) {
        const sc = _afBkMatch(r.textContent, want);
        if (sc > bestScore) { bestScore = sc; best = r; }
      }
      if (best) { _afTap(best); return true; }
      return false;
    };
    let ok = pickRow(segs[3] || "");
    if (!ok && inp && segs[3]) {
      inp.value = segs[3];
      inp.dispatchEvent(new Event("input", { bubbles: true }));
      await _afSleep(260);
      ok = pickRow(segs[3]);
    }
    await _afSleep(220);
    if (!ok) { _afBkWarn("未找到预约网点：「" + (segs[3] || "") + "」，请检查设置里的银行网点"); }
    return ok && !!inp && String(inp.value || "").trim() !== "";
  }
  function _afBkCcbAgree() {
    const cb = document.getElementById("NOTICECHECK");
    if (cb && !cb.checked) _afTap(cb);
  }
  async function _afBkCcbDate(dateStr) {
    const m = String(dateStr || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return false;
    const inp = document.getElementById("BOOKING_DATE");
    if (!inp) return false;
    const packed = m[1] + m[2] + m[3];
    const cur = String(inp.value || "").trim().replace(/[^\d]/g, "");
    if (cur === packed) return true;
    _afTap(inp);
    await _afSleep(420);
    const fr = document.getElementById("CalFrame");
    if (!fr) return false;
    let win = null, doc = null;
    try { win = fr.contentWindow; doc = win && win.document; } catch (_afBkE10) {}
    if (!doc) return false;
    let idx = -1;
    try {
      const days = win.WebCalendar && win.WebCalendar.day;
      if (days) {
        for (let i = 0; i < days.length; i++) {
          const p = String(days[i]).split("/");
          if (parseInt(p[0], 10) === parseInt(m[3], 10) && parseInt(p[1], 10) === parseInt(m[2], 10) && parseInt(p[2], 10) === parseInt(m[1], 10)) { idx = i; break; }
        }
      }
    } catch (_afBkE11) {}
    let td = idx >= 0 ? doc.getElementById("ebankDay" + idx) : null;
    if (!td) {
      td = Array.prototype.slice.call(doc.querySelectorAll('td[id^="ebankDay"]')).find(function (x) {
        return String(x.textContent || "").trim() === String(parseInt(m[3], 10));
      }) || null;
    }
    if (!td) return false;
    try { td.click(); } catch (_afBkE12) { try { td.onclick && td.onclick(); } catch (_afBkE13) {} }
    await _afSleep(320);
    const val = String(inp.value || "").trim().replace(/[^\d]/g, "");
    return val !== "" && (val === packed || val.indexOf(packed) >= 0);
  }
  async function _afBkPsbcPick(listSel, want) {
    for (let k = 0; k < 8; k++) {
      const items = Array.prototype.slice.call(document.querySelectorAll(listSel + " .e-select-list-item")).filter(_afVisible);
      let best = null, bestScore = 0;
      for (const it of items) {
        const nm = it.getAttribute("name") || _afBkTxt(it);
        const sc = _afBkMatch(nm, want);
        if (sc > bestScore) { bestScore = sc; best = it; }
      }
      if (best) { _afTap(best); return true; }
      await _afSleep(200);
    }
    return false;
  }
  async function _afBkPsbcBranch(segs) {
    const prov = document.querySelector(".e-select-province");
    if (!prov) return false;
    const areaItems = function () {
      return Array.prototype.slice.call(document.querySelectorAll(".area-select-list .e-select-list-item")).filter(_afVisible);
    };
    const branchItems = function () {
      return Array.prototype.slice.call(document.querySelectorAll(".branch-select-list .e-select-list-item")).filter(_afVisible);
    };
    const openArea = async function () {
      if (areaItems().length) return;
      _afTap(prov);
      await _afSleep(150);
      if (!areaItems().length) {
        const area = document.getElementById("areaSelect");
        if (area) _afTap(area);
        await _afSleep(200);
      }
      if (!areaItems().length) await _afSleep(200);
    };
    const openBranch = async function () {
      if (branchItems().length) return;
      const bs = document.querySelector(".e-select-branch");
      if (bs) _afTap(bs);
      await _afSleep(200);
      if (!branchItems().length) {
        const box = document.getElementById("branchSelect");
        if (box) _afTap(box);
        await _afSleep(250);
      }
    };
    const lvName = ["省", "市", "区县"];
    for (let i = 0; i < 3; i++) {
      if (!segs[i]) continue;
      await openArea();
      const ok = await _afBkPsbcPick(".area-select-list", segs[i]);
      if (!ok) {
        _afBkWarn("未找到" + lvName[i] + "：「" + segs[i] + "」，请检查设置里的银行网点");
        return false;
      }
      await _afSleep(260);
    }
    if (segs[3]) {
      await openBranch();
      const ok = await _afBkPsbcPick(".branch-select-list", segs[3]);
      if (!ok) {
        _afBkWarn("未找到预约网点：「" + segs[3] + "」，请检查设置里的银行网点");
        return false;
      }
      await _afSleep(200);
    }
    const cur = document.querySelector(".e-select-branch");
    return !!cur && String(cur.getAttribute("code") || "") !== "";
  }
  async function _afBkPsbcDate(dateStr) {
    const m = String(dateStr || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return false;
    const code = m[1] + m[2] + m[3];
    const sel = document.getElementById("edateSelect");
    const cur = document.querySelector(".e-select-edate");
    if (!sel) return false;
    if (cur && String(cur.getAttribute("code") || "") === code) return true;
    _afTap(sel);
    await _afSleep(250);
    for (let k = 0; k < 8; k++) {
      const items = Array.prototype.slice.call(document.querySelectorAll(".edate-select-list .e-select-list-item")).filter(_afVisible);
      const hit = items.find(function (it) {
        const c = String(it.getAttribute("code") || "");
        const t = _afBkTxt(it);
        return c === code || (t.indexOf(m[1] + " 年 " + m[2] + " 月 " + m[3] + " 日") >= 0) || (t.indexOf(" " + m[3] + " 日") >= 0 && t.indexOf(m[2] + " 月") >= 0);
      });
      if (hit) { _afTap(hit); await _afSleep(160); return true; }
      if (k === 7) {
        console.log("[AF] 邮储日期列表打开失败：可见 " + items.length + " 项，目标 " + code);
      }
      await _afSleep(200);
    }
    return false;
  }
  function _afBkSmsInput(bank) {
    if (bank === "psbc") return document.getElementById("mobileVerifyCode");
    if (bank === "boc") return document.getElementById("txt_phonechar");
    if (bank === "ccb") return document.getElementById("MOBILE_CODE");
    if (bank === "abc") {
      const inputs = Array.prototype.slice.call(document.querySelectorAll("input.el-input__inner")).filter(_afVisible);
      const cap = _afBkCapInput();
      if (cap) {
        const i = inputs.indexOf(cap);
        if (i >= 0 && inputs[i + 1]) return inputs[i + 1];
      }
      const btn = Array.prototype.slice.call(document.querySelectorAll("button")).find(function (b) {
        return _afVisible(b) && /短信验证码|已获取/.test(_afBkTxt(b));
      });
      if (btn) {
        const row = btn.closest("td, tr, li, .el-form-item, div");
        const inp = row && row.querySelector("input.el-input__inner");
        if (inp) return inp;
      }
    }
    return null;
  }
  function _afBkFocusInput(el) {
    try {
      if (!el || !_afVisible(el) || el.disabled || el.readOnly) {
        return false;
      }
      try { el.scrollIntoView({ block: "center", inline: "nearest" }); } catch (_afFe1) {}
      el.focus();
      try {
        const _l = String(el.value || "").length;
        if (el.setSelectionRange) el.setSelectionRange(_l, _l);
      } catch (_afFe2) {}
      return true;
    } catch (_afFe3) {}
    return false;
  }
  function _afBkFocusSms(bank) {
    try {
      let el = _afBkSmsInput(bank);
      if (bank === "icbc" && !el) {
        const bx = document.querySelector(".page-msgcode-box");
        el = bx && bx.querySelector("input");
      }
      if (el && _afBkFocusInput(el)) {
        console.log("[AF] 光标已定位到验证码输入框");
        return true;
      }
    } catch (_afFe4) {}
    return false;
  }
  let _afSmsSentAt = 0;
  let _afSmsFocusEl = null;
  let _afSmsChaseUntil = 0;
  let _afSmsRoEl = null;
  let _afSmsRoVal = null;
  let _afWatchBadgeEl = null;
  function _afWatchBadge(txt) {
    try {
      if (!document.body || !_afBkIsLocalHost()) return;
      if (!_afWatchBadgeEl || !document.body.contains(_afWatchBadgeEl)) {
        _afWatchBadgeEl = document.createElement("div");
        _afWatchBadgeEl.id = "af-watch-badge";
        _afWatchBadgeEl.style.cssText = "position:fixed;left:8px;bottom:8px;z-index:2147483646;background:rgba(17,24,39,.9);color:#a7f3d0;font:11px/1.5 Consolas,monospace;padding:4px 7px;border-radius:6px;max-width:78vw;white-space:pre-wrap;word-break:break-all;pointer-events:none;";
        document.body.appendChild(_afWatchBadgeEl);
      }
      _afWatchBadgeEl.textContent = txt;
    } catch (_afFe0) {}
  }
  function _afSmsFocusWatch() {
    try {
      const b = _afBkCode();
      if (!b) return;
      let el = _afBkSmsInput(b);
      if (b === "icbc" && !el) {
        const bx = document.querySelector(".page-msgcode-box");
        el = bx && bx.querySelector("input");
      }
      let _st = "v5.34 b=" + b + " el=" + (el ? "Y" : "N");
      if (el) {
        _st += " ro=" + (el.readOnly ? 1 : 0) + " dis=" + (el.disabled ? 1 : 0) + " vis=" + (_afVisible(el) ? 1 : 0) + " val=" + String(el.value || "").length;
      }
      const _ae = document.activeElement;
      _st += " sent=" + (_afSmsSentAt ? 1 : 0) + " memo=" + ((_afBkMemo && _afBkMemo.sms) ? 1 : 0) + " act=" + ((el && _ae === el) ? "SMS" : ((_ae && (_ae.id || _ae.tagName)) || "-")) + " wf=" + (document.hasFocus() ? 1 : 0);
      try { _afWatchBadge(_st); } catch (_afFe0b) {}
      if (!el) return;
      try {
        if (el !== _afSmsRoEl) {
          _afSmsRoEl = el;
          _afSmsRoVal = !!el.readOnly;
        } else {
          if (_afSmsRoVal === true && el.readOnly === false) {
            _afSmsSentAt = Date.now();
            _afSmsFocusEl = null;
          }
          _afSmsRoVal = !!el.readOnly;
        }
      } catch (_afFe5a) {}
      if (!_afSmsSentAt && !(_afBkMemo && _afBkMemo.sms)) return;
      if (_afSmsSentAt && Date.now() - _afSmsSentAt > 300000) return;
      if (!_afVisible(el) || el.disabled || el.readOnly) return;
      if (String(el.value || "").trim()) return;
      if (el === _afSmsFocusEl) {
        if (document.activeElement !== el && Date.now() < _afSmsChaseUntil) {
          _afBkFocusInput(el);
        }
        return;
      }
      if (_afBkFocusInput(el)) {
        _afSmsFocusEl = el;
        _afSmsChaseUntil = Date.now() + 300000;
        console.log("[AF] 光标已定位到验证码输入框");
        try { _0xa0816("🎯 光标已定位到短信验证码输入框"); } catch (_afFe5b) {}
      }
    } catch (_afFe5) {}
  }
  try {
    setInterval(_afSmsFocusWatch, 600);
    document.addEventListener("click", function (_afEv) {
      try {
        const t = _afEv && _afEv.target;
        if (!t || !t.closest) return;
        const el = t.closest("a,button,span,div,li,label");
        const txt = String((el && el.textContent) || "").trim().slice(0, 24);
        if (/发送短信验证码|获取短信验证码|获取验证码|发送验证码|获取动态码|重新获取/.test(txt)) {
          _afSmsSentAt = Date.now();
          _afSmsFocusEl = null;
        }
      } catch (_afFe6) {}
    }, true);
    document.addEventListener("mousedown", function (_afEv2) {
      try {
        if (_afEv2 && _afEv2.isTrusted) {
          _afSmsChaseUntil = 0;
        }
      } catch (_afFe9) {}
    }, true);
    window.addEventListener("focus", function () { try { _afSmsFocusWatch(); } catch (_afFe7b) {} });
    document.addEventListener("visibilitychange", function () { try { _afSmsFocusWatch(); } catch (_afFe7c) {} });
  } catch (_afFe7) {}
  async function _afBkSmsCode(bank) {
    const inp = _afBkSmsInput(bank);
    if (!inp) return false;
    // V5.25：不再自动填写短信验证码，只检查用户是否已经手动填好
    return String(inp.value || "").trim().length >= 4;
  }
  async function _afBkIcbcSubmit() {
    _afBkIcbcAgree();
    await _afSleep(120);
    const btn = Array.prototype.slice.call(document.querySelectorAll(".mybutton, button, div")).find(function (el) {
      if (!_afVisible(el) || (el.closest && el.closest(_0x52c673))) return false;
      const t = _afBkTxt(el);
      return t === "确认预约" && (!el.children || el.children.length === 0 || /mybutton/.test(String(el.className)));
    });
    if (!btn) return false;
    const box = document.querySelector(".page-msgcode-box");
    if (!box || !_afVisible(box)) {
      _afTap(btn);
      console.log("[AF] 工商：点「确认预约」");
      await _afSleep(600);
    }
    const box2 = document.querySelector(".page-msgcode-box");
    if (!box2 || !_afVisible(box2)) return false;
    const inp = box2.querySelector("input");
    const ok = box2.querySelector(".msg-ok");
    if (!inp || !ok) return false;
    if (!box2.__afFocus && _afBkFocusInput(inp)) {
      box2.__afFocus = true;
      console.log("[AF] 光标已定位到验证码输入框");
    }
    if (/^\d{6}$/.test(String(inp.value || "").trim())) {
      _afTap(ok);
      console.log("[AF] 工商：短信验证码已提交");
      try { GM_setValue("autoGrab", false); } catch (_afBkE16) {}
      return true;
    }
    if (!box2.__afSmsWait) {
      box2.__afSmsWait = setInterval(function () {
        try {
          if (!document.body.contains(box2) || !_afVisible(box2)) {
            clearInterval(box2.__afSmsWait);
            box2.__afSmsWait = null;
            return;
          }
          if (/^\d{6}$/.test(String(inp.value || "").trim())) {
            _afTap(ok);
            clearInterval(box2.__afSmsWait);
            box2.__afSmsWait = null;
            console.log("[AF] 工商：短信验证码已提交");
            try { GM_setValue("autoGrab", false); } catch (_afBkE16b) {}
          }
        } catch (_afBkE16c) {}
      }, 500);
    }
    return false;
  }
  async function _afBkFormRun(bank) {
    const G = _afGroupIdx();
    const group = (_0x3f6c3a && _0x3f6c3a.groups && _0x3f6c3a.groups[G]) || {};
    const segs = _afBkSegs(_afFieldVal("branch", group));
    const dateStr = String(_afFieldVal("date", group) || "").trim();
    if (GM_getValue("autoFill", true) !== false && !_afFormAutoDone) {
      let n = 0;
      try { n = _0x3b68e7(G); } catch (_afBkE17) {}
      if (n > 0) {
        _afFormAutoDone = true;
        try { _0x175918(G, false); } catch (_afBkE18) {}
        console.log("[AF] " + bank + " 表单自动填充 " + n + " 项");
      }
    }
    await _afSleep(160);
    if (segs.length && !_afBkMemo.branch) {
      let ok = false;
      try {
        if (bank === "icbc") ok = await _afBkIcbcBranch(segs);
        else if (bank === "boc") ok = await _afBkBocBranch(segs);
        else if (bank === "ccb") ok = await _afBkCcbBranch(segs);
        else if (bank === "psbc") ok = await _afBkPsbcBranch(segs);
      } catch (_afBkE19) {}
      _afBkMemo.branch = !!ok;
      if (ok) console.log("[AF] 网点已选择：" + segs.join(" / ").slice(0, 60));
      else { _afBkClearBranchInputs(bank); }
    }
    await _afSleep(140);
    if (dateStr && !_afBkMemo.date) {
      let ok = false;
      try {
        if (bank === "icbc") ok = await _afBkIcbcDate(dateStr);
        else if (bank === "boc") ok = await _afBkBocDate(dateStr);
        else if (bank === "ccb") ok = await _afBkCcbDate(dateStr);
        else if (bank === "psbc") ok = await _afBkPsbcDate(dateStr);
      } catch (_afBkE20) {}
      _afBkMemo.date = !!ok;
      if (ok) console.log("[AF] 兑换日期已选择：" + dateStr);
    }
    if (bank === "icbc") _afBkIcbcAgree();
    else if (bank === "boc") _afBkBocAgree();
    else if (bank === "ccb") _afBkCcbAgree();
    const capInp = _afBkCapInput();
    if (capInp) {
      if (!_afBkMemo.ocr && GM_getValue("ocrAutoEnabled", true)) {
        _afBkMemo.ocr = true;
        try { _0x2ef943(_0x3d657b.captcha.maxRetry, false); } catch (_afBkE21) {}
      }
      for (let i = 0; i < 50; i++) {
        const cur = _afBkCapInput();
        if (cur && String(cur.value || "").trim().length >= 3) break;
        await _afSleep(250);
      }
      const _afCapNow = _afBkCapInput();
      if (_afCapNow && String(_afCapNow.value || "").trim().length < 3 && !_afBkMemo.focusCap && _afBkFocusInput(_afCapNow)) {
        _afBkMemo.focusCap = true;
        console.log("[AF] 图形验证码未填，光标已定位到验证码输入框");
      }
    }
    if (segs.length && !_afBkMemo.branch) {
      // 网点没有选上：提示已经给出，不再继续提交（避免发出错误数据）
      return;
    }
    if (bank === "icbc") {
      await _afBkIcbcSubmit();
      return;
    }
    if (!_afBkMemo.sms) {
      _afBkMemo.sms = true;
      try { _afTrySmsClick(G); } catch (_afBkE22) {}
    }
    await _afBkSmsCode(bank);
    if (!_afBkMemo.focusSms && _afBkFocusSms(bank)) {
      _afBkMemo.focusSms = true;
    }
    _afBkMemo.submit = true;
    await _afSleep(350);
    let _afClicked = false;
    try { _afClicked = _afTrySubmit(); } catch (_afBkE23) {}
    if (!_afClicked) return;
    await _afSleep(1300);
    if (_afBkSubmitLikelyOk(bank)) {
      _afBkRetry = 0;
      return;
    }
    if (_afBkOnForm(bank) && _afBkRetry < 3) {
      _afBkRetry++;
      console.log("[AF] 提交后没有生效，重试第 " + _afBkRetry + " 次");
      try { GM_setValue("autoGrab", true); } catch (_afBkE23b) {}
      try {
        _afAgBusy = false;
        setTimeout(function () {
          try { _afAgTick(); } catch (_afBkE23e) {}
        }, 800);
      } catch (_afBkE23d) {}
      _afBkMemo.ocr = false;
      _afBkMemo.sms = false;
      _afBkMemo.submit = false;
      try {
        const _cc = _0x470245();
        if (_cc && _cc.img) _afTap(_cc.img);
        if (_cc && _cc.input) _cc.input.value = "";
      } catch (_afBkE23c) {}
    }
  }
  function _afBkFormKick(bank) {
    try {
      _afBkMemoSync();
      if (_afBkFlowRunning) return;
      if (Date.now() - _afBkFlowAt < 1200) return;
      _afBkFlowAt = Date.now();
      _afBkFlowRunning = true;
      _afBkFormRun(bank).catch(function () {}).then(function () { _afBkFlowRunning = false; });
    } catch (_afBkE24) { _afBkFlowRunning = false; }
  }
  function _afBkAllowSubmit() {
    const b = _afBkCode();
    if (!b || b === "abc") return true;
    return !!(_afBkMemo && _afBkMemo.submit);
  }
  function _0x577214() {
    window.addEventListener("message", _0x4c4d50 => {
      const _0x8b837a = _0x4c4d50.data;
      if (!_0x8b837a || !_0x8b837a.afFill) {
        return;
      }
      if (typeof _0x8b837a.afFill.groupIndex !== "number") {
        return;
      }
      _0x2ce0db = _0x8b837a.afFill.groupIndex;
      _0x3b68e7(_0x8b837a.afFill.groupIndex, !!_0x8b837a.afFill.onlyEmpty);
    });
  }
  function _0x268ea6() {
    const _0x3c92a2 = document.body || document.documentElement;
    if (!_0x3c92a2 || typeof MutationObserver === "undefined") {
      return;
    }
    const _0x5208e2 = new MutationObserver(_0xcd15d5 => {
      if (_0x2ce0db === null) {
        return;
      }
      for (const _0x2b825f of _0xcd15d5) {
        if (_0x2b825f.target && _0x2b825f.target.closest && _0x2b825f.target.closest(_0x52c673)) {
          return;
        }
      }
      clearTimeout(_0x5004fe);
      _0x5004fe = setTimeout(() => _0x3b68e7(_0x2ce0db, true), 300);
    });
    _0x5208e2.observe(_0x3c92a2, {
      childList: true,
      subtree: true
    });
  }
  const _0x395356 = /验证码|安全码|校验码|图形码|附加码|captcha|verify.?code|vcode|check.?code|img.?code|kaptcha|security.?code|yanzhengma|yzm/i;
  const _0x48e45a = /身份证|证件|手机|电话|姓名|网点|数量|枚|账号|密码|password|idcard|cert|phone|mobile|name|branch|amount/i;
  const _0x43ed8f = /captcha|verify.?code|vcode|check.?code|img.?code|kaptcha|security.?code|yanzhengma|yzm|validate.?code/i;
  let _0x1f2bcb = false;
  let _0x34c2cc = GM_getValue("ocrAutoEnabled", true);
  let _0x55dfe6 = null;
  let _0x25777e = false;
  let _0x5a1202 = false;
  let _0x3775e2 = "";
  let _0x51a767 = false;
  let _0x5eafad = null;
  let _0x416585 = 0;
  const _0x2c45d6 = [];
  function _0x57e802(_0x507faf) {
    const _0x350d58 = Array.from((_0x507faf || document).querySelectorAll("input"));
    const _0x5ddb5b = [];
    for (const _0x17365e of _0x350d58) {
      if (_0x17365e.closest && _0x17365e.closest(_0x52c673)) {
        continue;
      }
      if (_0x17365e.disabled || _0x17365e.readOnly) {
        continue;
      }
      const _0x5bb050 = (_0x17365e.type || "").toLowerCase();
      if (!["text", "tel", "number", "password", "hidden"].includes(_0x5bb050)) {
        continue;
      }
      const _0x5e1979 = _0x8c6730(_0x17365e, _0x507faf);
      if (!_0x395356.test(_0x5e1979)) {
        continue;
      }
      if (_0x48e45a.test(_0x5e1979)) {
        continue;
      }
      if (/短信|sms|短信验证/.test(_0x5e1979)) {
        continue;
      }
      _0x5ddb5b.push(_0x17365e);
    }
    return _0x5ddb5b;
  }
  function _0x35e567(_0x4cc035) {
    if (!_0x4cc035 || !_0x4cc035.src) {
      return false;
    }
    if (_0x4cc035.closest && _0x4cc035.closest(_0x52c673)) {
      return false;
    }
    const _0x581e04 = _0x4cc035.naturalWidth || _0x4cc035.width || 0;
    const _0x5c3c38 = _0x4cc035.naturalHeight || _0x4cc035.height || 0;
    if (_0x581e04 === 0 || _0x5c3c38 === 0) {
      return false;
    }
    if (_0x581e04 < 40 || _0x581e04 > 320) {
      return false;
    }
    if (_0x5c3c38 < 15 || _0x5c3c38 > 120) {
      return false;
    }
    const _0x4a780a = _0x581e04 / _0x5c3c38;
    if (_0x4a780a < 1.2 || _0x4a780a > 8) {
      return false;
    }
    return true;
  }
  function _0x58b7e6(_0x533456) {
    if (!_0x35e567(_0x533456)) {
      return false;
    }
    if (_0x533456.closest && _0x533456.closest(".imgWrap, .code-img, .captcha-img, .verify-code-img")) {
      return true;
    }
    const _0x5516b0 = [_0x533456.src, _0x533456.id, _0x533456.className, _0x533456.alt, _0x533456.getAttribute && (_0x533456.getAttribute("data-src") || "")].join(" ").toLowerCase();
    return _0x43ed8f.test(_0x5516b0);
  }
  function _0x4931d2(_0x1b37c3, _0x411ed6) {
    _0x411ed6 = _0x411ed6 || document;
    let _0x188ba7 = _0x1b37c3.parentElement;
    for (let _0x398f7f = 0; _0x398f7f < 4 && _0x188ba7; _0x398f7f++) {
      const _0x3c1da9 = Array.from(_0x188ba7.querySelectorAll("img"));
      const _0x374498 = _0x3c1da9.find(_0x299c38 => _0x299c38.closest && _0x299c38.closest(".imgWrap") && _0x35e567(_0x299c38));
      if (_0x374498) {
        return _0x374498;
      }
      const _0x1adfad = _0x3c1da9.find(_0xca7896 => _0x35e567(_0xca7896));
      if (_0x1adfad) {
        return _0x1adfad;
      }
      _0x188ba7 = _0x188ba7.parentElement;
    }
    try {
      const _afTr = _0x1b37c3.closest("tr");
      if (_afTr) {
        const _afIm = Array.from(_afTr.querySelectorAll("img")).find(_afX => _0x35e567(_afX));
        if (_afIm) {
          return _afIm;
        }
      }
    } catch (_afE40) {}
    const _0xc2e5c7 = Array.from(_0x411ed6.querySelectorAll("img"));
    return _0xc2e5c7.find(_0x29d068 => _0x58b7e6(_0x29d068)) || null;
  }
  function _0x470245(_0x5239ca) {
    _0x5239ca = _0x5239ca || document;
    if (/ccb\.com/i.test(location.hostname)) {
      const _0x279dfa = [_0x5239ca.querySelector("#CONFIRM_PWD2"), _0x5239ca.querySelector("#CONFIRM_PWD1")].filter(Boolean);
      for (const _0x2e45c5 of _0x279dfa) {
        if (_0x2e45c5.offsetParent === null) {
          continue;
        }
        const _0x43a4c2 = Array.from(_0x5239ca.querySelectorAll("img")).find(_0x2a6c30 => /NCCB_Encoder|Encoder\?CODE/i.test(_0x2a6c30.src) && _0x2a6c30.naturalWidth > 20);
        if (!_0x43a4c2) {
          try {
            _0x2e45c5.focus();
            _0x2e45c5.click();
          } catch (_0x467f0b) {}
          continue;
        }
        return {
          input: _0x2e45c5,
          img: _0x43a4c2,
          doc: _0x5239ca
        };
      }
    }
    const _0x418d44 = _0x5239ca.querySelectorAll(".imgWrap, .code-img, .captcha-wrap, .verify-code-wrap, .vcode-wrap");
    for (const _0x7f6fc7 of Array.from(_0x418d44)) {
      if (_0x7f6fc7.closest && _0x7f6fc7.closest(_0x52c673)) {
        continue;
      }
      const _0x3b340c = _0x7f6fc7.querySelector("input");
      const _0x4c16bc = _0x7f6fc7.querySelector("img");
      if (!_0x3b340c || !_0x4c16bc) {
        continue;
      }
      if (_0x3b340c.disabled || _0x3b340c.readOnly) {
        continue;
      }
      if (!_0x35e567(_0x4c16bc)) {
        continue;
      }
      if (_0x3b340c.offsetParent === null) {
        continue;
      }
      const _0x28c9f6 = (_0x5239ca.defaultView || window).getComputedStyle(_0x3b340c);
      if (_0x28c9f6.visibility === "hidden" || _0x28c9f6.display === "none") {
        continue;
      }
      return {
        input: _0x3b340c,
        img: _0x4c16bc,
        doc: _0x5239ca
      };
    }
    const _0x2404ac = _0x57e802(_0x5239ca);
    for (const _0xad4adc of _0x2404ac) {
      const _0x2db389 = _0x4931d2(_0xad4adc, _0x5239ca);
      if (_0x2db389) {
        return {
          input: _0xad4adc,
          img: _0x2db389,
          doc: _0x5239ca
        };
      }
    }
    for (const _0x456d5f of Array.from(_0x5239ca.querySelectorAll("iframe"))) {
      try {
        if (_0x456d5f.contentDocument) {
          const _0x11ac91 = _0x470245(_0x456d5f.contentDocument);
          if (_0x11ac91) {
            return _0x11ac91;
          }
        }
      } catch (_0xcda722) {}
    }
    return null;
  }
  function _0x43777c(_0x5d7296) {
    return new Promise((_0x26e089, _0x3480f3) => {
      const _0x5cf32d = _0x1a15d6 => {
        try {
          const _0xdd9e81 = _0x1a15d6.naturalWidth || _0x1a15d6.width;
          const _0x389830 = _0x1a15d6.naturalHeight || _0x1a15d6.height;
          if (!_0xdd9e81 || !_0x389830) {
            return _0x3480f3(new Error("图片未加载"));
          }
          const _0x3c653a = _0x3d657b.captcha.scale || 3;
          const _0x2ff095 = document.createElement("canvas");
          _0x2ff095.width = _0xdd9e81 * _0x3c653a;
          _0x2ff095.height = _0x389830 * _0x3c653a;
          const _0x8d5a88 = _0x2ff095.getContext("2d");
          _0x8d5a88.fillStyle = "#fff";
          _0x8d5a88.fillRect(0, 0, _0x2ff095.width, _0x2ff095.height);
          _0x8d5a88.drawImage(_0x1a15d6, 0, 0, _0x2ff095.width, _0x2ff095.height);
          _0x26e089(_0x2ff095.toDataURL("image/png"));
        } catch (_0x47f5fa) {
          _0x3480f3(_0x47f5fa);
        }
      };
      try {
        _0x5cf32d(_0x5d7296);
      } catch (_0x4ea48a) {
        _0x3480f3(_0x4ea48a);
      }
    });
  }
  function _0x3e580c(_0x4a46fe) {
    return new Promise((_0x16739e, _0x1a6fbc) => {
      GM_xmlhttpRequest({
        method: "GET",
        url: _0x4a46fe.src,
        responseType: "blob",
        timeout: 10000,
        onload: _0x2fd56e => {
          try {
            const _0xc1cba5 = _0x2fd56e.response;
            const _0x388cb9 = URL.createObjectURL(_0xc1cba5);
            const _0x1c2e59 = new Image();
            _0x1c2e59.onload = () => {
              const _0xdff552 = _0x1c2e59.naturalWidth;
              const _0x34c499 = _0x1c2e59.naturalHeight;
              const _0x2cb4db = _0x3d657b.captcha.scale || 3;
              const _0x363355 = document.createElement("canvas");
              _0x363355.width = _0xdff552 * _0x2cb4db;
              _0x363355.height = _0x34c499 * _0x2cb4db;
              const _0x3978c5 = _0x363355.getContext("2d");
              _0x3978c5.fillStyle = "#fff";
              _0x3978c5.fillRect(0, 0, _0x363355.width, _0x363355.height);
              _0x3978c5.drawImage(_0x1c2e59, 0, 0, _0x363355.width, _0x363355.height);
              URL.revokeObjectURL(_0x388cb9);
              _0x16739e(_0x363355.toDataURL("image/png"));
            };
            _0x1c2e59.onerror = () => {
              URL.revokeObjectURL(_0x388cb9);
              _0x1a6fbc(new Error("图片加载失败"));
            };
            _0x1c2e59.src = _0x388cb9;
          } catch (_0x2e424f) {
            _0x1a6fbc(_0x2e424f);
          }
        },
        onerror: () => _0x1a6fbc(new Error("图片下载失败")),
        ontimeout: () => _0x1a6fbc(new Error("图片下载超时"))
      });
    });
  }
  async function _0x509be1(_0x1da335) {
    if (!_0x5c61e6.ocrUrl) {
      const _0x1161ea = new Error("未配置识别服务（管理员wx：cbgdxsf））");
      _0x1161ea.noRetry = true;
      throw _0x1161ea;
    }
    const _0x5dacd1 = String(_0x1da335 || "").replace(/^data:image\/[^;]+;base64,/i, "");
    if (_0x5dacd1.length < 100) {
      throw new Error("验证码图片数据为空");
    }
    return await new Promise((_0x3fd6df, _0x2d2350) => {
      GM_xmlhttpRequest({
        method: "POST",
        url: _0x5c61e6.ocrUrl,
        headers: {
          "Content-Type": "application/json"
        },
        data: JSON.stringify({
          ImageBase64: _0x5dacd1
        }),
        timeout: _0x3d657b.captcha.timeout || 12000,
        onload: _0x5a3e6d => {
          let _0x261a51;
          try {
            _0x261a51 = JSON.parse(_0x5a3e6d.responseText);
          } catch (_0x5615e8) {
            _0x2d2350(new Error("识别服务返回异常"));
            return;
          }
          const _0x26b6f6 = _0x261a51 && typeof _0x261a51.result === "string" ? _0x261a51.result.trim() : "";
          if (!_0x26b6f6) {
            _0x2d2350(new Error("识别服务未返回结果"));
            return;
          }
          if (_0x26b6f6.startsWith("识别失败")) {
            _0x2d2350(new Error(_0x26b6f6));
            return;
          }
          _0x3fd6df({
            text: _0x26b6f6,
            quota: null
          });
        },
        onerror: () => _0x2d2350(new Error("无法连接识别服务（管理员wx：cbgdxsf）")),
        ontimeout: () => _0x2d2350(new Error("识别服务超时"))
      });
    });
  }
  function _0x481ecc() {
    if (!_0x34c2cc) {
      return;
    }
    if (_0x25777e) {
      return;
    }
    _0x25777e = true;
    setTimeout(() => {
      try {
        _0x2ef943(_0x3d657b.captcha.maxRetry, false);
      } catch (_0x55ae57) {}
    }, 2000);
  }
  function _0x49f708(_0xe03919) {
    _0x51a767 = true;
    return new Promise(_0x641303 => {
      let _0x3f1621 = false;
      const _0x278ba4 = () => {
        if (_0x3f1621) {
          return;
        }
        _0x3f1621 = true;
        _0x641303();
        setTimeout(() => {
          _0x51a767 = false;
          _0xc6d563();
        }, 300);
      };
      const _0x2fa5e9 = _0xe03919.src;
      const _0x488c1f = Date.now();
      try {
        _0xe03919.click();
      } catch (_0x102fcb) {}
      setTimeout(() => {
        if (_0xe03919.src === _0x2fa5e9) {
          try {
            _0xe03919.src = _0x2fa5e9 + (_0x2fa5e9.includes("?") ? "&" : "?") + "_r=" + _0x488c1f;
          } catch (_0xb9fd1c) {
            _0x278ba4();
          }
        }
        const _0x137bff = setTimeout(_0x278ba4, 1500);
        if (_0xe03919.complete) {
          clearTimeout(_0x137bff);
          setTimeout(_0x278ba4, 300);
        } else {
          _0xe03919.onload = () => {
            clearTimeout(_0x137bff);
            setTimeout(_0x278ba4, 200);
          };
        }
      }, 200);
    });
  }
  function _0x2aab73() {
    const _0x1925f3 = _0x470245();
    const _0x8dc34c = _0x1925f3 && _0x1925f3.img;
    if (!_0x8dc34c) {
      return "";
    }
    return [_0x8dc34c.src || "", _0x8dc34c.naturalWidth || 0, _0x8dc34c.naturalHeight || 0, _0x8dc34c.parentNode && _0x8dc34c.parentNode.className ? String(_0x8dc34c.parentNode.className) : ""].join("|");
  }
  function _0xc6d563() {
    _0x3775e2 = _0x2aab73();
  }
  function _0x4517a3(_0x17e85e) {
    if (_0x51a767 || !_0x5a1202 || !_0x34c2cc) {
      return;
    }
    clearTimeout(_0x5eafad);
    _0x5eafad = setTimeout(() => {
      if (_0x1f2bcb || _0x51a767 || !_0x5a1202 || !_0x34c2cc) {
        return;
      }
      const _0x268f2f = Date.now();
      if (_0x268f2f < _0x416585) {
        return;
      }
      const _0x277b0d = _0x2aab73();
      if (!_0x277b0d || _0x277b0d === _0x3775e2) {
        return;
      }
      while (_0x2c45d6.length && _0x268f2f - _0x2c45d6[0] > _0x3d657b.captcha.watchWindowMs) {
        _0x2c45d6.shift();
      }
      _0x2c45d6.push(_0x268f2f);
      _0x3775e2 = _0x277b0d;
      console.log("[OCR] 验证码图片已刷新，重新识别");
      _0x2ef943(0, true);
    }, _0x17e85e === undefined ? _0x3d657b.captcha.watchDebounce : _0x17e85e);
  }
  function _0x324e65() {
    const _0xa5e54b = document.body || document.documentElement;
    if (!_0xa5e54b || typeof MutationObserver === "undefined") {
      return;
    }
    const _0x3ca456 = new WeakSet();
    const _0x1dae8c = () => {
      const _0x24932a = _0x470245();
      const _0x1a9589 = _0x24932a && _0x24932a.img;
      if (_0x1a9589 && !_0x3ca456.has(_0x1a9589)) {
        _0x3ca456.add(_0x1a9589);
        _0x1a9589.addEventListener("load", () => _0x4517a3(200));
      }
    };
    const _0x2fdd15 = new MutationObserver(_0x5421e8 => {
      if (!_0x5a1202) {
        return;
      }
      let _0x105a6f = false;
      for (const _0x1466d5 of _0x5421e8) {
        if (_0x1466d5.target && _0x1466d5.target.closest && _0x1466d5.target.closest(_0x52c673)) {
          continue;
        }
        if (_0x1466d5.type === "attributes" && _0x1466d5.attributeName === "src" && _0x1466d5.target.tagName === "IMG") {
          _0x105a6f = true;
          break;
        }
        if (_0x1466d5.type === "childList") {
          const _0x109b6a = _0x10e392 => Array.from(_0x10e392).some(_0x3b3f8a => _0x3b3f8a.nodeType === 1 && (_0x3b3f8a.tagName === "IMG" || _0x3b3f8a.querySelector && _0x3b3f8a.querySelector("img")));
          if (_0x109b6a(_0x1466d5.addedNodes) || _0x109b6a(_0x1466d5.removedNodes)) {
            _0x105a6f = true;
            break;
          }
        }
      }
      if (!_0x105a6f) {
        return;
      }
      _0x1dae8c();
      _0x4517a3();
    });
    _0x2fdd15.observe(_0xa5e54b, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["src"]
    });
    _0x1dae8c();
  }
  function _0x2d6119(_0x3c37f7, _0x3dca09) {
    try {
      _0x3c37f7.focus();
      const _0x369431 = _0x3c37f7.ownerDocument.defaultView || window;
      const _0x1cef7c = _0x369431.HTMLInputElement.prototype;
      const _0x5f40f6 = Object.getOwnPropertyDescriptor(_0x1cef7c, "value");
      if (_0x5f40f6 && _0x5f40f6.set) {
        _0x5f40f6.set.call(_0x3c37f7, _0x3dca09);
      } else {
        _0x3c37f7.value = _0x3dca09;
      }
      const _0x542d14 = _0x369431.Event;
      _0x3c37f7.dispatchEvent(new _0x542d14("input", {
        bubbles: true
      }));
      _0x3c37f7.dispatchEvent(new _0x542d14("change", {
        bubbles: true
      }));
      _0x3c37f7.dispatchEvent(new _0x542d14("keyup", {
        bubbles: true
      }));
      _0x3c37f7.dispatchEvent(new _0x542d14("blur", {
        bubbles: true
      }));
    } catch (_0x13a3cc) {
      _0x3ce920(_0x3c37f7, _0x3dca09);
    }
  }
  async function _0x2ef943(_0xbb0565, _0x3dd655) {
    if (_0x1f2bcb) {
      return;
    }
    if (_0x3dd655 && !_0x34c2cc) {
      return;
    }
    if (_0xbb0565 === undefined) {
      _0xbb0565 = _0x3d657b.captcha.maxRetry;
    }
    _0x5a1202 = true;
    _0xc6d563();
    _0x1f2bcb = true;
    const _0x2d1391 = document.querySelector("[data-ocr-captcha]");
    if (_0x2d1391) {
      _0x2d1391.disabled = true;
      _0x2d1391.textContent = "识别中…";
    }
    const _0x3c9606 = () => {
      _0x1f2bcb = false;
      if (_0x2d1391) {
        _0x2d1391.disabled = false;
        _0x2d1391.textContent = "🔍 识别验证码";
      }
      const _0x15a18e = _0x2aab73();
      if (_0x15a18e && _0x15a18e !== _0x3775e2) {
        _0x4517a3(_0x3d657b.captcha.watchDebounce);
      } else {
        _0xc6d563();
      }
    };
    try {
      if (/ccb\.com/i.test(location.hostname)) {
        const _0x14ce09 = document.querySelector("#CONFIRM_PWD2") || document.querySelector("#CONFIRM_PWD1");
        if (_0x14ce09) {
          try {
            _0x14ce09.focus();
            _0x14ce09.click();
          } catch (_0x347592) {}
        }
        await new Promise(_0x4dc759 => setTimeout(_0x4dc759, 1500));
      }
      const _0x373c4d = _0x470245();
      if (!_0x373c4d) {
        _0xa0816("未找到验证码图片或输入框", "warn");
        _0x3c9606();
        return;
      }
      const {
        input: _0x24a409,
        img: _0x533040
      } = _0x373c4d;
      let _0x2613ca;
      try {
        _0x2613ca = await _0x43777c(_0x533040);
        if (!_0x2613ca || _0x2613ca.length < 1000) {
          throw new Error("tainted");
        }
      } catch (_0x5e9c75) {
        _0x2613ca = await _0x3e580c(_0x533040);
      }
      const _0x12a9cf = await _0x509be1(_0x2613ca);
      const _0x344a99 = _0x12a9cf.text;
      if (!_0x344a99 || !/^[0-9a-zA-Z]{3,8}$/.test(_0x344a99)) {
        throw new Error("识别结果无效：" + (_0x344a99 || "空"));
      }
      const _0x43dd4b = _0x470245();
      const _0xf2e56 = _0x43dd4b && _0x43dd4b.input || _0x24a409;
      _0x2d6119(_0xf2e56, _0x344a99);
      _0x55dfe6 = _0x12a9cf.quota;
      _0xa0816(_0x12a9cf.quota === null || _0x12a9cf.quota === undefined ? `✅ ${_0x344a99}（本地识别）` : `✅ ${_0x344a99}（剩 ${_0x12a9cf.quota} 次）`);
      _0x5e8c81();
      _0x3c9606();
      try {
        setTimeout(() => {
          try {
            _afTrySubmit();
          } catch (_afE31) {}
        }, 700);
        _afStartSubmitWatch();
      } catch (_afE30) {}
    } catch (_0x3e6211) {
      if (_0xbb0565 > 0 && !_0x3dd655 && !_0x3e6211.noRetry) {
        _0xa0816(`识别失败：${_0x3e6211.message}，重试...`, "warn");
        const _0x1cc06d = _0x470245();
        if (_0x1cc06d) {
          await _0x49f708(_0x1cc06d.img);
        }
        _0x3c9606();
        setTimeout(() => _0x2ef943(_0xbb0565 - 1, false), 400);
      } else {
        if (_0x3dd655) {
          console.log("[OCR] 自动识别失败:", _0x3e6211.message);
        } else {
          _0xa0816(`验证码识别失败：${_0x3e6211.message}`, "warn");
        }
        _0x3c9606();
      }
    }
  }
  GM_addStyle("\n        [hidden]{display:none!important;}\n        .af-panel{position:fixed;top:20px;right:20px;width:208px;z-index:10000;background:#fff;border:1px solid rgba(15,23,42,.08);border-radius:14px;box-shadow:0 12px 36px rgba(15,23,42,.2),0 2px 8px rgba(15,23,42,.08);overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",\"PingFang SC\",\"Microsoft YaHei\",sans-serif;animation:af-panel-in .2s ease;}\n        .af-panel.collapsed{width:auto;}\n        @keyframes af-panel-in{from{opacity:0;transform:translateY(-6px);}to{opacity:1;transform:none;}}\n        .af-panel-header{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;background:linear-gradient(135deg,#15803d,#10b981 55%,#059669);color:#fff;cursor:move;user-select:none;}\n        .af-panel-title{display:flex;align-items:center;gap:7px;font-size:13px;font-weight:600;letter-spacing:.5px;}\n        .af-panel-logo{background:rgba(255,255,255,.22);border-radius:6px;width:20px;height:20px;display:inline-flex;align-items:center;justify-content:center;font-size:12px;}\n        .af-icon-btn{border:none;background:transparent;color:#fff;width:26px;height:26px;border-radius:6px;cursor:pointer;font-size:15px;line-height:1;display:inline-flex;align-items:center;justify-content:center;}\n        .af-icon-btn:hover{background:rgba(255,255,255,.22);}\n        .af-panel-body{padding:10px;display:flex;flex-direction:column;gap:8px;max-height:56vh;overflow-y:auto;}\n        .af-panel.collapsed .af-panel-body{display:none;}\n        .af-divider{height:1px;background:#eef0f3;}\n        .af-empty-hint{font-size:12px;color:#9ca3af;text-align:center;line-height:1.6;padding:4px 2px;}\n        .af-btn{border:none;border-radius:8px;padding:8px 12px;font-size:13px;cursor:pointer;color:#fff;font-family:inherit;transition:filter .15s ease,transform .12s ease,background .15s ease;}\n        .af-btn:disabled{opacity:.6;cursor:wait;}\n        .af-btn:active{transform:scale(.97);}\n        .af-btn-green{background:linear-gradient(135deg,#16a34a,#10b981);}\n        .af-btn-green:hover{filter:brightness(1.08);}\n        .af-btn-blue{background:linear-gradient(135deg,#2563eb,#3b82f6);}\n        .af-btn-blue:hover{filter:brightness(1.08);}\n        .af-btn-red{background:#ef4444;}\n        .af-btn-red:hover{background:#dc2626;}\n        .af-btn-orange{background:linear-gradient(135deg,#f97316,#fb923c);}\n        .af-btn-orange:hover{filter:brightness(1.08);}\n        .af-ocr-toggle{display:flex;align-items:center;justify-content:space-between;font-size:13px;color:#333;margin:4px 0;cursor:pointer;background:#f8f9fa;border:1px solid #e5e7eb;border-radius:8px;padding:8px 12px;}\n        .af-ocr-toggle input{display:none;}\n        .af-ocr-toggle .af-switch{width:36px;height:20px;background:#ccc;border-radius:10px;position:relative;transition:background .2s;flex-shrink:0;}\n        .af-ocr-toggle .af-switch::after{content:'';width:16px;height:16px;background:#fff;border-radius:50%;position:absolute;top:2px;left:2px;transition:left .2s;box-shadow:0 1px 3px rgba(0,0,0,.2);}\n        .af-ocr-toggle input:checked + .af-switch{background:#16a34a;}\n        .af-ocr-toggle input:checked + .af-switch::after{left:18px;}\n        .af-ocr-bar{font-size:12px;color:#16a34a;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:6px;padding:5px 10px;text-align:center;}\n        .af-ocr-bar b{color:#15803d;}\n        .af-btn-ghost{background:#f3f4f6;color:#374151;}\n        .af-btn-ghost:hover{background:#e5e7eb;}\n        .af-unlocked{display:flex;flex-direction:column;gap:8px;}\n        .af-group-btn{display:flex;align-items:center;gap:8px;text-align:left;padding:8px 10px;transition:transform .12s ease,box-shadow .12s ease;}\n        .af-group-btn:hover{transform:translateY(-1px);box-shadow:0 4px 12px rgba(22,163,74,.28);}\n        .af-group-badge{background:rgba(255,255,255,.25);border-radius:999px;min-width:20px;height:20px;display:inline-flex;align-items:center;justify-content:center;font-size:11px;flex-shrink:0;}\n        .af-group-name{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}\n        .af-flash{animation:af-flash .5s ease;}\n        @keyframes af-flash{0%{filter:brightness(1.4);}100%{filter:brightness(1);}}\n        .af-panel-body::-webkit-scrollbar,.af-modal-body::-webkit-scrollbar{width:8px;}\n        .af-panel-body::-webkit-scrollbar-thumb,.af-modal-body::-webkit-scrollbar-thumb{background:#d1d5db;border-radius:8px;}\n        .af-panel-body::-webkit-scrollbar-track,.af-modal-body::-webkit-scrollbar-track{background:transparent;}\n        .af-overlay{display:none;position:fixed;inset:0;background:rgba(15,23,42,.45);z-index:10001;}\n        .af-overlay.is-open{display:flex;align-items:center;justify-content:center;padding:24px;}\n        .af-modal{width:min(1040px,94vw);max-height:88vh;background:#fff;border:1px solid rgba(15,23,42,.06);border-radius:14px;box-shadow:0 24px 64px rgba(0,0,0,.3);display:flex;flex-direction:column;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",\"PingFang SC\",\"Microsoft YaHei\",sans-serif;}\n        .af-overlay.is-open .af-modal{animation:af-modal-in .18s ease;}\n        @keyframes af-modal-in{from{opacity:0;transform:scale(.96) translateY(8px);}to{opacity:1;transform:none;}}\n        .af-modal-header{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 20px;border-bottom:1px solid #eef0f3;}\n        .af-modal-title{font-size:17px;font-weight:700;color:#111827;}\n        .af-modal-sub{font-size:12px;color:#6b7280;margin-top:2px;}\n        .af-header-tools{display:flex;align-items:center;gap:4px;flex-shrink:0;}\n        .af-text-btn{border:none;background:transparent;color:#6b7280;font-size:12px;cursor:pointer;padding:5px 9px;border-radius:6px;font-family:inherit;}\n        .af-text-btn:hover{background:#f3f4f6;color:#111827;}\n        .af-modal-header .af-icon-btn{color:#6b7280;}\n        .af-modal-header .af-icon-btn:hover{background:#f3f4f6;color:#111827;}\n        .af-modal-body{padding:16px 20px;overflow-y:auto;flex:1;}\n        .af-tips{font-size:12px;color:#6b7280;background:#f9fafb;border:1px solid #eef0f3;border-radius:8px;padding:10px 12px;line-height:1.7;margin-bottom:14px;}\n        .af-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px;}\n        .af-group-card{border:1px solid #e5e7eb;border-radius:10px;background:#fafafa;overflow:hidden;transition:border-color .15s ease,box-shadow .15s ease;}\n        .af-group-card:hover{border-color:#cbd5e1;box-shadow:0 2px 10px rgba(15,23,42,.06);}\n        .af-group-card.is-filled{border-color:#bbf7d0;background:#f7fef9;}\n        .af-group-head{display:flex;align-items:center;gap:8px;padding:10px 12px;cursor:pointer;user-select:none;}\n        .af-group-head:hover{background:#f3f4f6;}\n        .af-group-index{width:22px;height:22px;border-radius:999px;background:#cbd5e1;color:#fff;font-size:12px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;}\n        .af-group-card.is-filled .af-group-index{background:#16a34a;}\n        .af-group-title{flex:1;font-size:13px;font-weight:600;color:#374151;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}\n        .af-group-title.af-group-empty{color:#9ca3af;font-weight:400;}\n        .af-clear{border:none;background:transparent;color:#9ca3af;font-size:11px;cursor:pointer;padding:3px 7px;border-radius:5px;font-family:inherit;flex-shrink:0;}\n        .af-clear:hover{color:#dc2626;background:#fef2f2;}\n        .af-del{border:none;background:transparent;color:#d1d5db;font-size:12px;cursor:pointer;padding:2px 7px;border-radius:5px;flex-shrink:0;line-height:1;}\n        .af-del:hover{color:#dc2626;background:#fef2f2;}\n        .af-add-group{width:100%;margin-top:12px;padding:12px;border:1.5px dashed #cbd5e1;border-radius:10px;background:#f9fafb;color:#15803d;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;transition:border-color .15s ease,background .15s ease;}\n        .af-add-group:hover{border-color:#16a34a;background:#f0fdf4;}\n        .af-chevron{color:#9ca3af;transition:transform .2s;flex-shrink:0;}\n        .af-group-card:not(.is-open) .af-chevron{transform:rotate(-90deg);}\n        .af-group-body{padding:0 12px 10px;}\n        .af-group-card:not(.is-open) .af-group-body{display:none;}\n        .af-label{display:block;font-size:12px;color:#6b7280;margin:6px 0 3px;}\n        .af-input{width:100%;box-sizing:border-box;padding:7px 9px;border:1px solid #d1d5db;border-radius:7px;font-size:13px;background:#fff;font-family:inherit;}\n        .af-input:focus{border-color:#16a34a;outline:none;box-shadow:0 0 0 3px rgba(22,163,74,.12);}\n        .af-input.invalid{border-color:#dc2626;}\n        .af-err{color:#dc2626;font-size:11px;margin:2px 0 0;}\n        .af-modal-footer{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 20px;border-top:1px solid #eef0f3;background:#fafafa;}\n        .af-footer-left{display:flex;gap:8px;flex-wrap:wrap;}\n        .af-status{font-size:12px;color:#6b7280;}\n        .af-hint{font-size:11px;color:#9ca3af;margin-left:8px;}\n        .af-toast-wrap{position:fixed;left:50%;bottom:36px;transform:translateX(-50%);z-index:10003;display:flex;flex-direction:column;gap:8px;align-items:center;pointer-events:none;}\n        .af-toast{background:rgba(17,24,39,.92);color:#fff;font-size:13px;padding:9px 16px;border-radius:8px;box-shadow:0 4px 14px rgba(0,0,0,.2);animation:af-toast-in .2s ease;}\n        .af-toast.warn{background:rgba(180,83,9,.95);}\n        @keyframes af-toast-in{from{opacity:0;transform:translateY(6px);}to{opacity:1;transform:none;}}\n        /* 公告横幅（后台可随时修改，跑马灯滚动，点击展开全文/关闭） */\n        .af-announce{background:linear-gradient(135deg,#fff7ed,#fffbeb);border:1px solid #fdba74;border-radius:9px;overflow:hidden;font-size:12px;}\n        .af-announce-head{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:7px 9px;cursor:pointer;user-select:none;color:#9a3412;font-weight:600;}\n        .af-announce-marquee{flex:1;overflow:hidden;position:relative;}\n        .af-announce-track{display:inline-block;white-space:nowrap;vertical-align:top;animation:af-marquee linear infinite;will-change:transform;}\n        .af-announce:hover .af-announce-track{animation-play-state:paused;}\n        .af-announce-text{display:inline-block;white-space:nowrap;}\n        @keyframes af-marquee{from{transform:translateX(0);}to{transform:translateX(-50%);}}\n        .af-announce-close{border:none;background:transparent;color:#c2410c;font-size:12px;cursor:pointer;padding:2px 6px;border-radius:5px;line-height:1;flex-shrink:0;}\n        .af-announce-close:hover{background:#fed7aa;}\n        .af-announce-body{display:none;padding:0 9px 9px;color:#7c2d12;line-height:1.7;white-space:pre-wrap;word-break:break-word;max-height:120px;overflow-y:auto;}\n        .af-announce.open .af-announce-body{display:block;}\n        /* 当前银行识别栏（根据域名自动识别并显示在悬浮窗口顶部） */\n        .af-bank-bar{display:flex;align-items:center;gap:6px;font-size:11px;color:#1e40af;background:#eff6ff;border:1px solid #bfdbfe;border-radius:7px;padding:5px 8px;line-height:1.5;}\n        .af-bank-bar b{font-weight:700;}\n        .af-bank-dot{width:6px;height:6px;border-radius:999px;background:#2563eb;flex-shrink:0;}\n    ");
  let _0x49d9ed = null;
  function _0xa0816(_0x3cef74, _0x390de9) {
    if (!_0x49d9ed) {
      _0x49d9ed = document.createElement("div");
      _0x49d9ed.className = "af-toast-wrap";
      document.body.appendChild(_0x49d9ed);
    }
    const _0x21553f = document.createElement("div");
    _0x21553f.className = "af-toast" + (_0x390de9 === "warn" ? " warn" : "");
    _0x21553f.textContent = _0x3cef74;
    _0x49d9ed.appendChild(_0x21553f);
    setTimeout(() => _0x21553f.remove(), 2400);
  }
  function _0x1c53f7(_0x36c0cf) {
    if (!_0x9cf4e4) {
      return;
    }
    const _0x1378ee = _0x9cf4e4.querySelector("[data-announce]");
    if (!_0x1378ee) {
      return;
    }
    if (!_0x36c0cf || !_0x36c0cf.enabled || !_0x36c0cf.content) {
      _0x1378ee.hidden = true;
      return;
    }
    _0x1378ee.querySelector("[data-announce-body]").textContent = _0x36c0cf.content;
    _0x1378ee.hidden = false;
    const _0x4c37b7 = (_0x36c0cf.title ? "【" + _0x36c0cf.title + "】" : "") + _0x36c0cf.content;
    const _0x372027 = _0x1378ee.querySelector("[data-announce-track]");
    const _0x39c29e = _0x1378ee.querySelector(".af-announce-marquee");
    _0x372027.innerHTML = "";
    for (let _0xf89c7e = 0; _0xf89c7e < 2; _0xf89c7e++) {
      const _0x2c4f65 = document.createElement("span");
      _0x2c4f65.className = "af-announce-text";
      _0x2c4f65.textContent = _0x4c37b7;
      _0x372027.appendChild(_0x2c4f65);
    }
    const _0x45be50 = _0x39c29e.clientWidth || 200;
    const _0x50a850 = _0x372027.firstElementChild ? _0x372027.firstElementChild.offsetWidth : _0x45be50;
    const _0x3cf511 = Math.max(48, _0x45be50 - _0x50a850);
    Array.from(_0x372027.children).forEach(_0x1b0ef5 => {
      _0x1b0ef5.style.paddingRight = _0x3cf511 + "px";
    });
    _0x372027.style.animationDuration = Math.max(8, Math.min(30, Math.ceil((_0x50a850 + _0x3cf511) / 12))) + "s";
    const _0x1fd74e = "announceSeen:" + (_0x36c0cf.updatedAt || 0);
    const _0x44e682 = GM_getValue("announceSeen", "");
    if (_0x44e682 && _0x44e682 !== _0x1fd74e) {
      _0x372027.style.animation = "none";
      _0x372027.offsetWidth;
      _0x372027.style.animation = "";
      _0xa0816("📢 " + (_0x36c0cf.title || "新公告"));
    }
    GM_setValue("announceSeen", _0x1fd74e);
  }
  const _0xbe21b0 = {
    code: 0,
    enabled: false,
    title: "📢",
    content: "有问题联系，管理员wx：cbgdxsf\r\n祝大家本次预约顺利！",
    updatedAt: 1797230877039
  };
  let _0x9cf4e4 = null;
  let _0x4a06b9 = null;
  function _0x16a9bd(_0x1835bb, _0x31af17) {
    let _0x1e2807 = null;
    const _0x7521f3 = (_0x3b9beb, _0x2fafb0) => {
      const _0x25f27d = _0x1835bb.getBoundingClientRect();
      _0x1835bb.style.right = "auto";
      _0x1e2807 = {
        x: _0x3b9beb,
        y: _0x2fafb0,
        left: _0x25f27d.left,
        top: _0x25f27d.top
      };
    };
    const _0x59a274 = (_0x2bffc3, _0xebede) => {
      if (!_0x1e2807) {
        return;
      }
      const _0x3c7dcd = Math.max(0, Math.min(window.innerWidth - 50, _0x1e2807.left + _0x2bffc3 - _0x1e2807.x));
      const _0x1971ca = Math.max(0, Math.min(window.innerHeight - 40, _0x1e2807.top + _0xebede - _0x1e2807.y));
      _0x1835bb.style.left = _0x3c7dcd + "px";
      _0x1835bb.style.top = _0x1971ca + "px";
    };
    const _0x1cd0f4 = () => {
      if (_0x1e2807) {
        _0x1e2807 = null;
        GM_setValue("panelPos", {
          left: _0x1835bb.style.left,
          top: _0x1835bb.style.top
        });
      }
    };
    _0x31af17.addEventListener("mousedown", _0x383c13 => {
      if (_0x383c13.target.closest(".af-icon-btn, .af-zoom-btn")) {
        return;
      }
      _0x7521f3(_0x383c13.clientX, _0x383c13.clientY);
      _0x383c13.preventDefault();
    });
    document.addEventListener("mousemove", _0x1b14a1 => _0x59a274(_0x1b14a1.clientX, _0x1b14a1.clientY));
    document.addEventListener("mouseup", _0x1cd0f4);
    _0x31af17.addEventListener("touchstart", _0x9409e5 => {
      if (_0x9409e5.target.closest(".af-icon-btn, .af-zoom-btn")) {
        return;
      }
      const _0xb2dcd6 = _0x9409e5.touches[0];
      _0x7521f3(_0xb2dcd6.clientX, _0xb2dcd6.clientY);
    }, {
      passive: true
    });
    document.addEventListener("touchmove", _0x51e387 => {
      if (_0x1e2807) {
        const _0x876c0a = _0x51e387.touches[0];
        _0x59a274(_0x876c0a.clientX, _0x876c0a.clientY);
        _0x51e387.preventDefault();
      }
    }, {
      passive: false
    });
    document.addEventListener("touchend", _0x1cd0f4);
  }
  function _0x3b64ce() {
    if (!_0x9cf4e4) {
      return;
    }
    const _0x6be2d6 = _0x9cf4e4.getBoundingClientRect();
    const _0x283ad3 = Math.min(Math.max(0, _0x6be2d6.left), Math.max(0, window.innerWidth - 60));
    const _0x52236c = Math.min(Math.max(0, _0x6be2d6.top), Math.max(0, window.innerHeight - 40));
    _0x9cf4e4.style.left = _0x283ad3 + "px";
    _0x9cf4e4.style.top = _0x52236c + "px";
  }
  function _0x230fec() {
    _0x9cf4e4 = document.createElement("div");
    _0x9cf4e4.className = "af-panel";
    const _0x2c5c58 = GM_getValue("panelPos", null);
    if (_0x2c5c58 && _0x2c5c58.left) {
      _0x9cf4e4.style.left = _0x2c5c58.left;
      _0x9cf4e4.style.top = _0x2c5c58.top;
      _0x9cf4e4.style.right = "auto";
    }
    _0x9cf4e4.innerHTML = "\n" +
      '<div class="af-panel-header">' +
        '<span class="af-panel-title"><span class="af-panel-logo">币</span>预约小助手</span>' +
        '<span class="af-panel-tools">' +
          '<button class="af-icon-btn" data-zoom-out title="缩小">−</button>' +
          '<button class="af-zoom-btn" data-zoom-label title="点击复位 100%">100%</button>' +
          '<button class="af-icon-btn" data-zoom-in title="放大">＋</button>' +
          '<button class="af-icon-btn" data-collapse title="收起 / 展开">▾</button>' +
        '</span>' +
      '</div>' +
      '<div class="af-panel-body">' +
        '<div class="af-announce" data-announce hidden>' +
          '<div class="af-announce-head" data-announce-toggle>' +
            '<span>📢</span>' +
            '<div class="af-announce-marquee"><span class="af-announce-track" data-announce-track></span></div>' +
            '<button class="af-announce-close" data-announce-close title="关闭">✕</button>' +
          '</div>' +
          '<div class="af-announce-body" data-announce-body></div>' +
        '</div>' +
        '<div class="af-bank-bar" data-bank-bar hidden>' +
          '<span class="af-bank-dot"></span>' +
          '<span>当前银行：<b data-bank-name></b></span>' +
        '</div>' +
        '<div class="af-ocr-bar" data-ocr-bar hidden>🤖 验证码识别剩余：<b data-ocr-quota>--</b> 次</div>' +
        '<div class="af-unlocked" data-unlocked>' +
          '<div class="af-sec-h"><span>👥 快捷填充</span><span class="af-sec-sub">点一下填入对应分组</span></div>' +
          '<div class="af-group-list"></div>' +
          '<label class="af-ocr-toggle" data-ocr-toggle-wrap>' +
            '<span>🤖 自动识别验证码</span>' +
            '<input type="checkbox" data-ocr-toggle>' +
            '<span class="af-switch"></span>' +
          '</label>' +
          '<button class="af-btn af-btn-orange" data-ocr-captcha data-ocr-btn style="width:100%;margin:0;">🔍 识别验证码</button>' +
          '<div class="af-divider"></div>' +
          '<button class="af-btn af-btn-blue" data-settings>⚙ 设置</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(_0x9cf4e4);
    _0x4a06b9 = _0x9cf4e4.querySelector(".af-group-list");
    const _0x53afff = _0x9cf4e4.querySelector("[data-collapse]");
    _0x53afff.addEventListener("click", () => {
      const _0x3b1e87 = _0x9cf4e4.classList.toggle("collapsed");
      _0x53afff.textContent = _0x3b1e87 ? "▸" : "▾";
    });
    /* V5.26：面板缩放（按钮 / Ctrl+滚轮；点百分比复位 100%）。缩放值存 GM，不影响拖动与功能 */
    let _afZoom = Number(GM_getValue("panelZoom", 1)) || 1;
    const _afApplyZoom = function (z, save) {
      _afZoom = Math.min(1.5, Math.max(0.7, Math.round((Number(z) || 1) * 100) / 100));
      try {
        _0x9cf4e4.style.transformOrigin = "0 0";
        _0x9cf4e4.style.transform = _afZoom === 1 ? "" : ("scale(" + _afZoom + ")");
      } catch (_afZ1) {}
      const _afZL = _0x9cf4e4.querySelector("[data-zoom-label]");
      if (_afZL) _afZL.textContent = Math.round(_afZoom * 100) + "%";
      if (save) { try { GM_setValue("panelZoom", _afZoom); } catch (_afZ2) {} }
      try { _0x3b64ce(); } catch (_afZ3) {}
    };
    const _afZI = _0x9cf4e4.querySelector("[data-zoom-in]");
    const _afZO = _0x9cf4e4.querySelector("[data-zoom-out]");
    const _afZLB = _0x9cf4e4.querySelector("[data-zoom-label]");
    if (_afZI) _afZI.addEventListener("click", function (e) { e.stopPropagation(); _afApplyZoom(_afZoom + 0.1, true); });
    if (_afZO) _afZO.addEventListener("click", function (e) { e.stopPropagation(); _afApplyZoom(_afZoom - 0.1, true); });
    if (_afZLB) _afZLB.addEventListener("click", function (e) { e.stopPropagation(); _afApplyZoom(1, true); });
    _0x9cf4e4.addEventListener("wheel", function (e) {
      if (!e.ctrlKey) return;
      e.preventDefault();
      _afApplyZoom(_afZoom + (e.deltaY < 0 ? 0.05 : -0.05), true);
    }, { passive: false });
    _afApplyZoom(_afZoom, false);
    _0x9cf4e4.querySelector("[data-settings]").addEventListener("click", _0x22b9ee);
    const _0x52056c = _0x9cf4e4.querySelector("[data-ocr-captcha]");
    if (_0x52056c) {
      _0x52056c.addEventListener("click", () => _0x2ef943());
    }
    const _0x8b2094 = _0x9cf4e4.querySelector("[data-ocr-toggle]");
    if (_0x8b2094) {
      _0x8b2094.checked = _0x34c2cc;
      _0x8b2094.addEventListener("change", () => {
        _0x34c2cc = _0x8b2094.checked;
        GM_setValue("ocrAutoEnabled", _0x34c2cc);
        if (!_0x34c2cc) {
          clearTimeout(_0x5eafad);
        }
        _0xa0816(_0x34c2cc ? "自动识别验证码已开启" : "自动识别验证码已关闭");
        if (_0x34c2cc) {
          _0x25777e = false;
          _0x481ecc();
        }
      });
    }
    const _0x3c443e = _0x9cf4e4.querySelector("[data-announce]");
    _0x9cf4e4.querySelector("[data-announce-toggle]").addEventListener("click", _0x5b6cbb => {
      if (_0x5b6cbb.target.closest("[data-announce-close]")) {
        return;
      }
      _0x3c443e.classList.toggle("open");
    });
    _0x9cf4e4.querySelector("[data-announce-close]").addEventListener("click", _0x2ff991 => {
      _0x2ff991.stopPropagation();
      _0x3c443e.hidden = true;
    });
    _0x16a9bd(_0x9cf4e4, _0x9cf4e4.querySelector(".af-panel-header"));
    window.addEventListener("resize", _0x3b64ce);
  }
  function _0x5e8c81() {
    if (!_0x9cf4e4) {
      return;
    }
    const _0x56d9f6 = _0x9cf4e4.querySelector("[data-ocr-bar]");
    if (_0x56d9f6) {
      _0x56d9f6.hidden = _0x55dfe6 === null || _0x55dfe6 === undefined;
      const _0x3d1fde = _0x56d9f6.querySelector("[data-ocr-quota]");
      if (_0x3d1fde) {
        _0x3d1fde.textContent = _0x55dfe6 === null || _0x55dfe6 === undefined ? "--" : _0x55dfe6;
      }
    }
    const _0x2e9bde = _0x9cf4e4.querySelector("[data-ocr-toggle-wrap]");
    const _0x15014a = _0x9cf4e4.querySelector("[data-ocr-btn]");
    if (_0x2e9bde) {
      _0x2e9bde.hidden = false;
    }
    if (_0x15014a) {
      _0x15014a.hidden = false;
      _0x15014a.disabled = false;
      _0x15014a.textContent = "🔍 识别验证码";
    }
    _0x490e89();
    if (_0x34c2cc) {
      _0x481ecc();
    }
  }
  function _0x570f3f() {
    if (!_0x9cf4e4) {
      return;
    }
    const _0x4b4c9d = _0x9cf4e4.querySelector("[data-bank-bar]");
    if (!_0x4b4c9d) {
      return;
    }
    const _0xafe76b = _0x4b4c9d.querySelector("[data-bank-name]");
    const _0x527c75 = _0x32ace2();
    if (_0x527c75) {
      _0xafe76b.textContent = _0x527c75;
      _0x4b4c9d.hidden = false;
    } else {
      _0x4b4c9d.hidden = true;
    }
  }
  function _0x490e89() {
    if (!_0x4a06b9) {
      return;
    }
    _0x4a06b9.innerHTML = "";
    let _0x48eef1 = false;
    _0x3f6c3a.groups.forEach((_0x43b07c, _0x35abce) => {
      if (String(_0x43b07c.name || "").trim() === "") {
        return;
      }
      _0x48eef1 = true;
      const _0x28fa20 = document.createElement("button");
      _0x28fa20.className = "af-btn af-btn-green af-group-btn";
      const _0x470802 = _0x43b07c.note || _0x43b07c.name;
      _0x28fa20.title = _0x470802;
      _0x28fa20.innerHTML = `<span class="af-group-badge">${_0x35abce + 1}</span><span class="af-group-name"></span>`;
      _0x28fa20.querySelector(".af-group-name").textContent = _0x470802;
      _0x28fa20.addEventListener("click", () => {
        _0x2ce0db = _0x35abce;
        try { _afGroupSet(_0x35abce); } catch (_afGsE1) {}
        const _0x37bb12 = _0x3b68e7(_0x35abce);
        _0x175918(_0x35abce, false);
        const _0x4f408c = _0x43b07c.note || _0x43b07c.name || `第${_0x35abce + 1}组`;
        if (_0x37bb12 > 0) {
          _0xa0816(`已填充「${_0x4f408c}」，共 ${_0x37bb12} 项`);
          if (_0x34c2cc) {
            setTimeout(() => {
              try {
                _0x2ef943(_0x3d657b.captcha.maxRetry, false);
              } catch (_0x58f65c) {}
            }, 1500);
          }
        } else {
          _0xa0816("未匹配到可填字段，部分字段可能需手动填写", "warn");
        }
        _0x28fa20.classList.add("af-flash");
        setTimeout(() => _0x28fa20.classList.remove("af-flash"), 600);
      });
      _0x4a06b9.appendChild(_0x28fa20);
    });
    if (!_0x48eef1) {
      _0x4a06b9.innerHTML = "<div class=\"af-empty-hint\">暂无数据<br>请点击「设置」填写</div>";
    }
  }
  let _0x52651d = null;
  function _0x577166(_0x1892de, _0x44e4b7) {
    const _0x10054d = Object.values(_0x1892de).some(_0x28776d => String(_0x28776d || "").trim() !== "");
    const _0x4f8063 = String(_0x1892de.name || "");
    return `
        <div class="af-group-card ${_0x10054d ? "is-filled is-open" : ""}" data-card="${_0x44e4b7}">
            <div class="af-group-head">
                <span class="af-group-index">${_0x44e4b7 + 1}</span>
                <span class="af-group-title ${_0x4f8063 ? "" : "af-group-empty"}" data-title="${_0x44e4b7}">${_0x11a943(_0x4f8063) || "未填写（点击展开）"}</span>
                <button class="af-del" data-del="${_0x44e4b7}" title="删除本组">✕</button>
                <button class="af-clear" data-clear title="清空本组">清空</button>
                <span class="af-chevron">▾</span>
            </div>
            <div class="af-group-body">
                <label class="af-label">姓名</label>
                <input class="af-input name-input" data-group="${_0x44e4b7}" value="${_0x11a943(_0x1892de.name)}">
                <label class="af-label">身份证号</label>
                <input class="af-input idcard-input" data-group="${_0x44e4b7}" value="${_0x11a943(_0x1892de.idCard)}">
                <div class="af-err" id="af-err-id-${_0x44e4b7}"></div>
                <label class="af-label">手机号</label>
                <input class="af-input phone-input" data-group="${_0x44e4b7}" value="${_0x11a943(_0x1892de.phone)}">
                <div class="af-err" id="af-err-phone-${_0x44e4b7}"></div>
                <label class="af-label">银行网点（农行按 省分行/市分行/县区支行/营业网点 四级填写，用 / 分隔）</label>
                <input class="af-input branch-input" data-group="${_0x44e4b7}" value="${_0x11a943(_0x1892de.bankBranch)}">
                <label class="af-label">预约数量（按银行规则修改）</label>
                <input class="af-input amount-input" data-group="${_0x44e4b7}" value="${_0x11a943(_0x1892de.reservationAmount)}">
                <label class="af-label">预约日期（YYYY-MM-DD，可留空，留空默认明天）</label>
                <input class="af-input date-input" data-group="${_0x44e4b7}" value="${_0x11a943(_0x1892de.reservationDate)}">
                <label class="af-label">备注（显示在填充按钮上，可留空）</label>
                <input class="af-input note-input" data-group="${_0x44e4b7}" value="${_0x11a943(_0x1892de.note)}">
            </div>
        </div>`;
  }
  function _0x1d9fd1() {
    _0x52651d = document.createElement("div");
    _0x52651d.className = "af-overlay";
    let _0x3855cb = "";
    _0x3f6c3a.groups.forEach((_0x242840, _0x34a538) => {
      _0x3855cb += _0x577166(_0x242840, _0x34a538);
    });
    const _0x4923e6 = _0x3f6c3a.groups.filter(_0x32b8b2 => String(_0x32b8b2.name || "").trim()).length;
    _0x52651d.innerHTML = `
            <div class="af-modal">
                <div class="af-modal-header">
                    <div>
                        <div class="af-modal-title">预约小助手 · 自动填充设置</div>
                        <div class="af-modal-sub">共 ${_0x3f6c3a.groups.length} 组 · 已填 ${_0x4923e6} 组 · 最多 ${_0x3d657b.groupCount} 组</div>
                    </div>
                    <div class="af-header-tools">
                        <button class="af-text-btn" data-toggle-all>全部展开</button>
                        <button class="af-icon-btn" data-close title="关闭">✕</button>
                    </div>
                </div>
                <div class="af-modal-body">
                    <div class="af-tips">
                        支持全部纪念币承办银行。长沙银行仅支持微信打开预约；邮储/苏州/徽商/陕西信合未开放测试，
                        个别字段可能填不上，可多备几组数据。保存后填充按钮立即更新，无需刷新页面。
                        建议先「导出备份」保存一次个人数据，换浏览器或重装脚本后可一键导入。
                    </div>
                    <div class="af-grid">${_0x3855cb}</div>
                    <button class="af-add-group" data-add-group>＋ 添加分组</button>
                </div>
                <div class="af-modal-footer">
                    <div class="af-footer-left">
                        <button class="af-btn af-btn-ghost" data-export>导出备份</button>
                        <button class="af-btn af-btn-ghost" data-import>导入备份</button>
                        <input type="file" data-import-file accept="application/json,.json" hidden>
                    </div>
                    <span class="af-status" data-status></span>
                    <div>
                        <button class="af-btn af-btn-red" data-close>关闭</button>
                        <button class="af-btn af-btn-green" data-save>保存</button>
                        <span class="af-hint">Ctrl+Enter</span>
                    </div>
                </div>
            </div>`;
    document.body.appendChild(_0x52651d);
    _0x52651d.addEventListener("click", _0x3b6f31 => {
      if (_0x3b6f31.target === _0x52651d || _0x3b6f31.target.closest("[data-close]")) {
        _0x15802b();
      }
    });
    _0x52651d.querySelector("[data-save]").addEventListener("click", _0x364096);
    _0x52651d.querySelector("[data-export]").addEventListener("click", _0xc2ee13);
    _0x52651d.querySelector("[data-add-group]").addEventListener("click", _0x1a5bc1);
    _0x52651d.querySelectorAll("[data-del]").forEach(_0x4d163b => _0x4d163b.addEventListener("click", _0x4cc818 => {
      _0x4cc818.stopPropagation();
      _0x5e5f90(parseInt(_0x4d163b.dataset.del, 10));
    }));
    _0x52651d.querySelector("[data-import]").addEventListener("click", () => {
      _0x52651d.querySelector("[data-import-file]").click();
    });
    _0x52651d.querySelector("[data-import-file]").addEventListener("change", _0xcbd67);
    const _0x6d0123 = _0x52651d.querySelector("[data-toggle-all]");
    _0x6d0123.addEventListener("click", () => {
      const _0x36cd4a = _0x6d0123.textContent === "全部展开";
      _0x52651d.querySelectorAll(".af-group-card").forEach(_0x108222 => _0x108222.classList.toggle("is-open", _0x36cd4a));
      _0x6d0123.textContent = _0x36cd4a ? "全部折叠" : "全部展开";
    });
    _0x52651d.querySelectorAll(".af-group-card").forEach(_0x186a16 => {
      _0x186a16.querySelector(".af-group-head").addEventListener("click", _0x1d231d => {
        if (_0x1d231d.target.closest(".af-clear") || _0x1d231d.target.closest(".af-del")) {
          return;
        }
        _0x186a16.classList.toggle("is-open");
      });
      _0x186a16.querySelector("[data-clear]").addEventListener("click", () => _0x710ff(_0x186a16));
      _0x186a16.addEventListener("input", () => {
        _0x1be748(_0x186a16);
        _0x57cdc0();
      });
    });
    _0x52651d.querySelectorAll(".name-input").forEach(_0x204b24 => _0x204b24.addEventListener("input", () => {
      const _0x72ea1 = _0x52651d.querySelector(`[data-title="${_0x204b24.dataset.group}"]`);
      _0x72ea1.textContent = _0x204b24.value.trim() || "未填写（点击展开）";
      _0x72ea1.classList.toggle("af-group-empty", !_0x204b24.value.trim());
    }));
    _0x52651d.querySelectorAll(".idcard-input").forEach(_0x111db6 => _0x111db6.addEventListener("input", () => {
      _0x634d8e(_0x111db6, /^\d{17}[\dXx]$/, "身份证号应为 18 位（末位可为 X）", `#af-err-id-${_0x111db6.dataset.group}`);
      _0x111db6.closest(".af-group-card").classList.add("is-open");
    }));
    _0x52651d.querySelectorAll(".phone-input").forEach(_0x3f2e24 => _0x3f2e24.addEventListener("input", () => {
      _0x634d8e(_0x3f2e24, /^1\d{10}$/, "手机号应为 11 位数字", `#af-err-phone-${_0x3f2e24.dataset.group}`);
    }));
    _0x57cdc0();
  }
  function _0x710ff(_0x1537d7) {
    _0x1537d7.querySelectorAll("input").forEach(_0x827834 => {
      _0x827834.value = "";
    });
    _0x1537d7.querySelectorAll(".af-err").forEach(_0x28cc70 => {
      _0x28cc70.textContent = "";
    });
    _0x1537d7.querySelectorAll(".invalid").forEach(_0x1c37d2 => _0x1c37d2.classList.remove("invalid"));
    const _0xd5f16f = _0x1537d7.querySelector(".af-group-title");
    _0xd5f16f.textContent = "未填写（点击展开）";
    _0xd5f16f.classList.add("af-group-empty");
    _0x1537d7.classList.remove("is-filled", "is-open");
    _0x57cdc0();
  }
  function _0x1be748(_0x2b86d8) {
    const _0x4f1c1b = Array.from(_0x2b86d8.querySelectorAll("input")).some(_0x103631 => _0x103631.value.trim() !== "");
    _0x2b86d8.classList.toggle("is-filled", _0x4f1c1b);
  }
  function _0x57cdc0() {
    const _0x33c452 = _0x52651d.querySelector("[data-status]");
    if (!_0x33c452) {
      return;
    }
    const _0x57e29c = Array.from(_0x52651d.querySelectorAll(".name-input")).filter(_0x2d049e => _0x2d049e.value.trim()).length;
    const _0x1fdc7e = _0x52651d.querySelectorAll(".af-group-card").length;
    _0x33c452.textContent = `已填 ${_0x57e29c}/${_0x1fdc7e} 组`;
  }
  function _0x634d8e(_0x555e57, _0x15e5e2, _0x371c99, _0x53611f) {
    const _0x4bb36f = _0x52651d.querySelector(_0x53611f);
    if (_0x555e57.value.trim() && !_0x15e5e2.test(_0x555e57.value.trim())) {
      _0x555e57.classList.add("invalid");
      if (_0x4bb36f) {
        _0x4bb36f.textContent = _0x371c99;
      }
    } else {
      _0x555e57.classList.remove("invalid");
      if (_0x4bb36f) {
        _0x4bb36f.textContent = "";
      }
    }
  }
  function _0x4df45b() {
    const _0x2c5031 = [];
    _0x52651d.querySelectorAll(".af-group-card").forEach(_0x5cc289 => {
      const _0x4098e2 = _0x4876ef => _0x5cc289.querySelector(_0x4876ef).value.trim();
      _0x2c5031.push({
        name: _0x4098e2(".name-input"),
        idCard: _0x4098e2(".idcard-input"),
        phone: _0x4098e2(".phone-input"),
        bankBranch: _0x4098e2(".branch-input"),
        reservationAmount: _0x4098e2(".amount-input"),
        reservationDate: _0x4098e2(".date-input"),
        note: _0x4098e2(".note-input")
      });
    });
    return _0x2c5031;
  }
  function _0x3da1c3() {
    let _0x28ec1d = 0;
    _0x52651d.querySelectorAll(".idcard-input").forEach(_0x426ab6 => {
      if (_0x426ab6.value.trim() && !/^\d{17}[\dXx]$/.test(_0x426ab6.value.trim())) {
        _0x28ec1d++;
      }
    });
    _0x52651d.querySelectorAll(".phone-input").forEach(_0x3f38e1 => {
      if (_0x3f38e1.value.trim() && !/^1\d{10}$/.test(_0x3f38e1.value.trim())) {
        _0x28ec1d++;
      }
    });
    return _0x28ec1d;
  }
  function _0x364096() {
    const _0x133864 = _0x3da1c3();
    _0x3b8524(_0x4df45b());
    _0x490e89();
    try { _afGroupSyncUi(); } catch (_afGsE2) {}
    _0x15802b();
    _0xa0816(_0x133864 ? `已保存，但有 ${_0x133864} 项身份证/手机号格式异常` : "设置已保存", _0x133864 ? "warn" : "ok");
  }
  function _0xc2ee13() {
    const _0x394359 = new Blob([JSON.stringify(_0x3f6c3a, null, 2)], {
      type: "application/json"
    });
    const _0x1787a0 = document.createElement("a");
    _0x1787a0.href = URL.createObjectURL(_0x394359);
    _0x1787a0.download = "纪念币预约数据备份.json";
    _0x1787a0.click();
    setTimeout(() => URL.revokeObjectURL(_0x1787a0.href), 1000);
    _0xa0816("已导出备份文件");
  }
  function _0xcbd67(_0x2574f9) {
    const _0x4c46a0 = _0x2574f9.target.files && _0x2574f9.target.files[0];
    if (!_0x4c46a0) {
      return;
    }
    const _0x5ab982 = new FileReader();
    _0x5ab982.onload = () => {
      try {
        const _0x56da48 = JSON.parse(_0x5ab982.result);
        const _0x1b3456 = Array.isArray(_0x56da48) ? _0x56da48 : _0x56da48.groups;
        if (!Array.isArray(_0x1b3456)) {
          throw new Error("bad format");
        }
        const _0x520813 = _0x1b3456.map(_0x7e44aa => Object.assign({}, _0x1c694d, _0x7e44aa || {})).filter(_0x43e4da => Object.values(_0x43e4da).some(_0x5d2f25 => String(_0x5d2f25 || "").trim() !== "")).slice(0, _0x3d657b.groupCount);
        if (_0x520813.length === 0) {
          _0x520813.push(Object.assign({}, _0x1c694d));
        }
        _0x3b8524(_0x520813);
        _0x52651d.remove();
        _0x1d9fd1();
        _0x490e89();
        _0x22b9ee();
        _0xa0816("导入成功，请核对数据");
      } catch (_0x4fa3a7) {
        _0xa0816("导入失败：备份文件格式不正确", "warn");
      }
      _0x2574f9.target.value = "";
    };
    _0x5ab982.readAsText(_0x4c46a0);
  }
  function _0x22b9ee() {
    if (!_0x52651d) {
      _0x1d9fd1();
    }
    _0x52651d.classList.add("is-open");
  }
  function _0x1a5bc1() {
    if (_0x3f6c3a.groups.length >= _0x3d657b.groupCount) {
      _0xa0816(`最多 ${_0x3d657b.groupCount} 组，如需更多请先删除空分组`, "warn");
      return;
    }
    _0x4df45b();
    _0x3f6c3a.groups.push(Object.assign({}, _0x1c694d));
    _0x260bf7();
    const _0x33f5a9 = _0x52651d.querySelectorAll(".af-group-card");
    const _0x42dc72 = _0x33f5a9[_0x33f5a9.length - 1];
    if (_0x42dc72) {
      _0x42dc72.classList.add("is-open");
    }
    _0x57cdc0();
  }
  function _0x5e5f90(_0x4baa5f) {
    const _0x3f75d4 = _0x52651d.querySelector(`[data-card="${_0x4baa5f}"]`);
    if (!_0x3f75d4) {
      return;
    }
    if (_0x3f6c3a.groups.length <= 1) {
      _0xa0816("至少保留 1 组数据", "warn");
      return;
    }
    _0x4df45b();
    _0x3f6c3a.groups.splice(_0x4baa5f, 1);
    _0x260bf7();
    _0xa0816("已删除该分组");
  }
  function _0x260bf7() {
    _0x52651d.remove();
    _0x52651d = null;
    _0x1d9fd1();
    _0x22b9ee();
  }
  function _0x15802b() {
    if (_0x52651d) {
      _0x52651d.classList.remove("is-open");
    }
  }
  function _0x52c86c() {
    _0x3f6c3a = _0x5ec5ef();
    if (window.top !== window) {
      _0x577214();
      try {
        _0x268ea6();
      } catch (_afErr2) {}
      return;
    }
    _0x230fec();
    _0x1d9fd1();
    _0x570f3f();
    _0x1c53f7(_0xbe21b0);
    _0x268ea6();
    _0x324e65();
    _0x5e8c81();
    try {
      _afAutoGrabInit();
    } catch (_afE91) {}
    document.addEventListener("keydown", _0x4b2271 => {
      if (!_0x52651d) {
        return;
      }
      if (_0x4b2271.key === "Escape") {
        _0x15802b();
      }
      if ((_0x4b2271.ctrlKey || _0x4b2271.metaKey) && _0x4b2271.key === "Enter" && _0x52651d.classList.contains("is-open")) {
        _0x364096();
      }
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x52c86c);
  } else {
    _0x52c86c();
  }
})();

