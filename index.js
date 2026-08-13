import express from 'express';
import bypassRouter from './Bypass-Delta-Keysystem-main/six.js';
import pino from 'pino';

const app = express();
const logger = pino();

const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS');
  next();
});

// Logger middleware
app.use((req, res, next) => {
  req.log = logger.child({ requestId: Math.random().toString(36).substring(7) });
  next();
});

// Routes
app.use('/', bypassRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 404
app.use((req, res) => {
  res.status(404).json({ error: 'Rota não encontrada' });
});

// Error handler
app.use((err, req, res, next) => {
  logger.error(err);
  res.status(500).json({ error: 'Erro interno do servidor' });
});

// Iniciar servidor
app.listen(PORT, () => {
  logger.info(`✅ Servidor rodando em http://localhost:${PORT}`);
  logger.info(`📍 Bypass API disponível em http://localhost:${PORT}/bypass`);
});
