import { GoogleSpreadsheet } from 'google-spreadsheet';
import credentials from '@/credentials.json' with { type: 'json' };

// Google Sheets Configuration
const SPREADSHEET_ID = '1Ww1ZSiD9vOTzgNWLb-MbD_3iThsKg-ZGBx9yniwLy3g';
const SHEET_NAME = 'Log_Tugasan';

// Initialize Google Spreadsheet
const doc = new GoogleSpreadsheet(SPREADSHEET_ID);

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle OPTIONS preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    // Authenticate with service account
    await doc.useServiceAccountAuth(credentials);

    // Load document metadata
    await doc.loadInfo();

    // Get the worksheet
    const sheet = doc.sheetsByTitle[SHEET_NAME];
    if (!sheet) {
      throw new Error(`Sheet "${SHEET_NAME}" not found`);
    }

    // Parse request body
    const { nama, gred, pos, role, catatan } = req.body;

    // Validate required fields
    if (!nama || !gred || !pos || !role) {
      return res.status(400).json({
        error: 'Missing required fields: nama, gred, pos, role are required'
      });
    }

    // Prepare row data
    const timestamp = new Date();
    const rowData = [
      timestamp,
      nama,
      pos,
      role,
      catatan || ''
    ];

    // Append row to sheet
    await sheet.addRow({
      Timestamp: timestamp,
      Nama: nama,
      Posisi: pos,
      Jenis_Tugas: role,
      Catatan_Tugas: catatan || ''
    });

    return res.status(200).json({
      success: true,
      message: 'Attendance recorded successfully',
      data: {
        nama,
        gred,
        pos,
        role,
        catatan: catatan || null,
        timestamp: timestamp.toISOString()
      }
    });

  } catch (error) {
    console.error('Error saving attendance:', error);
    return res.status(500).json({
      error: 'Failed to save attendance',
      details: error.message
    });
  }
}
