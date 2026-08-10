function testWeatherFetch() {
  const response = UrlFetchApp.fetch('https://api.open-meteo.com/v1/forecast?latitude=38.24&longitude=140.36&current_weather=true');
  const statusCode = response.getResponseCode();

  if (statusCode >299 || statusCode < 200) {
    console.log('リクエスト失敗: ' + statusCode); // 本番ではMailAppに差し替える
    return;
  }

  const contentText = response.getContentText();
  const data = JSON.parse(contentText);
  console.log(data); // ← 追加：中身が正しく取れているか確認する
  console.log(data.current_weather.temperature);
    return data.current_weather.temperature;

}



