# Implementation Plan: Waju 3-QR System

## Phase 1: URL & QR Logic Design
- [ ] Define URL structure:
    - Counter 1: `https://script.google.com/.../exec?pos=c1&role=jadual`
    - Counter 2: `https://script.google.com/.../exec?pos=c2&role=jadual`
    - Bantuan: `https://script.google.com/.../exec?pos=bantuan&role=bantuan`
- [ ] Generate 3 QR Codes based on these URLs.

## Phase 2: Google Sheets & GAS Backend
- [ ] Prepare Google Sheets with columns: `Timestamp`, `Nama`, `Posisi`, `Jenis_Tugas`.
- [ ] Develop `doGet(e)` function in Apps Script to:
    - Detect `pos` and `role` from the URL.
    - Serve the HTML form with pre-filled context (e.g., "Anda sedang mendaftar untuk Bantuan").
- [ ] Develop `doPost(e)` to save the submitted name and metadata.

## Phase 3: Mobile Web Frontend (The Form)
- [ ] Create a clean, mobile-responsive HTML form.
- [ ] Auto-display the context based on QR scanned (e.g., "Log Masuk: Kaunter 1").
- [ ] Add a "Success" animation/message after submission.

## Phase 4: Dashboard View
- [ ] Create a separate "Live View" tab in Google Sheets.
- [ ] Use `QUERY` formula to display:
    - **Current Scheduled:** Names logged at C1 and C2 for today.
    - **Current Helpers:** Names logged as "Bantuan" who haven't "checked out" (optional) or all for the session.