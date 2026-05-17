const express = require('express');
const multer = require('multer');
const app = express();
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

// BUG: upload via fetch() não permite rastrear progresso
// TODO: o cliente deve usar XMLHttpRequest com evento 'progress'

app.post('/upload', upload.single('arquivo'), (req, res) => {
  if (!req.file) return res.status(400).json({ erro: 'Arquivo obrigatório' });
  res.json({
    nome: req.file.originalname,
    tamanho: req.file.size,
    tipo: req.file.mimetype,
  });
});

// Código cliente problemático (simulado no servidor para teste)
// TODO: refatorar uploadComFetch para uploadComProgresso usando XMLHttpRequest
async function uploadComFetch(arquivo) {
  const form = new FormData();
  form.append('arquivo', arquivo);
  const r = await fetch('http://localhost:3000/upload', {
    method: 'POST',
    body: form,
    // BUG: sem onUploadProgress — fetch não suporta progresso
  });
  return r.json();
}

app.get('/teste', (req, res) => {
  res.json({ status: 'Use POST /upload para testar upload com FormData' });
});

app.listen(3000);
