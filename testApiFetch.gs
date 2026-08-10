function testApiFetch() {
  const response = UrlFetchApp.fetch('https://jsonplaceholder.typicode.com/todos/1');
  const statusCode = response.getResponseCode();

  if (statusCode >299 || statusCode < 200) {
    console.log('リクエスト失敗: ' + statusCode); // 本番ではMailAppに差し替える
    return;
  }

  const contentText = response.getContentText();
  const data = JSON.parse(contentText);
  console.log(data); // ← 追加：中身が正しく取れているか確認する
}


