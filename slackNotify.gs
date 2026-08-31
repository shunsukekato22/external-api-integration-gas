function slackNotify(){
    
    const webhookUrl = PropertiesService.getScriptProperties().getProperty('SLACK_WEBHOOK_URL');
    const message = geminiApiFetch(); // ← 別の関数を呼び出して、回答を受け取る
    const options = {
        method: 'POST',
        contentType: 'application/json',
        payload: JSON.stringify({text: message}),
        muteHttpExceptions: true
    };

    const response = fetchWithRetry(webhookUrl,options);

    if(response === undefined){
        console.log('リトライしても失敗しました');
        return;
    }
}