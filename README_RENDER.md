# Despliegue en Render (Guía rápida)

Esta guía explica cómo desplegar tu proyecto en Render separando backend (Node.js) y frontend (sitio estático). Asume que el repositorio ya está en GitHub.

1) Preparar el repo
- Asegúrate de tener `.gitignore` (ya incluido).
- No subas modelos/binaries grandes (`models/`, `data/`) al repo; usa Git LFS o almacenamiento externo (S3/GCS).

2) Subir a GitHub (si aún no lo hiciste)
```powershell
cd c:\Users\LeoBe\OneDrive\Desktop\IA\sistema_recomendacion_carreras
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/tu_usuario/tu_repo.git
git push -u origin main
```

3) Crear servicios en Render

- Backend (Web Service)
  - Tipo: `Web Service`
  - Repo: selecciona tu repo en GitHub
  - Root directory: `backend` (Render desplegará solo esa carpeta)
  - Build Command: `npm install`
  - Start Command: `npm start`
  - Health check path: `/health`
  - Environment variables: agrega `LOCAL_LLM_CMD` si usarás un LLM local/hosteado (opcional). No commitees secretos al repo.

- Frontend (Static Site)
  - Tipo: `Static Site`
  - Repo: mismo repo
  - Root directory: `frontend`
  - Publish directory: `/` (si tu `index.html` está en la raíz del subdirectorio `frontend`)
  - Build Command: vacío (si es solo HTML/CSS/JS). Si usas bundlers, pon `npm run build` y Publish Directory `build`.

4) Configurar CORS y endpoints
- En producción, restringe orígenes en el backend. Ejemplo en `backend/server.js`:
```javascript
const allowed = ['https://tufrontend.onrender.com'];
app.use(cors({ origin: allowed }));
```
- En el frontend, apunta las llamadas al URL público del backend (p. ej. `https://tu-backend.onrender.com/api/llm/recommend`).

5) Probar y depurar
- Revisa los logs en el panel de Render si algo falla.
- Usa `/health` para verificar que el backend esté arriba.

6) Opcional: servir frontend desde el backend (una sola service)
- Si prefieres una sola app, mueve `frontend` dentro de `backend/public` y añade en `server.js`:
```javascript
app.use(express.static('public'));
app.get('*', (req,res) => res.sendFile(path.join(__dirname,'public','index.html')));
```
Luego configura Render para desplegar desde `backend` como antes.

Notas y recomendaciones
- No subas modelos (binarios) grandes al repo; usa almacenamiento externo.
- Usa variables de entorno en el panel de Render para todas las rutas o credenciales.
- Render gestiona HTTPS automáticamente para los servicios.

Si quieres, puedo:
- Modificar `server.js` para servir el `frontend` desde `backend` (una sola app en Render).
- Crear un `Procfile` o `Dockerfile` si prefieres otras plataformas.

¿Quieres que cree los commits para los archivos añadidos (`.gitignore` y esta guía) y que adapte `server.js` para servir el frontend (opcional)?
