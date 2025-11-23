import path from "node:path";
import fs from "node:fs";
import express from "express";
import compression from "compression";
import { getCount } from "./counter-service.js";

const __dirname = path.dirname(new URL(import.meta.url).pathname);
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const isViteDev = !!process.env.VITE_DEV;

const app = express();
app.use(compression());

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");

if (IS_PRODUCTION) {
    const staticDir = path.resolve(__dirname, "../public");
    app.use(express.static(staticDir));

    const manifestPath = path.join(staticDir, ".vite", "manifest.json");
    const manifest = fs.existsSync(manifestPath)
        ? JSON.parse(fs.readFileSync(manifestPath, "utf-8"))
        : {};

    function findKey(entry) {
        if (manifest[entry]) return entry;
        const keys = Object.keys(manifest);
        const hit = keys.find(k => k === entry || k.endsWith("/" + entry) || k.endsWith("\\" + entry));
        return hit || null;
    }

    function collectCss(entryKey) {
        const seen = new Set();
        const css = new Set();

        function walk(key) {
            if (!key || seen.has(key)) return;
            seen.add(key);
            const node = manifest[key];
            if (!node) return;

            if (Array.isArray(node.css)) {
                node.css.forEach(file => css.add("/" + file));
            }
            if (Array.isArray(node.imports)) {
                node.imports.forEach(walk);
            }
        }

        walk(entryKey);
        return Array.from(css);
    }

    app.locals.getFileSource = (entry) => {
        const key = findKey(entry);
        const file = key && manifest[key]?.file;
        if (!file) {
            console.warn("[manifest] JS not found for", entry, "keys:", Object.keys(manifest));
            return entry;
        }
        return "/" + file;
    };

    app.locals.getCssHrefs = (entry) => {
        const key = findKey(entry);
        if (!key) {
            return [];
        }
        return collectCss(key);
    };

    app.locals.readAndWriteInline = (filePath) => {
        const absPath = path.join(staticDir, filePath);
        try {
            return fs.readFileSync(absPath, 'utf-8');
        } catch (e) {
            console.warn('Could not inline asset:', filePath, e);
            return '';
        }
    };
}

app.locals.isViteDev = isViteDev;

app.get("/", async (req, res) => {
    const count = await getCount();
    res.render("index", { count });
});

const PORT = 3002;
app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});