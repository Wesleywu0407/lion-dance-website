const site = require('./site.json');

// Existing price-page answers, shared by visible copy and structured data.
module.exports = {
  items: [
    {
      question: '報價需要提供哪些資訊？',
      answer: '請提供活動日期與時段、活動地點、活動類型（開幕、尾牙、廟會等）與預計流程，我們就能快速評估並回覆報價。'
    },
    {
      question: '哪些因素會影響舞獅表演價格？',
      answer: '主要包含演出項目與長度、獅數與人員編制、是否加購戰鼓或電音三太子等節目、場地樓層與動線，以及日期時段（如農曆春節、尾牙季等旺季檔期）。'
    },
    {
      question: '如何最快取得報價？',
      answer: `直接加 LINE（ID：${site.lineId}）並附上活動日期、地點與活動類型，是最快的詢價方式。`
    },
    {
      question: '可以先說預算，再請你們建議節目嗎？',
      answer: '可以。告訴我們預算與活動類型，我們會依獅數、演出長度與加購項目，建議符合預算的組合。'
    },
    {
      question: '外縣市演出價格會不同嗎？',
      answer: '會。南仙從台北出發、全台出團，費用會依活動地區、演出內容、人員配置與交通安排而有所不同。'
    },
    {
      question: '一場舞獅演出大約有幾位人員？',
      answer: '一頭獅由兩人操作，再加上鑼、鼓、鈸樂手，一般舞獅演出約 6 人以上；大型演出、戰鼓或舞龍會安排更多團隊成員，實際編制以報價內容為準。'
    }
  ]
};
