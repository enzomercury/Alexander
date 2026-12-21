// Renderiza reel.html cuadro a cuadro y arma el MP4 con la música.
// Uso (desde la raíz del repo): node reel/render.js [--preview t1,t2,...]
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path"), { execSync } = require("child_process");

const ROOT = path.resolve(__dirname, ".."), OUT = path.join(__dirname, "build");
const FPS = 30, DUR = 30;
const TYPES = { ".html": "text/html", ".png": "image/png", ".webp": "image/webp", ".js": "text/javascript" };
const server = http.createServer((q, r) => {
  const f = path.join(ROOT, decodeURIComponent(q.url.split("?")[0]));
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(r);
}).listen(8765);

(async () => {
  const preview = process.argv.includes("--preview") ? process.argv[process.argv.indexOf("--preview") + 1].split(",").map(Number) : null;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto("http://localhost:8765/reel/reel.html", { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  const dir = path.join(OUT, preview ? "preview" : "frames");
  fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const times = preview || Array.from({ length: FPS * DUR }, (_, i) => i / FPS);
  for (let i = 0; i < times.length; i++) {
    await page.evaluate(t => render(t), times[i]);
    await page.screenshot({ path: path.join(dir, preview ? `t${times[i]}.jpg` : `f${String(i).padStart(4, "0")}.jpg`), type: "jpeg", quality: 95 });
    if (!preview && i % 90 === 0) console.log("frame", i);
  }
  await browser.close(); server.close();
  if (!preview) {
    execSync(`ffmpeg -y -hide_banner -loglevel error -framerate ${FPS} -i "${dir}/f%04d.jpg" -i "${OUT}/musica.wav" ` +
      `-c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -profile:v high -movflags +faststart ` +
      `-c:a aac -b:a 192k -shortest "${path.join(__dirname, "reel-ousia.mp4")}"`, { stdio: "inherit" });
    console.log("listo: reel/reel-ousia.mp4");
  }
})();
