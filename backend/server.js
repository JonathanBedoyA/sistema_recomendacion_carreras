const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { spawn, exec } = require('child_process');
const path = require('path');

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '1mb' }));

app.get('/health', (req, res) => {
  res.json({ ok: true, ts: Date.now() });
});

// POST /api/llm/recommend
// Body: { scored: [{ career: { id,name,keywords,description }, score }, ...], answers }
app.post('/api/llm/recommend', async (req, res) => {
  const payload = req.body || {};
  const scored = Array.isArray(payload.scored) ? payload.scored : [];
  const answers = payload.answers || {};

  // Build a short prompt (or explanation) from the scored data
  const top = scored.slice(0, 5).map(s => ({ name: s.career.name, score: s.score, keywords: s.career.keywords || [] }));
  const prompt = buildPrompt(top, answers);

  // If the environment variable LOCAL_LLM_CMD is set, try to call it (pass prompt via stdin)
  const localCmdRaw = process.env.LOCAL_LLM_CMD; // e.g. "gpt4all --model ./models/gpt4all.bin --no-stream" OR "ollama generate -m \"llama3.2:3b-instruct\" -p \"{PROMPT}\""
  if (localCmdRaw) {
    try {
      // If the command contains a {PROMPT} placeholder, replace it and exec as a single command line
      if (localCmdRaw.includes('{PROMPT}')) {
        const safePrompt = prompt.replace(/"/g, '\\"');
        const cmdline = localCmdRaw.split('{PROMPT}').join(safePrompt);
        exec(cmdline, { maxBuffer: 15 * 1024 * 1024 }, (error, stdout, stderr) => {
          if (error) {
            console.error('Local LLM exec error:', error);
          }
          if (stdout && stdout.trim().length > 0) {
            return res.json({ ok: true, source: 'local-llm', text: stdout });
          }
          const fallback = buildFallback(top, answers);
          return res.json({ ok: true, source: 'fallback', text: fallback, localErr: stderr });
        });
        return;
      }

      // Otherwise, assume the command reads prompt from STDIN
      const parts = localCmdRaw.split(' ').filter(p => p.length);
      const cmd = parts.shift();
      const proc = spawn(cmd, parts, { stdio: ['pipe', 'pipe', 'pipe'] });
      let stdout = '';
      let stderr = '';
      proc.stdout.on('data', d => stdout += d.toString());
      proc.stderr.on('data', d => stderr += d.toString());
      proc.on('error', (err) => {
        console.error('Local LLM spawn error:', err);
      });
      proc.on('close', code => {
        if (stdout && stdout.trim().length > 0) {
          return res.json({ ok: true, source: 'local-llm', text: stdout });
        }
        // fallback
        const fallback = buildFallback(top, answers);
        return res.json({ ok: true, source: 'fallback', text: fallback, localErr: stderr });
      });
      // write prompt to stdin and end
      proc.stdin.write(prompt);
      proc.stdin.end();
      return;
    } catch (err) {
      console.error('Error running local LLM:', err);
      const fallback = buildFallback(top, answers);
      return res.json({ ok: true, source: 'fallback', text: fallback, err: String(err) });
    }
  }

  // No local LLM configured -> return fallback explanation (100% free)
  const fallback = buildFallback(top, answers);
  res.json({ ok: true, source: 'fallback', text: fallback });
});

function buildPrompt(top, answers) {
  let p = 'Eres un asistente vocacional que sugiere carreras en base a puntuaciones.\n';
  p += 'Top carreras:\n';
  top.forEach((t, i) => {
    p += `${i + 1}. ${t.name} (score: ${t.score}) - keywords: ${t.keywords.join(', ')}\n`;
  });
  p += '\nResponde con un texto en español que explique porqué las carreras arriba son adecuadas, y sugiere pasos siguientes para el estudiante.\n';
  p += 'Resalta fortalezas y recomendaciones prácticas.\n';
  return p;
}

function buildFallback(top, answers) {
  // Build a deterministic explanation without calling any paid service
  if (!top || top.length === 0) return 'No hay suficientes datos para generar una recomendación.';

  const main = top[0];
  let text = `Basado en tus respuestas, la carrera más recomendable es: ${main.name} (puntuación ${main.score}).\n`;
  if (main.keywords && main.keywords.length) {
    text += `Razones: Se observó afinidad en áreas como ${main.keywords.slice(0, 5).join(', ')}. Estas competencias coinciden con las actividades típicas de la carrera.\n`;
  }
  text += '\nOtras opciones cercanas:\n';
  top.slice(1, 4).forEach((t, i) => {
    text += `${i + 2}. ${t.name} (puntuación ${t.score})\n`;
  });
  text += '\nSiguientes pasos sugeridos:\n';
  text += '- Investigar el plan de estudios y materias clave.\n';
  text += '- Hablar con estudiantes y profesores del ITT en esas carreras.\n';
  text += '- Considerar pruebas prácticas o cursos introductorios (p. ej., programación básica o gestión).\n';
  text += '\nSi instalas un modelo local (p. ej., gpt4all) y configuras la variable de entorno LOCAL_LLM_CMD, el servidor intentará usarlo para generar una explicación más detallada.';
  return text;
}

const PORT = process.env.PORT || 3000;

// Serve frontend static files when present (single-app deployment)
const publicDir = path.join(__dirname, 'public');
if (require('fs').existsSync(publicDir)) {
  app.use(express.static(publicDir));
  // SPA fallback: send index.html for any non-API GET requests
  app.get('*', (req, res, next) => {
    if (req.method !== 'GET') return next();
    if (req.path.startsWith('/api') || req.path === '/health') return next();
    res.sendFile(path.join(publicDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Backend proxy listening on port ${PORT}`);
});
