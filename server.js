require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const path    = require('path');

const app = express();

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({ origin: '*', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Serve Frontend ───────────────────────────────────────────────────────────
// The backend serves all HTML files from the frontend folder
// So http://localhost:5000 opens index.html automatically
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// ─── API Routes ───────────────────────────────────────────────────────────────
app.use('/api/auth',         require('./routes/auth'));
app.use('/api/appointments', require('./routes/appointments'));
app.use('/api/doctors',      require('./routes/doctors'));
app.use('/api/feedback',     require('./routes/feedback'));
app.use('/api/admin',        require('./routes/admin'));
app.use('/api/status',       require('./routes/status'));
app.use('/api/messages',     require('./routes/messages'));

// ─── Health Check ─────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'MediCare API is running ✅', time: new Date() });
});

// ─── Fallback → serve index.html for any unknown route ───────────────────────
app.use((req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

// ─── Start Server ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('');
  console.log('╔══════════════════════════════════════════╗');
  console.log('║         MediCare Server Started!         ║');
  console.log('╠══════════════════════════════════════════╣');
  console.log(`║  Open in browser:                        ║`);
  console.log(`║  http://localhost:${PORT}                   ║`);
  console.log('╚══════════════════════════════════════════╝');
  console.log('');
});
