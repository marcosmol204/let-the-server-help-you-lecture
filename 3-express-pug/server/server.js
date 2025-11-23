import path from "node:path";
import express from "express";
import compression from "compression";
import { fileURLToPath } from 'url';
import { getCount } from './counter-service.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(compression());

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");

app.get("/", async (req, res) => {
    const count = await getCount();
    res.render("index", { count });
});

const port = 3003;
app.listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`);
});