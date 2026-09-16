const caseName = "森蘊"
export default {
  caseid: "1b27124e-650f-442e-9526-340f8146e83a", // 測試專案1d2db7f2-157b-4a33-acbc-f4abfde91846
    address1: "接待中心",//按鈕區的--- 如空白會只呈現地址
    address2: "接待中心",//map點下確認的--- 如空白會顯示"導航地址"
    address: "新竹市埔頂路125號旁",
    googleSrc: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3622.0057977027254!2d121.00936399999998!3d24.795254999999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjTCsDQ3JzQyLjkiTiAxMjHCsDAwJzMzLjciRQ!5e0!3m2!1szh-TW!2stw!4v1776936340799!5m2!1szh-TW!2stw",
    googleLink: "https://maps.app.goo.gl/npq1JaKkDg6pwvE17",
    phone: "03-5717088",
    fbLink: "https://www.facebook.com/61588073453303/",
    fbMessage: "https://m.me/61588073453303/",
   // line: "https://lin.ee/VOzO2Sx",
    caseName: caseName,
    houseInfos: [
        /*
        ["空間設計", "相即空間設計"],
        ["企劃銷售", "低碳健康樂活行銷"],
        ["建照號碼", "(111)桃市都建執照字第會德00701-02號"],
        ["經紀人", "(91)北市經證字第00692號 陳子瑞"], 
        ["建築設計", "弘憲聯合建築師事務所"],
        ["使照號碼", "王朝雍建築師事務所"],
        ["行銷企劃", "自售"],

        <iframe src="" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        */
    ],
     gtmCode: ["GTM-TTK6WW52"], // 可放置多個
    recaptcha_site_key_v2: "6LdbrqAmAAAAAPj2D_6cBbflea1livK9Uud4FGmN", //主3
    //recaptcha_site_key_v2: "6Lep-78UAAAAAMaZLtddpvpixEb8cqu7v7758gLz", //主1
    //recaptcha_site_key_v2: "6LfGUjEaAAAAANYvhZQx5imGm23pRt0V-rOvkpNC", //主2
    recaptcha_site_key: "6Lck-L8UAAAAABxfvNA1NJuBrdl3iLFc3GkudC8s", // recaptcha v3
    recaptcha_user_token: "6Lck-L8UAAAAAIcvenwGDl8_Q1tKbrEYsKuriePa",
    order: {
        title: "我要預約",
      //  subTitle: "歡迎預約，將有專人與您聯絡，我們將竭誠為您服務",
    },
  // 控制表單欄位
  //性別
  formConfig: {
    gender: {
      enabled: true,     // ✅ 控制顯示 / 隱藏
      required: false    // ✅ 是否必填（通常不會必填）
    }
  },
  //各種欄位
    selectFields: {
line: {
    title: "LINE ID",
    type: "input",
    hold: "請填寫LINE ID",
    // option: ["上午", "下午", "晚上", "全天"],
    required: false,
    apiB: "budget" // B API 對應欄位
  },
    room_type: {
      title: "需求房型",
      type: "select",
      hold: "請選擇房型",
          option: ["兩房","三房","四房"],
      required: false,
      //apiB: "room_type" // B API 對應欄位
    },
    },
  //縣市地區
  locationConfig: {
  city: {
    enabled: true,
    required: false
  },
  area: {
    enabled: true,     // ⚠️ 不能單獨 true
    required: false
  }
},

    navList: [
        {
            name: "運樞紐動能",
            target: ".s2",
            offset: "0",
            offsetmo: "0",
        },
        {
            name: "孕永續基因",
            target: ".s5",
            offset: "0",
            offsetmo: "0",
        },
        {
            name: "醞智感生活",
            target: ".s6",
            offset: "0",
            offsetmo: "0",
        },
        {
            name: "藴未來之境",
            target: ".s7",
            offset: "0",
            offsetmo: "0",
        },
        {
            name: "韻美學共生",
            target: ".s8",
            offset: "0",
            offsetmo: "0",
        }
    ],
}