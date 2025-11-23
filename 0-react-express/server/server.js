import cors from 'cors';
import express from 'express';
import path from 'path';
import compression from "compression";
import { fileURLToPath } from 'url';
import { getCount } from './counter-service.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const app = express();
app.use(cors());
app.use(compression())

app.get('/api/count', async (req, res) => {
    const count = await getCount();
    res.json({ count });
});

if (IS_PRODUCTION) {
    const staticDir = path.join(__dirname, '..', 'client', 'dist',);
    app.use(express.static(staticDir));
    app.use((_, res) => {
        res.sendFile(path.join(staticDir, 'index.html'));
    });
}

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`API running on http://localhost:${PORT}`);
});
