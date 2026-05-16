# Google Sheets Integration Setup

## Step 1: Create Google Sheet

1. Create a new Google Sheet named "Contact Form Responses"
2. Add headers in row 1:
   - Timestamp | Name | Email | Company | Service | Budget | Timeline | Message

## Step 2: Create Google Apps Script

1. In your Google Sheet, go to **Extensions → Apps Script**
2. Delete any existing code and paste this:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  
  try {
    const data = JSON.parse(e.postData.contents);
    
    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.name || '',
      data.email || '',
      data.company || '',
      data.service || '',
      data.budget || '',
      data.timeline || '',
      data.message || ''
    ]);
    
    return ContentService
      .createTextOutput(JSON.stringify({ 'result': 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ 'result': 'error', 'error': error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Allow GET for testing
function doGet(e) {
  return ContentService
    .createTextOutput("Contact form API is running")
    .setMimeType(ContentService.MimeType.TEXT);
}
```

3. Click **Save** (Ctrl+S)
4. Click **Deploy → New deployment**
5. Click **Select type → Web app**
6. Configure:
   - **Description**: Contact Form API
   - **Execute as**: Me
   - **Who has access**: Anyone
7. Click **Deploy**
8. Copy the **Web app URL**

## Step 3: Add to Environment

Create `.env.local` in the project root:

```
GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```

Replace `YOUR_SCRIPT_ID` with the actual URL from Step 2.

## Step 4: Test

1. Start the dev server: `npm run dev`
2. Submit the contact form
3. Check your Google Sheet for the new entry

## Optional: Add Email Notifications

Add this function to the Apps Script to receive email alerts:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = JSON.parse(e.postData.contents);
  
  sheet.appendRow([
    data.timestamp || new Date().toISOString(),
    data.name || '',
    data.email || '',
    data.company || '',
    data.service || '',
    data.budget || '',
    data.timeline || '',
    data.message || ''
  ]);
  
  // Send email notification
  MailApp.sendEmail({
    to: 'your-email@domain.com',
    subject: 'New Contact Form Submission',
    htmlBody: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Company:</strong> ${data.company || 'N/A'}</p>
      <p><strong>Service:</strong> ${data.service || 'N/A'}</p>
      <p><strong>Message:</strong></p>
      <p>${data.message}</p>
    `
  });
  
  return ContentService
    .createTextOutput(JSON.stringify({ 'result': 'success' }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

Make sure the Apps Script has permission to send emails (grant when prompted during deployment).