# AI Engineering Learning Tracker (local)

1. Install Node.js (version 22 or newer) from nodejs.org.
2. In this folder run:  npm start
3. Open http://localhost:3300 (the maths page is at http://localhost:3300/maths.html)

`npm start` restarts the server automatically when server.js or build-maths.js changes,
and rebuilds maths.html on every start. Edits to index.html, materials.json and maths.html
need no restart: just refresh the browser.
Use `npm run start:once` (or `node server.js`) to run without auto-restart.

Your progress is saved to data.json (tracker) and maths-progress.json (maths page) in this folder.
Back them up by copying those files.
Stop the server with Ctrl+C. Run it again any time; your data is still there.
