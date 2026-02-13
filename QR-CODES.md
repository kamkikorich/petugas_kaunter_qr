# QR Code Generation Guide

## URLs for QR Codes

Replace `<YOUR_VERCEL_URL>` dengan URL Vercel anda selepas deployment.

### QR 1: Kaunter 1 (Jadual)
```
https://<YOUR_VERCEL_URL>/index.html?pos=c1&role=jadual
```
**用途:** Petugas Kaunter 1 scan untuk log masuk bertugas

### QR 2: Kaunter 2 (Jadual)
```
https://<YOUR_VERCEL_URL>/index.html?pos=c2&role=jadual
```
**用途:** Petugas Kaunter 2 scan untuk log masuk bertugas

### QR 3: Bantuan (Helpers)
```
https://<YOUR_VERCEL_URL>/index.html?pos=bantuan&role=bantuan
```
**用途:** Petugas bantuan scan dan masukkan catatan tugas

---

## Cara Generate QR Code

### Online Generator (Mudah)
1. Buka [QRCode Monkey](https://www.qrcode-monkey.com/)
2. Pilih "Text/URL"
3. Paste URL di atas
4. Download QR Code

### Menggunakan Vercel URL
1. Deploy ke Vercel: `vercel deploy`
2. Copy URL yang diberikan (contoh: `https://petugas-kaunter-qr.vercel.app`)
3. Gantikan `<YOUR_VERCEL_URL>` dengan URL tersebut

---

## Sample QR Code Images

Gunakan link ini untuk generate QR code secara automatik:

| QR | Type | URL |
|----|------|-----|
| QR1 | Kaunter 1 | `?pos=c1&role=jadual` |
| QR2 | Kaunter 2 | `?pos=c2&role=jadual` |
| QR3 | Bantuan | `?pos=bantuan&role=bantuan` |

---

## Notes
- Pastikan URL case-sensitive: `pos=c1` bukan `pos=C1`
- URL parameter mesti sama: `?pos=c1&role=jadual`
- Untuk testing lokal: `http://localhost:3000/index.html?pos=c1&role=jadual`
