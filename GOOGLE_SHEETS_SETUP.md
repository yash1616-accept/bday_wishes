# Receive RSVPs & Wishes on Your Phone (2 Free Options)

You can use **either** or **both** options below in `src/data/eventConfig.js`.

---

## Option 1: Direct WhatsApp RSVP to Your Phone (30 Seconds)

Open `src/data/eventConfig.js` and add your WhatsApp number with country code `91`:

```js
hostWhatsAppNumber: '919820012345',
```

When a guest submits the RSVP form, a green **"Send RSVP on WhatsApp to Hosts"** button appears with their Name, Attending status, Guest count, and Wish pre-filled so they can send it straight to your WhatsApp in one tap.

---

## Option 2: Live Google Sheet + Phone Notifications (Best for Tracking All Guests)

Every RSVP and Wish appears live in the **Google Sheets mobile app** on your phone AND syncs across all guests' phones on the Wishes Wall.

1. Create a new Google Sheet (e.g. **Shivansh 1st Birthday RSVPs**).
2. In row 1, add headers: `id | name | attending | guests | wish | cheers | createdAt`
3. Click **Extensions → Apps Script**, replace the code with:

```javascript
function getSheet() {
  return SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
}

function readWishes(sheet) {
  const rows = sheet.getDataRange().getValues();
  if (rows.length <= 1) return [];
  return rows.slice(1).reverse().map((r) => ({
    id: String(r[0]),
    name: String(r[1]),
    attending: String(r[2]),
    guests: Number(r[3]) || 0,
    wish: String(r[4]),
    cheers: Number(r[5]) || 0,
    createdAt: String(r[6]),
  }));
}

function doGet() {
  const wishes = readWishes(getSheet());
  return ContentService.createTextOutput(JSON.stringify({ wishes }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const payload = JSON.parse(e.postData.contents);
  const sheet = getSheet();

  if (payload.action === 'add' && payload.entry) {
    const x = payload.entry;
    sheet.appendRow([x.id, x.name, x.attending, x.guests, x.wish, x.cheers || 0, x.createdAt]);
  } else if (payload.action === 'cheer' && payload.id) {
    const rows = sheet.getDataRange().getValues();
    for (let i = 1; i < rows.length; i++) {
      if (String(rows[i][0]) === String(payload.id)) {
        sheet.getRange(i + 1, 6).setValue((Number(rows[i][5]) || 0) + 1);
        break;
      }
    }
  }

  const wishes = readWishes(sheet);
  return ContentService.createTextOutput(JSON.stringify({ wishes }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

4. Click **Deploy → New deployment → Web app**:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
5. Copy the Web App URL and paste it into `src/data/eventConfig.js`:

```js
googleSheetEndpoint: 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec',
```

6. For instant email/phone alerts on every new RSVP, in Google Sheets click **Tools → Notification settings → Edit notifications → "A user submits a form / Any changes are made" → "Notify me right away"**.
