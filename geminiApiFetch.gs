function geminiApiFetch() {
    const temperature = testWeatherFetch(); 
    
    const model = PropertiesService.getScriptProperties().getProperty('GEMINI_MODEL');
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
    const apiKey = PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY');


    const options = {
        method: 'POST',
        contentType: 'application/json',
        headers: {'x-goog-api-key': apiKey},
        payload: JSON.stringify({ contents: [ { parts: [ { text: `気温${temperature}度の時、外出時の服装のアドバイスを一言で。` } ] } ] }),
        muteHttpExceptions: true
    };

    const response = fetchWithRetry(url, options);

    if (response === undefined) {
    console.log('リトライしても失敗しました');
    return;
    }

    
    const data = JSON.parse(response.getContentText());
    const text = data.candidates[0].content.parts[0].text;

    console.log(text); // ← 追加：中身が正しく取れているか確認する
    return text;
}




