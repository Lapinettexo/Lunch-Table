// Runs on Vercel: builds public/ from index.html + the keys stored in Vercel env variables.
const fs = require("fs");
fs.mkdirSync("public", { recursive: true });
fs.copyFileSync("index.html", "public/index.html");
const { SUPABASE_URL = "", SUPABASE_ANON_KEY = "" } = process.env;
fs.writeFileSync("public/config.js", "window.APP_CONFIG = " + JSON.stringify({ SUPABASE_URL, SUPABASE_ANON_KEY }) + ";");
