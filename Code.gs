function doGet(e) {
  const params = e.parameter;
  const action = params.action;
  
  if (action === 'get_rsvps') {
    return getRSVPs();
  }
  
  return ContentService.createTextOutput("InvitaMu RSVP API is running.");
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    
    // Security: Validate token
    const VALID_TOKEN = "GANTI_DENGAN_TOKEN_RAHASIA_ANDA"; // ⚠️ Ganti dengan token unik milik Anda sendiri!
    if (!data.token || data.token !== VALID_TOKEN) {
      return ContentService.createTextOutput(JSON.stringify({ 
        status: 'error', 
        message: 'Unauthorized: Invalid token' 
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName('RSVP');
    
    if (!sheet) {
      sheet = ss.insertSheet('RSVP');
      sheet.appendRow(['Timestamp', 'Nama', 'Kehadiran', 'Pesan', 'IP Address']);
    }
    
    sheet.appendRow([
      new Date(),
      data.name,
      data.attendance,
      data.message,
      data.ip || ''
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function getRSVPs() {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName('RSVP');
    
    if (!sheet) return ContentService.createTextOutput(JSON.stringify([])).setMimeType(ContentService.MimeType.JSON);
    
    const rows = sheet.getDataRange().getValues();
    const headers = rows.shift(); // Remove header
    
    // Map rows to objects
    const rsvps = rows.map(row => ({
      timestamp: row[0],
      name: row[1],
      attendance: row[2],
      message: row[3]
    }));
    
    // Filter for those with messages and sort by newest first
    const validRsvps = rsvps
      .filter(r => r.message && String(r.message).trim().length > 0)
      .reverse(); // Newest first
      
    return ContentService.createTextOutput(JSON.stringify(validRsvps))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

