function doPost(e) {
    const body = JSON.parse(e.postData.contents);
    
    const sheet = getLedgerSheet();

    body.events.forEach((event) => {   // event には、events の1件分が入る
        
        let ids=[];

        if(sheet.getLastRow() >= 2 ){
            ids = sheet.getRange(2,2,sheet.getLastRow()-1,1).getValues().flat();
        };

        if (ids.indexOf(event.source.userId) === -1) {
        sheet.appendRow([new Date(), event.source.userId, event.type]);
        };
    });
  
    
    return ContentService.createTextOutput('ok');

};



function getLedgerSheet(){
    const ledgerId = PropertiesService.getScriptProperties().getProperty('LEDGER_SHEET_ID');
    const sheet = SpreadsheetApp.openById(ledgerId).getSheetByName('台帳');

    return sheet;
};



function sendToSegment(segment,text){
    const sheet = getLedgerSheet();

    if(sheet.getLastRow() <= 1){
        return;
    }

    const rows = sheet.getRange(2,1,sheet.getLastRow()-1,4).getValues();

    rows.forEach((row)=>{
        if(row[3] === segment){
            linePush(row[1],text);
        }

    })
}


function testSendToSegment(){
    sendToSegment('買主','テストです。');
}