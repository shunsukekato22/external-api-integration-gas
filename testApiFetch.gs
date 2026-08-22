function testApiFetch() {
  const response = fetchWithRetry('https://jsonplaceholder.typicode.com/todos/1');
  
  if (response === undefined) {
    console.log('リトライしても失敗しました');
    return;
  }

  const contentText = response.getContentText();
  const data = JSON.parse(contentText);
  console.log(data); // ← 追加：中身が正しく取れているか確認する
}


