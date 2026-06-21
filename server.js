import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>REI Analyzer Launcher</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #0A0F2C; color: #fff; }
    header { padding: 24px; background: linear-gradient(135deg, #0A0F2C 0%, #1E2A45 100%); border-bottom: 2px solid #C9A84C; }
    header h1 { font-size: 28px; margin-bottom: 8px; color: #C9A84C; }
    header p { font-size: 14px; color: #9CA3AF; }
    .container { max-width: 1200px; margin: 0 auto; padding: 32px 24px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-bottom: 32px; }
    .btn { padding: 20px; text-align: center; background: #1E2A45; border: 2px solid #C9A84C; border-radius: 8px; cursor: pointer; transition: all 0.2s; }
    .btn:hover { background: #C9A84C; color: #0A0F2C; font-weight: 600; }
    .btn h3 { font-size: 18px; margin-bottom: 8px; }
    .btn p { font-size: 12px; opacity: 0.8; }
    .iframe-container { display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: #fff; z-index: 1000; }
    .iframe-container.active { display: flex; flex-direction: column; }
    .iframe-header { display: flex; justify-content: space-between; align-items: center; padding: 12px 24px; background: #0A0F2C; border-bottom: 1px solid #C9A84C; color: #fff; }
    .iframe-header button { background: #C9A84C; color: #0A0F2C; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer; font-weight: 600; }
    .iframe-header button:hover { opacity: 0.9; }
    iframe { flex: 1; border: none; }
  </style>
</head>
<body>
  <header>
    <h1>REI Analyzer Launcher</h1>
    <p>Select a property type to analyze deals</p>
  </header>

  <div class="container">
    <div class="grid">
      <div class="btn" onclick="open_analyzer('residential')">
        <h3>🏘️ Residential</h3>
        <p>1-4 units, flip & rental</p>
      </div>
      <div class="btn" onclick="open_analyzer('storage')">
        <h3>📦 Storage</h3>
        <p>Self-storage facilities</p>
      </div>
      <div class="btn" onclick="open_analyzer('commercial')">
        <h3>🏢 Commercial</h3>
        <p>Retail, office, warehouse</p>
      </div>
      <div class="btn" onclick="open_analyzer('mhp')">
        <h3>🏠 MHP/RV Park</h3>
        <p>Mobile home & RV parks</p>
      </div>
      <div class="btn" onclick="open_analyzer('land')">
        <h3>🌱 Land</h3>
        <p>Land & IOS properties</p>
      </div>
    </div>
  </div>

  <div id="residential" class="iframe-container">
    <div class="iframe-header">
      <span>Residential Analyzer</span>
      <button onclick="close_analyzer()">Close</button>
    </div>
    <iframe src="https://rei-residential-analyzer-production.up.railway.app"></iframe>
  </div>

  <div id="storage" class="iframe-container">
    <div class="iframe-header">
      <span>Storage Analyzer</span>
      <button onclick="close_analyzer()">Close</button>
    </div>
    <iframe src="https://rei-storage-analyzer-production.up.railway.app"></iframe>
  </div>

  <div id="commercial" class="iframe-container">
    <div class="iframe-header">
      <span>Commercial Analyzer</span>
      <button onclick="close_analyzer()">Close</button>
    </div>
    <iframe src="https://rei-commercial-analyzer-production.up.railway.app"></iframe>
  </div>

  <div id="mhp" class="iframe-container">
    <div class="iframe-header">
      <span>MHP/RV Park Analyzer</span>
      <button onclick="close_analyzer()">Close</button>
    </div>
    <iframe src="https://rei-mhp-analyzer-production.up.railway.app"></iframe>
  </div>

  <div id="land" class="iframe-container">
    <div class="iframe-header">
      <span>Land Analyzer</span>
      <button onclick="close_analyzer()">Close</button>
    </div>
    <iframe src="https://rei-land-analyzer-production.up.railway.app"></iframe>
  </div>

  <script>
    function open_analyzer(type) {
      document.getElementById(type).classList.add('active');
    }
    function close_analyzer() {
      document.querySelectorAll('.iframe-container').forEach(el => el.classList.remove('active'));
    }
  </script>
</body>
</html>
  `);
});

app.listen(PORT, () => {
  console.log(`Launcher running on port ${PORT}`);
});
