/**
 * 纪念币业务参数对象 (更新中)
 * @author zzb
 * @param {Array} 可选 coinList 默认为全量数据
 * @returns {Coins}
 * @description 极大增加用户篡改数据难度，保障数据安全，同时兼顾写死的性能
 */
function Coins(coinList) {
    var coinListInit = function () {
        var init = [];
        init.push(new Coin(
                "可预约|可查询|可修改|预约进度|兑换进度",
                "201949",
                "2027年贺岁普通纪念币",
                "01",
                "10元|10",
                "10|枚",
                "2026/12/22 22:00:00|2026/12/24 00:00:00",
                "2027/01/05|2027/01/11",
                "images/img/coin201949.jpg",
                "河北、内蒙古、辽宁、吉林、黑龙江、上海、江苏、安徽、福建、江西、河南、湖南、广东、广西、海南、贵州、重庆、青海、宁夏、新疆、大连、厦门、深圳分行"
        ));
        init.push(new Coin(
                "可预约|可查询|可修改|预约进度|兑换进度",
                "201950",
                "2027年贺岁纪念钞",
                "01",
                "20元|20",
                "10|张",
                "2026/12/22 22:30:00|2026/12/24 00:00:00",
                "2027/01/05|2027/01/11",
                "images/img/coin201950.jpg",
                "河北、内蒙古、辽宁、吉林、黑龙江、上海、江苏、安徽、福建、江西、河南、湖南、广东、广西、海南、贵州、重庆、青海、宁夏、新疆、大连、厦门、深圳分行"
        ));
        // ----- 纪念币数据 -----
        return init;
    }

    // ----- 公告相关信息 -----
    this.imgPath = "images/img/coin20220815.png";
    this.notice = "尊敬的客户：<br/>" +
        "<p style='text-indent: 28px;'>" +
        "请务必使用有效期内的第二代居民身份证预约兑换2027年贺岁普通纪念币和纪念钞，并提前将预约设备的系统时间校准为北京时间，以免影响预约。预约期结束后，需经中国人民银行核查，才能确定您的预约是否成功。您可在2026年12月25日24点后，登录我行预约网站查询预约结果。" +
        "</p><p style='text-indent: 28px;'>" + 
        "如您的预约通过核查，则您预约成功，可在兑换期（2027年1月5日—1月11日）任意一天前往预约时登记的营业网点，在网点营业时间内，持本人有效第二代居民身份证原件，携带现金或使用本行手机银行纪念币支付功能办理兑换。" +
        "</p><p style='text-indent: 28px;'>" +
        "如您的预约未通过核查，请您在核实期内（2026年12月26日—12月28日）持本人有效第二代居民身份证原件，前往预约时登记的营业网点，在网点营业时间内办理保留我行兑换资格业务，成功办理后方可于兑换期内在我行办理兑换。"+
        "</p><p style='text-indent: 28px;'>"+
        "如您周末或节假日前往网点办理纪念币业务，请提前与网点确认是否营业，以免带来不便。"+
        "</p>";
    this.reservationEndDate = new Date("2026/12/25");//预约结束24小时后（预约结束一般为后一天0点，日期+1）
    this.noticeEndDate = new Date("2027/01/13");//活动结束24小时后（兑换结束日期+2）
   
   

    // ----- 公告相关信息 -----
    this.coinList = (coinList && coinList.constructor === Array) ? coinList : coinListInit();
    this.getCoin = function (coinNo, batchNo) {
        if (!coinNo || !batchNo) return null;
        var list = this.coinList;
        var i = list.length;
        while (i--) {
            if (list[i].coinNo === coinNo && list[i].batchNo === batchNo) {
                return list[i];
            }
        }
        return null;
    }
    this.getList = function (state) {
        if (!state) return this.coinList;
        return this.coinList.filter(function (coin) {
            return coin.state.split("|").some(function (value) {
                return value === state;
            });
        });
    };
    this.filter = function (state) {
        return new Coins(this.getList(state));
    };
}

/**
 * Coin对象
 * @author zzb
 * @returns {Coin}
 * @description 
 */
function Coin(state, coinNo, name, batchNo, faceValue, maxNum, orderTime, exchangeTime, imgPath, branchList) {
    this.state = state || ""; // 1 可预约 2 可查询 3 可修改 4 预约进度 5 兑换进度 5 问卷调查
    this.coinNo = coinNo || "";
    this.name = name ? name.split("|")[0] : "";
    this.nickname = (name && /\|/.test(name)) ? name.split("|")[1] : this.name
    this.batchNo = batchNo || "";
    this.batchName = { "01": "第一批次", "02": "第二批次", "03": "第三批次" }[this.batchNo] || "";
    this.faceName = faceValue ? faceValue.split("|")[0] : "";
    this.faceValue = faceValue ? faceValue.split("|")[1] : "";
    this.maxNum = maxNum ? maxNum.split("|")[0] : "";
    this.units = maxNum ? maxNum.split("|")[1] : "";
    this.orderBeginDate = orderTime ? new Date(orderTime.split("|")[0]) : ""; // 严格注意参数格式 // 24点非正常格式 ie不会做兼容处理
    this.orderEndDate = orderTime ? new Date(orderTime.split("|")[1]) : "";
    this.exchangeBeginDate = exchangeTime ? new Date(exchangeTime.split("|")[0]) : "";
    this.exchangeEndDate = exchangeTime ? new Date(exchangeTime.split("|")[1]) : "";
    this.imgPath = imgPath || "图片加载失败";
    this.branchList = branchList || "";
}
