function geminiApiFetch() {
    const temperature = testWeatherFetch(); 
    
    const url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent';
    const apiKey = PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY');


    const options = {
        method: 'POST',
        contentType: 'application/json',
        headers: {'x-goog-api-key': apiKey},
        payload: JSON.stringify({ contents: [ { parts: [ { text: `気温${temperature}度の時、外出時の服装のアドバイスを一言で。` } ] } ] }),
        muteHttpExceptions: true
    };

    const response = UrlFetchApp.fetch(url, options);
    const statusCode = response.getResponseCode();

    if (statusCode >299 || statusCode < 200) {
        console.log('リクエスト失敗: ' + statusCode);
        return;
    }

    
    const data = JSON.parse(response.getContentText());
    const text = data.candidates[0].content.parts[0].text;

    console.log(text); // ← 追加：中身が正しく取れているか確認する

}




