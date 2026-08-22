function testWeatherFetch() {
  const response = fetchWithRetry('https://api.open-meteo.com/v1/forecast?latitude=38.24&longitude=140.36&current_weather=true');

  if (response === undefined) {
    console.log('リトライしても失敗しました');
    return;
  }

  const contentText = response.getContentText();
  const data = JSON.parse(contentText);
  console.log(data); // ← 追加：中身が正しく取れているか確認する
  console.log(data.current_weather.temperature);
    return data.current_weather.temperature;

}



