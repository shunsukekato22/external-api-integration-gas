function fetchWithRetry(url) {
  // 最大3回まで試すループ
  for (let i = 0; i < 3; i++) {

    const response = UrlFetchApp.fetch(url, options);// ①リクエストを送る

    const statusCode = response.getResponseCode();// ②ステータスコードを取得する

    if(statusCode >= 200 && statusCosw <=299 ) {// ③成功（200〜299）なら、ここでループを抜ける
        return 

    // ④リトライすべき失敗（500番台 または 429）なら、
    //    少し待ってから、次の周回（i+1回目）へ進む

    // ⑤リトライしても無駄な失敗（それ以外の4xxなど）なら、
    //    ここでループを諦めて抜ける（③とは違う出口）


  // ループを抜けた後：③で抜けたのか、⑤で抜けたのかを見分けて、
  // 成功していれば中身を使う、失敗していれば通知する
}