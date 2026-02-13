# Waju 3-QR System - Setup Guide

## Fail Structure

```
petugas_kaunter_qr/
├── public/
│   └── index.html          # Mobile web form
├── code.gs                 # Google Apps Script backend
├── CLAUDE.md               # Project documentation
├── planning.md             # Implementation plan
└── SETUP.md                # This file
```

## Deployment Steps

### 1. Google Apps Script Backend

1. Buka [Google Apps Script](https://script.google.com)
2. Create new project
3. Copy contents from `code.gs` ke script editor
4. Update `SPREADSHEET_URL` dengan URL spreadsheet anda

### 2. Deploy Web App

1. Click **Deploy** > **New deployment**
2. Select type: **Web app**
3. Configure:
   - Description: `Waju 3-QR v1.0`
   - Execute as: `Me`
   - Who has access: `Anyone`
4. Click **Deploy**
5. Copy the **Web app URL** (contoh: `https://script.google.com/macros/s/XXX/exec`)

### 3. Update HTML Form

1. Open `public/index.html`
2. Replace `<GAS_URL>` di line 420 dengan URL dari step 2

### 4. Test Locally (Optional)

```bash
npx serve public
```

Then open: `http://localhost:3000/index.html?pos=c1&role=jadual`

## QR Code Generation

### QR 1 - Counter 1 (Jadual)
```
https://script.google.com/macros/s/XXX/exec?pos=c1&role=jadual
```

### QR 2 - Counter 2 (Jadual)
```
https://script.google.com/macros/s/XXX/exec?pos=c2&role=jadual
```

### QR 3 - Bantuan (Helpers)
```
https://script.google.com/macrokes/s/XXX/exec?pos=bantuan&role=bantuan
```

Use any QR generator (e.g., [QR Code Generator](https://www.qr-code-generator.com/))

## Spreadsheet Setup

### Tab: Log_Tugasan
Columns (A-E):
| Timestamp | Nama | Posisi | Jenis_Tugas | Catatan_Tugas |
|-----------|------|--------|-------------|---------------|
| Auto | User input | c1/c2/bantuan | jadual/bantuan | Optional |

### Tab: Dashboard (Create new tab)
Use these formulas:

**Counter 1 (Scheduled):**
```
=IFERROR(QUERY(Log_Tugasan!A:E, "SELECT B WHERE C = 'c1' AND DAY(A) = DAY(NOW()) AND MONTH(A) = MONTH(NOW()) AND YEAR(A) = YEAR(NOW()) ORDER BY A DESC LIMIT 1"), "Tiada Petugas")
```

**Counter 2 (Scheduled):**
```
=IFERROR(QUERY(Log_Tugasan!A:E, "SELECT B WHERE C = 'c2' AND DAY(A) = DAY(NOW()) AND MONTH(A) = MONTH(NOW()) AND YEAR(A) = YEAR(NOW()) ORDER BY A DESC LIMIT 1"), "Tiada Petugas")
```

**Volunteer List (Live):**
```
=QUERY(Log_Tugasan!A:E, "SELECT B, FORMAT(A, 'HH:mm'), E WHERE C = 'bantuan' AND DAY(A) = DAY(NOW()) AND MONTH(A) = MONTH(NOW()) AND YEAR(A) = YEAR(NOW()) LABEL B 'Nama Anggota Bantuan', FORMAT(A, 'HH:mm') 'Waktu Mula', E 'Catatan Tugas'")
```

## Testing Checklist

- [ ] QR1 (c1) shows "Kaunter 1 - Jadual" badge
- [ ] QR2 (c2) shows "Kaunter 2 - Jadual" badge
- [ ] QR3 (bantuan) shows green "Bantuan" badge + notes textarea
- [ ] Auto-fill staff name when gred matches
- [ ] Success modal appears after submission
- [ ] Data saved to Log_Tugasan tab

## Staff List (Auto-fill reference)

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
