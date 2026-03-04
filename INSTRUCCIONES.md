# 🔥 Distribuidora Roma — Configuración Firebase + Vercel
## Tiempo estimado: 15 minutos | Costo: GRATIS

---

## PARTE 1 — Crear base de datos en Firebase (Google)

### Paso 1 — Entrar a Firebase Console
1. Abrí el navegador y andá a: **console.firebase.google.com**
2. Iniciá sesión con tu cuenta de **Gmail**
3. Hacé clic en **"Crear un proyecto"** (o "Add project")

### Paso 2 — Crear el proyecto
1. **Nombre del proyecto:** `distribuidora-roma`
2. Desactivá Google Analytics → **Continuar**
3. Esperá ~30 segundos → **"Crear proyecto"** → **Continuar**

### Paso 3 — Crear la base de datos Firestore
1. En el menú izquierdo buscá **"Firestore Database"** → clic
2. Clic en **"Crear base de datos"**
3. Elegí **"Comenzar en modo de prueba"** → **Siguiente**
4. Ubicación: `southamerica-east1` (Brasil, el más cercano) → **Listo**

### Paso 4 — Obtener la configuración
1. Clic en el **ícono de engranaje ⚙️** → "Configuración del proyecto"
2. Bajá a **"Tus apps"** → clic en el ícono **`</>`** (Web)
3. Nombre: `Roma App` → **"Registrar app"**
4. **Copiá todos estos valores** que aparecen en pantalla:
   - apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId

---

## PARTE 2 — Pegar tus datos en la app

### Paso 5 — Editar `src/App.jsx`
Abrí el archivo con Bloc de notas y buscá `REEMPLAZAR`. Pegá tus valores reales:

```javascript
const firebaseConfig = {
  apiKey:            "AIza...",           ← tu valor
  authDomain:        "tu-proyecto.firebaseapp.com",
  projectId:         "tu-proyecto",
  storageBucket:     "tu-proyecto.appspot.com",
  messagingSenderId: "123456789",
  appId:             "1:123:web:abc"
};
```

---

## PARTE 3 — Publicar en Vercel (gratis)

### Paso 6 — GitHub
1. **github.com** → nueva cuenta gratuita
2. **"New repository"** → `distribuidora-roma` → Create
3. Subí toda la carpeta `roma-app` arrastrándola

### Paso 7 — Vercel
1. **vercel.com** → "Sign up with GitHub"
2. "Add New Project" → seleccioná `distribuidora-roma` → **Deploy**
3. En 2 minutos tenés: `distribuidora-roma.vercel.app` ✅

---

## PARTE 4 — Instalar en teléfonos

**Android:** Chrome → 3 puntitos → "Agregar a pantalla de inicio"
**iPhone:** Safari → ícono compartir → "Agregar a pantalla de inicio"

---

## ✅ Con Firebase activo todos los teléfonos comparten datos en tiempo real
## 🔐 Contraseña admin: `roma2024`

---

# 📱 INSTRUCCIONES ORIGINALES

## ✅ Opción A: Subir a Vercel (RECOMENDADO — Gratis)

### Paso 1 — Crear cuenta en GitHub
1. Entrá a **github.com**
2. Hacé clic en **"Sign up"** y creá una cuenta gratuita

### Paso 2 — Subir el proyecto a GitHub
1. En GitHub, hacé clic en **"New repository"**
2. Nombre: `distribuidora-roma`
3. Dejalo en **Public**, hacé clic en **"Create repository"**
4. En la página siguiente, hacé clic en **"uploading an existing file"**
5. **Arrastrá TODA la carpeta** `distribuidora-roma` ahí
6. Hacé clic en **"Commit changes"**

### Paso 3 — Publicar en Vercel
1. Entrá a **vercel.com**
2. Hacé clic en **"Sign up"** → elegí **"Continue with GitHub"**
3. Hacé clic en **"Add New Project"**
4. Seleccioná el repositorio `distribuidora-roma`
5. Vercel detecta automáticamente que es React → hacé clic en **"Deploy"**
6. ¡Listo! En 2 minutos tenés la app en una URL como:
   **`distribuidora-roma.vercel.app`**

---

## 📲 Instalar en los teléfonos de los vendedores

### En Android (Chrome):
1. Abrí el link de la app en Chrome
2. Tocá los **3 puntitos** arriba a la derecha
3. Tocá **"Agregar a pantalla de inicio"**
4. La app aparece como ícono igual que cualquier app

### En iPhone (Safari):
1. Abrí el link en Safari
2. Tocá el ícono de **compartir** (cuadrado con flecha)
3. Tocá **"Agregar a pantalla de inicio"**
4. La app aparece como ícono en el home

---

## 🔐 Credenciales de Administrador
- **Contraseña:** `roma2024`
- El admin puede: cambiar precios, agregar productos, modificar stock

## ℹ️ Importante
- Los datos (ventas, cambios de precio) se guardan en el **navegador del teléfono**
- Si el vendedor usa el mismo teléfono, los datos persisten
- Para compartir datos entre varios teléfonos, necesitarían una base de datos en la nube (podemos implementarlo después)
