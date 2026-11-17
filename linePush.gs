function linePush(){
    const userId = PropertiesService.getScriptProperties().getProperty('LINE_USER_ID');
    const accessToken = PropertiesService.getScriptProperties().getProperty('LINE_CHANNEL_ACCESS_TOKEN');

    const url = 'https://api.line.me/v2/bot/message/push';

    const options = {
        method: 'POST',
        contentType: 'application/json',
        headers: {Authorization: `Bearer ${accessToken}`},
        payload: JSON.stringify({to: userId, messages:  [{ type: "text", text: "テスト送信です。" }]}),
        muteHttpExceptions: true,
    };


    const response = fetchWithRetry(url,options);

    if (response === undefined) {
    console.log('リトライしても失敗しました');
    return;
    }

    console.log('成功しました。');
    
}

