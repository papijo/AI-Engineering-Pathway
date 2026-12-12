// Simple local server: serves index.html and stores progress in data.json.
// Run: node server.js   then open http://localhost:3000
const http = require("http"),
  fs = require("fs"),
  path = require("path");
const PORT = process.env.PORT || 3300;
const DATA = path.join(__dirname, "data.json");
const PAGE = path.join(__dirname, "index.html");
const MATS = path.join(__dirname, "materials.json");
const MATHS_PAGE = path.join(__dirname, "maths.html");
const MATHS_DATA = path.join(__dirname, "maths-progress.json");

// Rebuild maths.html from build-maths.js on every start, so edits there show up after a restart.
try {
  require("./build-maths.js");
} catch (e) {
  console.error("Could not rebuild maths.html (keeping the old one):", e.message);
}

http
  .createServer((req, res) => {
    const url = req.url.split("?")[0];
    if (url === "/api/state" && req.method === "GET") {
      fs.readFile(DATA, "utf8", (err, txt) => {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(err ? "{}" : txt);
      });
    } else if (url === "/api/state" && req.method === "POST") {
      let body = "";
      req.on("data", (c) => {
        body += c;
        if (body.length > 1e6) req.destroy();
      });
      req.on("end", () => {
        try {
          JSON.parse(body);
          const tmp = DATA + ".tmp";
          fs.writeFileSync(tmp, body);
          fs.renameSync(tmp, DATA);
          res.writeHead(200);
          res.end("ok");
        } catch (e) {
          res.writeHead(400);
          res.end("bad request");
        }
      });
    } else if (url === "/api/maths" && req.method === "GET") {
      fs.readFile(MATHS_DATA, "utf8", (err, txt) => {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(err ? "{}" : txt);
      });
    } else if (url === "/api/maths" && req.method === "POST") {
      let body = "";
      req.on("data", (c) => {
        body += c;
        if (body.length > 1e5) req.destroy();
      });
      req.on("end", () => {
        try {
          JSON.parse(body);
          fs.writeFileSync(MATHS_DATA + ".tmp", body);
          fs.renameSync(MATHS_DATA + ".tmp", MATHS_DATA);
          res.writeHead(200);
          res.end("ok");
        } catch (e) {
          res.writeHead(400);
          res.end("bad request");
        }
      });
    } else if (url === "/maths.html" || url === "/maths") {
      fs.readFile(MATHS_PAGE, (err, html) => {
        if (err) {
          res.writeHead(500);
          return res.end("maths.html missing: run node build-maths.js");
        }
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(html);
      });
    } else if (url === "/materials.json") {
      fs.readFile(MATS, "utf8", (err, txt) => {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(err ? "{}" : txt);
      });
    } else if (url === "/" || url === "/index.html") {
      fs.readFile(PAGE, (err, html) => {
        if (err) {
          res.writeHead(500);
          return res.end("index.html missing");
        }
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(html);
      });
    } else {
      res.writeHead(404);
      res.end("not found");
    }
  })
  .listen(PORT, "127.0.0.1", () =>
    console.log("Tracker running at http://localhost:" + PORT),
  );
