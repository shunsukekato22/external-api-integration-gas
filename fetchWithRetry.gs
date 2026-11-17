function fetchWithRetry(url,options) {
  // 最大3回まで試すループ
  for (let i = 0; i < 3; i++) {

    const response = UrlFetchApp.fetch(url, options);// 1 リクエストを送る

    const statusCode = response.getResponseCode();// 2 ステータスコードを取得する

    if(statusCode >= 200 && statusCode <=299 ) {// 3 成功（200〜299）なら、ここでループを抜ける
        return response;
    }

    console.log(`失敗: ステータス ${statusCode} / ${response.getContentText()}`);

    if(statusCode >= 500 &&  statusCode <= 599 || statusCode === 429){// 4 リトライすべき失敗（500番台 または 429）なら、

      Utilities.sleep(1000);//    少し待ってから、次の周回（i+1回目）へ進む
    }else {

      break;// 5 リトライしても無駄な失敗（それ以外の4xxなど）なら、
            //    ここでループを諦めて抜ける（3 とは違う出口）
    } 
    
    //※呼び出し元で
    // ループを抜けた後：3で抜けたのか、5で抜けたのかを見分けて、
    // 成功していれば中身を使う、失敗していれば通知する
  }
}