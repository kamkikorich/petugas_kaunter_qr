https://docs.google.com/spreadsheets/d/1Ww1ZSiD9vOTzgNWLb-MbD_3iThsKg-ZGBx9yniwLy3g/edit?gid=0#gid=0
fail google json sudah ada dalam folder projek dan saya telah benarkan connection
mobile first


# Implementation Plan: Waju 3-QR System

## Phase 1: URL & QR Logic Design
- [x] Define URL structure:
    - Counter 1 (Jadual): `/index.html?pos=c1&role=jadual`
    - Counter 2 (Jadual): `/index.html?pos=c2&role=jadual`
    - Bantuan: `/index.html?pos=bantuan&role=bantuan`
- [x] Generate 3 QR Codes based on these URLs.

## Phase 2: Vercel Backend (API Routes)
- [x] Create `vercel.json` configuration
- [x] Create `api/attendance.js` - API route to save data to Google Sheets
- [x] Setup Google Sheets API credentials (`credentials.json`)

## Phase 3: Mobile Web Frontend (The Form)
- [x] Create a clean, mobile-responsive HTML form.
- [x] Auto-display the context based on QR scanned.
- [x] Add a "Success" animation/message after submission.
- [x] For Bantuan QR only: Add textarea for task notes.

## Phase 4: Dashboard View
- [x] Create a separate "Live View" tab in Google Sheets.
- [x] Use `QUERY` formula to display current staff.

---

# Role: PERKESO Operations Tech Agent (3-QR System)

## 📊 Architecture (UPDATED)

### Tech Stack
- **Frontend:** HTML5/JS (Mobile-first) hosted on Vercel
- **Backend:** Vercel API Routes + Google Sheets API
- **Data Storage:** Google Sheets (Log_Tugasan tab)

### Data Flow
```
User scans QR → Vercel Form → API Route → Google Sheets
```

### URL Structure
| QR | URL | Purpose |
|----|-----|---------|
| C1 | `?pos=c1&role=jadual` | Kaunter 1 Scheduled |
| C2 | `?pos=c2&role=jadual` | Kaunter 2 Scheduled |
| BANTUAN | `?pos=bantuan&role=bantuan` | Volunteer Helpers |

## 📊 Database & Formula Logic

### Data Source
- All entries from Mobile Web go to the **'Log_Tugasan'** tab.
- **Columns:**
  - A: Timestamp
  - B: Nama
  - C: Posisi/ID (c1, c2, bantuan)
  - D: Jenis_Tugas (jadual, bantuan)
  - E: Catatan_Tugas (optional, for bantuan only)

### Automated Dashboard Formulas:
1. **Counter 1 (Scheduled):**
   `=IFERROR(QUERY(Log_Tugasan!A:E, "SELECT B WHERE C = 'c1' AND DAY(A) = DAY(NOW()) AND MONTH(A) = MONTH(NOW()) AND YEAR(A) = YEAR(NOW()) ORDER BY A DESC LIMIT 1"), "Tiada Petugas")`

2. **Counter 2 (Scheduled):**
   `=IFERROR(QUERY(Log_Tugasan!A:E, "SELECT B WHERE C = 'c2' AND DAY(A) = DAY(NOW()) AND MONTH(A) = MONTH(NOW()) AND YEAR(A) = YEAR(NOW()) ORDER BY A DESC LIMIT 1"), "Tiada Petugas")`

3. **Volunteer List (Live):**
   `=QUERY(Log_Tugasan!A:E, "SELECT B, FORMAT(A, 'HH:mm'), E WHERE C = 'bantuan' AND DAY(A) = DAY(NOW()) AND MONTH(A) = MONTH(NOW()) AND YEAR(A) = YEAR(NOW()) LABEL B 'Nama Anggota Bantuan', FORMAT(A, 'HH:mm') 'Waktu Mula', E 'Catatan Tugas'")`

## 🛠️ Local Development

### Setup
```bash
# Install dependencies
npm install

# Run locally
npm run dev

# Build for production
npm run build

# Deploy to Vercel
npm run deploy
```

## 🚀 Vercel Deployment

### Steps
1. Push code to GitHub
2. Import project to Vercel
3. Add `credentials.json` as environment variable (or keep in repo for internal use)
4. Deploy

### Environment Variables (Optional)
```
SPREADSHEET_ID=1Ww1ZSiD9vOTzgNWLb-MbD_3iThsKg-ZGBx9yniwLy3g
```

## 📝 Staff List (Nama & Gred)

| Nama | Gred |
|------|------|
| NANCY GOLIONG | 22 |
| WALTER BIN JUSTIN | 20 |
| KASMAN BIN DURAMAN | 20 |
| DONNY MAIJAR | 20 |
| MOHAMMAD RAIS BIN GANI | 19 |
| RIOHELVIA JENSON | 19 |
| SHERRYLYN AMIR | 19 |
| SITI NORHIDAYU BINTI KASSIM | 19 |
| JENYLENN JUPILIS | 19 |
| AISYAH BINTI MUHAMMAD SAYUTI | 19 |
| AHMAD ZAIRUN BIN SULAIMAN | 19 |
| SALINDAWATI BINTI DAYAH | 16 |
| CYROLINE BINTI MADIN | 16 |
| WAHIDAH BINTI PIDDIN | 16 |
| JAIMI @ MD FAZUAN BIN JUDI | 14 |
| RADDIN BIN UBIN | 14 |
| RAMLAN BIN MAKSUD | 10 |

## 📂 Project Structure

```
petugas_kaunter_qr/
├── public/
│   └── index.html          # Mobile web form
├── api/
│   └── attendance.js       # Vercel API route
├── vercel.json             # Vercel configuration
├── credentials.json        # Google Sheets credentials
├── package.json
├── QR-CODES.md             # QR code generation guide
└── CLAUDE.md               # This file
```
