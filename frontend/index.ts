import express from 'express';
import { fileURLToPath } from 'url';
import path from 'path';
import http from 'http';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const servidor = http.createServer(app);

const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'views')));
app.use('/shared', express.static(path.join(__dirname, '../shared')));

// rutas
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views/login.html'));
});

app.get('/register', (req, res) => {
    res.sendFile(path.join(__dirname, 'views/register.html'));
});

app.get('/lobby', (req, res) => {
    res.sendFile(path.join(__dirname, 'views/lobby.html'));
});

app.get('/mesa', (req, res) => {
    res.sendFile(path.join(__dirname, 'views/mesa.html'));
});

// init
servidor.listen(PORT, () => {
    console.log(`Servidor en puerto ${PORT}`);
});