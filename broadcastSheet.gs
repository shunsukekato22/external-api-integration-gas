function onEditSend(e){
    if(e.range.getSheet().getName() !== '配信' ||e.range.getA1Notation() !== 'B3'||e.value !== 'TRUE'){
        return;
    }

    const sheet = e.range.getSheet();
    const segment = sheet.getRange('B1').getValue();
    const text = sheet.getRange('B2').getValue();

    sendToSegment(segment,text);
    sheet.getRange('B4').setValue('送信処理を実行しました。');

    //チェックをはずす
    sheet.getRange('B3').setValue(false);
}

function setupTrigger(){
    const ledgerId = PropertiesService.getScriptProperties().getProperty('LEDGER_SHEET_ID');
    ScriptApp.newTrigger('onEditSend').forSpreadsheet(SpreadsheetApp.openById(ledgerId)).onEdit().create();
}