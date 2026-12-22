// 落地頁常見問題：畫面與 FAQPage 結構化資料共用同一份。
// 答案只使用站上既有的事實（faq.json、聯絡頁、報價指南），改規則時請一起更新。
const Q = {
  region: { question: '可以到台北以外的縣市演出嗎？', answer: '可以。南仙以台北為據點，全台都能出團。費用會依活動地區、演出內容、人員配置與交通安排而不同，提供活動地點即可一併估價。' },
  price: { question: '費用大概怎麼算？', answer: '主要看演出項目與長度、獅數與人員編制、場地動線、活動地區與日期。提供活動日期、地點與類型就能開始估價；也可以先說預算，我們再建議合適的組合。' },
  redPacket: { question: '一定要準備紅包給祥獅嗎？', answer: '不一定。部分開幕、開工或喜慶活動會準備吉祥紅包，象徵好運與喜氣，可依活動形式與習俗安排，我們會在演出前說明流程。' },
  length: { question: '一場表演大約多長時間？', answer: '常見演出長度約十五至三十分鐘，包含開場、主秀、互動與收勢，也可以依活動流程調整成精簡開場，或加入戰鼓、藝陣的完整版本。' },
  people: { question: '表演團隊大約有幾位？', answer: '一般舞獅演出約 6 人以上，大型演出、戰鼓或舞龍則會安排更多團隊成員，實際人數依演出內容與場地決定。' },
  eyes: { question: '點睛儀式由誰來點？', answer: '通常由主辦方的重要人物或主禮嘉賓主持，以硃砂為獅頭點睛，象徵獅子甦醒並正式揭開序幕。' },
  rehearsal: { question: '可以提前場勘或彩排嗎？', answer: '可以依場地與流程需求提前安排。場地動線特殊、流程較長或需要配合燈光音響時，建議提前確認。' },
  unsure: { question: '還不確定要哪一種演出，也可以先問嗎？', answer: '可以。先告訴我們活動日期、地點與類型，我們會依場地與預算建議舞獅、舞龍、戰鼓或綜合演出。' }
};

const pick = (...keys) => ({ items: keys.map((key) => Q[key]) });

module.exports = {
  'opening-lion-dance': pick('price', 'eyes', 'redPacket', 'region'),
  'company-event-lion-dance': pick('price', 'people', 'unsure', 'region'),
  'year-end-party-lion-dance': pick('price', 'rehearsal', 'redPacket', 'region'),
  'lion-dance-performance': pick('price', 'eyes', 'unsure', 'region'),
  'dragon-lion-dance-performance': pick('people', 'rehearsal', 'unsure', 'region'),
  'new-year-lion-dance': pick('price', 'length', 'redPacket', 'region'),
  'groundbreaking-lion-dance': pick('price', 'length', 'people', 'region'),
  home: pick('price', 'length', 'region', 'unsure')
};
