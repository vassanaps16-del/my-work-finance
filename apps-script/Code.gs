const SPREADSHEET_URL = 'https://docs.google.com/spreadsheets/d/1UTk1r80irLqhNxBssqJSQofbzrPbP8RRHorqWbB14iw/edit?usp=sharing';

function doGet() {
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('Dashboard สรุปผลสำรวจป้ายร้านค้า')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}
