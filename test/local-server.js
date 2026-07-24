// Throwaway local server for manual/Playwright verification only — NOT part
// of the deployed site. Serves the static files and mounts the real
// api/enquiry.js handler so the full wizard flow (including a real fetch())
// can be exercised without a live Vercel deployment.
const http = require("http");
const fs = require("fs");
const path = require("path");
const handler = require("../api/enquiry.js");

const ROOT = path.join(__dirname, "..");
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "application/javascript", ".svg": "image/svg+xml", ".xml": "application/xml", ".txt": "text/plain" };

const server = http.createServer((req, res) => {
  if (req.url === "/api/enquiry") {
    let data = "";
    req.on("data", (c) => { data += c; });
    req.on("end", () => {
      req.body = data;
      const wrappedRes = {
        status(code) { res.statusCode = code; return this; },
        json(payload) { res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify(payload)); },
      };
      handler(req, wrappedRes);
    });
    return;
  }

  let filePath = req.url.split("?")[0];
  if (filePath === "/") filePath = "/index.html";
  const full = path.join(ROOT, filePath);
  fs.readFile(full, (err, data) => {
    if (err) { res.statusCode = 404; res.end("Not found"); return; }
    const ext = path.extname(full);
    res.setHeader("Content-Type", MIME[ext] || "application/octet-stream");
    res.end(data);
  });
});

const PORT = 8934;
server.listen(PORT, () => console.log(`local test server on http://localhost:${PORT}`));
