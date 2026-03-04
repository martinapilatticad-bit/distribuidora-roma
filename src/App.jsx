import { useState, useEffect, useMemo, useCallback } from "react";

// ─── DATOS ROMA (cargados desde Excel) ────────────────────────────────────────
const PRODUCTOS_INICIALES = [
  { id: 1, codigo: "ROM-0001", nombre: "Chizitos", detalle: "100 g", precio: 4600, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 2, codigo: "ROM-0002", nombre: "Puflitos", detalle: "100 g", precio: 4600, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 3, codigo: "ROM-0003", nombre: "Palitos", detalle: "100 g", precio: 5100, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 4, codigo: "ROM-0004", nombre: "Papitas", detalle: "100 g", precio: 11700, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 5, codigo: "ROM-0005", nombre: "Cascarones", detalle: "100 g", precio: 5100, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 6, codigo: "ROM-0006", nombre: "Nachos", detalle: "100 g", precio: 6150, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 7, codigo: "ROM-0007", nombre: "Conitos", detalle: "100 g", precio: 10600, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 8, codigo: "ROM-0008", nombre: "Revilcitos", detalle: "100 g", precio: 6500, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 9, codigo: "ROM-0009", nombre: "Aros Cebolla", detalle: "100 g", precio: 6000, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 10, codigo: "ROM-0010", nombre: "Maní Salado", detalle: "100 g", precio: 5650, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 11, codigo: "ROM-0011", nombre: "Maní c/Cáscara", detalle: "100 g", precio: 4700, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 12, codigo: "ROM-0012", nombre: "Maní c/Masa", detalle: "100 g", precio: 5100, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 13, codigo: "ROM-0013", nombre: "Almohaditas", detalle: "100 g", precio: 8050, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 14, codigo: "ROM-0014", nombre: "Bolitas Choco", detalle: "100 g", precio: 5400, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 15, codigo: "ROM-0015", nombre: "Aritos Frutales", detalle: "100 g", precio: 5400, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 16, codigo: "ROM-0016", nombre: "Copos Maíz", detalle: "100 g", precio: 6000, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 17, codigo: "ROM-0017", nombre: "Tutucas", detalle: "100 g", precio: 5100, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 18, codigo: "ROM-0018", nombre: "Granola", detalle: "100 g", precio: 14400, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 19, codigo: "ROM-0019", nombre: "Pasas de Uva", detalle: "100 g", precio: 5400, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 20, codigo: "ROM-0020", nombre: "Muesli", detalle: "100 g", precio: 31300, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 21, codigo: "ROM-0021", nombre: "Nueces", detalle: "100 g", precio: 21000, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 22, codigo: "ROM-0022", nombre: "Tapas Alfajores", detalle: "100 g", precio: 1800, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 23, codigo: "ROM-0023", nombre: "Chocolinas", detalle: "100 g", precio: 32000, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 24, codigo: "ROM-0024", nombre: "Merengadas", detalle: "100 g", precio: 24500, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 25, codigo: "ROM-0025", nombre: "Rocklets", detalle: "100 g", precio: 4400, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 26, codigo: "ROM-0026", nombre: "Flor Frutilla", detalle: "100 g", precio: 3300, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 27, codigo: "ROM-0027", nombre: "Avena", detalle: "100 g", precio: 15000, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 28, codigo: "ROM-0028", nombre: "Crocante c/Choco", detalle: "100 g", precio: 6000, stock: 2000, categoria: "Snacks", emoji: "🍿" },
  { id: 29, codigo: "ROM-0029", nombre: "Provenzal", detalle: "100 g", precio: 1150, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 30, codigo: "ROM-0030", nombre: "Pimienta", detalle: "100 g", precio: 3900, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 31, codigo: "ROM-0031", nombre: "Pimentón", detalle: "100 g", precio: 1100, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 32, codigo: "ROM-0032", nombre: "Orégano", detalle: "100 g", precio: 800, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 33, codigo: "ROM-0033", nombre: "Condimento Pizza", detalle: "100 g", precio: 1050, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 34, codigo: "ROM-0034", nombre: "Chimichurri", detalle: "100 g", precio: 1100, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 35, codigo: "ROM-0035", nombre: "Ají", detalle: "100 g", precio: 1250, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 36, codigo: "ROM-0036", nombre: "Perejil", detalle: "100 g", precio: 1500, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 37, codigo: "ROM-0037", nombre: "Comino", detalle: "100 g", precio: 2350, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 38, codigo: "ROM-0038", nombre: "Pimienta en grano", detalle: "100 g", precio: 3000, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 39, codigo: "ROM-0039", nombre: "Albahaca", detalle: "100 g", precio: 1250, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 40, codigo: "ROM-0040", nombre: "Cebolla en escamas", detalle: "100 g", precio: 2550, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 41, codigo: "ROM-0041", nombre: "Romero", detalle: "100 g", precio: 2000, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 42, codigo: "ROM-0042", nombre: "Nuez moscada", detalle: "100 g", precio: 7850, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 43, codigo: "ROM-0043", nombre: "Especies surtidas", detalle: "100 g", precio: 1500, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 44, codigo: "ROM-0044", nombre: "Almendras", detalle: "100 g", precio: 3500, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 45, codigo: "ROM-0045", nombre: "Mix frutos secos", detalle: "100 g", precio: 1600, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 46, codigo: "ROM-0046", nombre: "Cacao amargo", detalle: "100 g", precio: 1800, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 47, codigo: "ROM-0047", nombre: "Granas", detalle: "100 g", precio: 700, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 48, codigo: "ROM-0048", nombre: "Batata/Membrillo", detalle: "100 g", precio: 400, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 49, codigo: "ROM-0049", nombre: "Crocante", detalle: "100 g", precio: 700, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 50, codigo: "ROM-0050", nombre: "Azúcar negra", detalle: "100 g", precio: 360, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 51, codigo: "ROM-0051", nombre: "Chantilly", detalle: "100 g", precio: 1200, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 52, codigo: "ROM-0052", nombre: "Formitas frutillas", detalle: "100 g", precio: 4350, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 53, codigo: "ROM-0053", nombre: "Pitillos", detalle: "100 g", precio: 1600, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 54, codigo: "ROM-0054", nombre: "Rocklets corazón", detalle: "100 g", precio: 1700, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 55, codigo: "ROM-0055", nombre: "Garrapiñada", detalle: "100 g", precio: 800, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 56, codigo: "ROM-0056", nombre: "Morocha", detalle: "100 g", precio: 950, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 57, codigo: "ROM-0057", nombre: "Mix semillas", detalle: "100 g", precio: 900, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 58, codigo: "ROM-0058", nombre: "Mix cervecero", detalle: "100 g", precio: 1500, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 59, codigo: "ROM-0059", nombre: "Bicarbonato", detalle: "100 g", precio: 900, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 60, codigo: "ROM-0060", nombre: "Levadura fresca", detalle: "100 g", precio: 3400, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 61, codigo: "ROM-0061", nombre: "Polvo para hornear", detalle: "100 g", precio: 800, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 62, codigo: "ROM-0062", nombre: "Azúcar impalpable", detalle: "100 g", precio: 300, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 63, codigo: "ROM-0063", nombre: "Maní sin sal", detalle: "100 g", precio: 6250, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 64, codigo: "ROM-0064", nombre: "Cereal sin azúcar", detalle: "100 g", precio: 5300, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 65, codigo: "ROM-0065", nombre: "Ciruela sin carozo", detalle: "100 g", precio: 1100, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 66, codigo: "ROM-0066", nombre: "Chía", detalle: "100 g", precio: 1600, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 67, codigo: "ROM-0067", nombre: "Cúrcuma", detalle: "100 g", precio: 1500, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 68, codigo: "ROM-0068", nombre: "Granola crocante", detalle: "100 g", precio: 1200, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 69, codigo: "ROM-0069", nombre: "Cerezas", detalle: "100 g", precio: 3000, stock: 1000, categoria: "Especias", emoji: "🧂" },
  { id: 70, codigo: "ROM-0070", nombre: "Desinfectante", detalle: "1 litro", precio: 1600, stock: 10, categoria: "Limpieza", emoji: "🧹" },
  { id: 71, codigo: "ROM-0071", nombre: "Detergente", detalle: "1 litro", precio: 900, stock: 10, categoria: "Limpieza", emoji: "🧹" },
  { id: 72, codigo: "ROM-0072", nombre: "Lavandina", detalle: "1 litro", precio: 1400, stock: 10, categoria: "Limpieza", emoji: "🧹" },
  { id: 73, codigo: "ROM-0073", nombre: "Suavizante", detalle: "1 litro", precio: 2200, stock: 10, categoria: "Limpieza", emoji: "🧹" },
  { id: 74, codigo: "ROM-0074", nombre: "Jabón Líquido", detalle: "1 litro", precio: 2350, stock: 10, categoria: "Limpieza", emoji: "🧹" },
  { id: 75, codigo: "ROM-0075", nombre: "Perfume Ropa", detalle: "1 litro", precio: 1350, stock: 10, categoria: "Limpieza", emoji: "🧹" },
  { id: 76, codigo: "ROM-0076", nombre: "Desgrasante", detalle: "1 litro", precio: 900, stock: 10, categoria: "Limpieza", emoji: "🧹" },
  { id: 77, codigo: "ROM-0077", nombre: "Mr. Musculo", detalle: "1 litro", precio: 500, stock: 10, categoria: "Limpieza", emoji: "🧹" },
  { id: 78, codigo: "ROM-0078", nombre: "Sahumerio", detalle: "1 litro", precio: 2500, stock: 10, categoria: "Limpieza", emoji: "🧹" },
  { id: 79, codigo: "ROM-0079", nombre: "Jabón Manos", detalle: "1 litro", precio: 1500, stock: 10, categoria: "Limpieza", emoji: "🧹" },
  { id: 80, codigo: "ROM-0080", nombre: "Cloro", detalle: "1 litro", precio: 1200, stock: 10, categoria: "Limpieza", emoji: "🧹" },
  { id: 81, codigo: "ROM-0081", nombre: "Salchicha La Casona", detalle: "6 unidades", precio: 1300, stock: 2000, categoria: "Fiambreria", emoji: "🥩" },
  { id: 82, codigo: "ROM-0082", nombre: "Salchicha Paladini", detalle: "6 unidades", precio: 2200, stock: 2000, categoria: "Fiambreria", emoji: "🥩" },
  { id: 83, codigo: "ROM-0083", nombre: "Hamburguesa Friar", detalle: "2 unidades", precio: 2700, stock: 2000, categoria: "Fiambreria", emoji: "🥩" },
  { id: 84, codigo: "ROM-0084", nombre: "Hamburguesa Swift", detalle: "3 unidades", precio: 2600, stock: 2000, categoria: "Fiambreria", emoji: "🥩" },
  { id: 85, codigo: "ROM-0085", nombre: "Mortadela Paladini", detalle: "100 g", precio: 1200, stock: 2000, categoria: "Fiambreria", emoji: "🥩" },
  { id: 86, codigo: "ROM-0086", nombre: "Mortadela La Casona", detalle: "100 g", precio: 800, stock: 2000, categoria: "Fiambreria", emoji: "🥩" },
  { id: 87, codigo: "ROM-0087", nombre: "Paleta La Casona", detalle: "100 g", precio: 1500, stock: 2000, categoria: "Fiambreria", emoji: "🥩" },
  { id: 88, codigo: "ROM-0088", nombre: "Salchichón La Casona", detalle: "100 g", precio: 900, stock: 2000, categoria: "Fiambreria", emoji: "🥩" },
  { id: 89, codigo: "ROM-0089", nombre: "Jamón Cocido La Casona", detalle: "100 g", precio: 1300, stock: 2000, categoria: "Fiambreria", emoji: "🥩" },
  { id: 90, codigo: "ROM-0090", nombre: "Queso Barra", detalle: "100 g", precio: 1200, stock: 2000, categoria: "Fiambreria", emoji: "🥩" },
  { id: 91, codigo: "ROM-0091", nombre: "Milanesa", detalle: "100 g", precio: 1900, stock: 2000, categoria: "Fiambreria", emoji: "🥩" },
  { id: 92, codigo: "ROM-0092", nombre: "Cremoso", detalle: "100 g", precio: 1000, stock: 2000, categoria: "Fiambreria", emoji: "🥩" },
  { id: 93, codigo: "ROM-0093", nombre: "Crema", detalle: "100 g", precio: 800, stock: 2000, categoria: "Fiambreria", emoji: "🥩" },
  { id: 94, codigo: "ROM-0094", nombre: "Queso Sardo", detalle: "100 g", precio: 1800, stock: 2000, categoria: "Fiambreria", emoji: "🥩" },
  { id: 95, codigo: "ROM-0095", nombre: "Aceitunas", detalle: "100 g", precio: 1000, stock: 2000, categoria: "Fiambreria", emoji: "🥩" },
  { id: 96, codigo: "ROM-0096", nombre: "Queso Azul", detalle: "100 g", precio: 1800, stock: 2000, categoria: "Fiambreria", emoji: "🥩" },
  { id: 97, codigo: "ROM-0097", nombre: "Salamín", detalle: "1 Kg", precio: 22000, stock: 2000, categoria: "Fiambreria", emoji: "🥩" },
];

const CATEGORIAS = ["Todas", "Snacks", "Especias", "Limpieza", "Fiambreria"];
const ADMIN_PASSWORD = "roma2024";

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const $ = (n) => new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(n);
const fechaHora = (iso) => new Date(iso).toLocaleString("es-AR", { day:"2-digit", month:"2-digit", year:"numeric", hour:"2-digit", minute:"2-digit" });
const fechaDia = (iso) => new Date(iso).toLocaleDateString("es-AR", { weekday:"long", day:"2-digit", month:"long", year:"numeric" });

// ─── FIREBASE CONFIG ───────────────────────────────────────────────────────────
// ⚠️  Reemplazá estos valores con los de TU proyecto Firebase
// Seguí las instrucciones en INSTRUCCIONES.md para obtenerlos
const firebaseConfig = {
    apiKey: "AIzaSyDHocSnoIfCijrweBD5a8091_fvxyqjRLk",
  authDomain: "distribuidora-roma-87507.firebaseapp.com",
  projectId: "distribuidora-roma-87507",
  storageBucket: "distribuidora-roma-87507.firebasestorage.app",
  messagingSenderId: "760444982279",
  appId: "1:760444982279:web:4066aca3f2bb94592686a2"
};

// ─── FIREBASE SDK (cargado dinámicamente) ─────────────────────────────────────
let db = null;
let firestoreReady = false;

async function initFirebase() {
  if (firestoreReady) return true;
  // Si no hay config real, usamos localStorage como fallback
  if (firebaseConfig.apiKey === "REEMPLAZAR_API_KEY") return false;
  try {
    const { initializeApp, getApps } = await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js");
    const { getFirestore, doc, setDoc, getDoc, onSnapshot, collection } = await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
    if (!getApps().length) initializeApp(firebaseConfig);
    db = { getFirestore, doc, setDoc, getDoc, onSnapshot, collection, fs: getFirestore() };
    firestoreReady = true;
    return true;
  } catch(e) { console.warn("Firebase no disponible, usando localStorage:", e); return false; }
}

async function dbSave(coleccion, id, data) {
  if (firestoreReady && db) {
    try {
      await db.setDoc(db.doc(db.fs, coleccion, id), data);
      return;
    } catch(e) { console.warn("Firestore write error:", e); }
  }
  localStorage.setItem(`roma-${coleccion}-${id}`, JSON.stringify(data));
}

async function dbLoad(coleccion, id) {
  if (firestoreReady && db) {
    try {
      const snap = await db.getDoc(db.doc(db.fs, coleccion, id));
      return snap.exists() ? snap.data() : null;
    } catch(e) { console.warn("Firestore read error:", e); }
  }
  const r = localStorage.getItem(`roma-${coleccion}-${id}`);
  return r ? JSON.parse(r) : null;
}

function dbListen(coleccion, id, callback) {
  if (firestoreReady && db) {
    return db.onSnapshot(db.doc(db.fs, coleccion, id), (snap) => {
      if (snap.exists()) callback(snap.data());
    });
  }
  return null; // sin listener en localStorage
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function DistribuidoraRoma() {
  const [loading, setLoading] = useState(true);
  const [pantalla, setPantalla] = useState("catalogo");
  const [productos, setProductos] = useState(PRODUCTOS_INICIALES);
  const [ventas, setVentas] = useState([]);
  const [carrito, setCarrito] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [categoriaFiltro, setCategoriaFiltro] = useState("Todas");
  const [ventaDetalle, setVentaDetalle] = useState(null);
  const [cliente, setCliente] = useState("");
  const [toast, setToast] = useState(null);
  const [mesReporte, setMesReporte] = useState(() => { const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`; });

  // Admin
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminPass, setAdminPass] = useState("");
  const [adminError, setAdminError] = useState("");
  const [adminTab, setAdminTab] = useState("productos");
  const [editando, setEditando] = useState(null);
  const [formProd, setFormProd] = useState({ nombre:"", detalle:"", precio:"", stock:"", categoria:"Snacks", emoji:"📦" });
  const [modoForm, setModoForm] = useState("nuevo"); // "nuevo" | "editar"

  // ── Inicializar Firebase y cargar datos ──
  useEffect(() => {
    let unsubProds = null;
    let unsubVentas = null;
    (async () => {
      const fbOk = await initFirebase();
      if (fbOk && db) {
        // Escucha en tiempo real — cualquier cambio en otro teléfono se refleja al instante
        unsubProds = dbListen("roma", "productos", (data) => {
          if (data?.lista) setProductos(data.lista);
        });
        unsubVentas = dbListen("roma", "ventas", (data) => {
          if (data?.lista) setVentas(data.lista);
        });
        // Carga inicial si no hay listener activo aún
        const p = await dbLoad("roma", "productos");
        const v = await dbLoad("roma", "ventas");
        if (p?.lista) setProductos(p.lista);
        if (v?.lista) setVentas(v.lista);
      } else {
        // Fallback: localStorage
        const p = await dbLoad("local", "productos");
        const v = await dbLoad("local", "ventas");
        if (p?.lista) setProductos(p.lista);
        if (v?.lista) setVentas(v.lista);
      }
      setLoading(false);
    })();
    return () => { if (unsubProds) unsubProds(); if (unsubVentas) unsubVentas(); };
  }, []);

  const toast_ = (msg, tipo="ok") => { setToast({msg,tipo}); setTimeout(()=>setToast(null), 2800); };

  // ── Guardar en nube ──
  const saveProductos = useCallback(async (prods) => {
    setProductos(prods);
    const col = firestoreReady ? "roma" : "local";
    await dbSave(col, "productos", { lista: prods, actualizado: new Date().toISOString() });
  }, []);
  const saveVentas = useCallback(async (vents) => {
    setVentas(vents);
    const col = firestoreReady ? "roma" : "local";
    await dbSave(col, "ventas", { lista: vents, actualizado: new Date().toISOString() });
  }, []);

  // ── Catálogo filtrado ──
  const productosFiltrados = useMemo(() => productos.filter(p => {
    const q = busqueda.toLowerCase();
    return (p.nombre.toLowerCase().includes(q) || p.codigo.toLowerCase().includes(q) || p.detalle.toLowerCase().includes(q))
      && (categoriaFiltro === "Todas" || p.categoria === categoriaFiltro);
  }), [productos, busqueda, categoriaFiltro]);

  // ── Carrito ──
  const totalCarrito = carrito.reduce((s,i) => s + i.precio * i.cantidad, 0);
  const cantCarrito = carrito.reduce((s,i) => s + i.cantidad, 0);

  const agregar = (p) => {
    if (p.stock === 0) { toast_("Sin stock disponible","error"); return; }
    setCarrito(prev => {
      const ex = prev.find(i=>i.id===p.id);
      if (ex) {
        if (ex.cantidad >= p.stock) { toast_("Stock máximo","error"); return prev; }
        return prev.map(i=>i.id===p.id ? {...i,cantidad:i.cantidad+1} : i);
      }
      return [...prev, {...p,cantidad:1}];
    });
    toast_(`${p.emoji} ${p.nombre} agregado`);
  };

  const cambiarCant = (id, delta) => {
    setCarrito(prev => prev.map(i => {
      if (i.id!==id) return i;
      const nc = i.cantidad+delta;
      if (nc<=0) return null;
      const prod = productos.find(p=>p.id===id);
      if (nc>prod.stock) { toast_("Stock insuficiente","error"); return i; }
      return {...i,cantidad:nc};
    }).filter(Boolean));
  };

  const confirmarVenta = async () => {
    if (!carrito.length) { toast_("El carrito está vacío","error"); return; }
    const v = { id:Date.now(), fecha:new Date().toISOString(), cliente:cliente||"Cliente General", items:carrito.map(i=>({...i})), total:totalCarrito };
    const newVentas = [v, ...ventas];
    const newProds = productos.map(p => { const it=carrito.find(i=>i.id===p.id); return it?{...p,stock:p.stock-it.cantidad}:p; });
    await saveVentas(newVentas);
    await saveProductos(newProds);
    setCarrito([]); setCliente("");
    toast_("✅ Venta registrada");
    setPantalla("ventas");
  };

  // ── Resumen día ──
  const hoy = new Date().toDateString();
  const ventasHoy = ventas.filter(v=>new Date(v.fecha).toDateString()===hoy);
  const totalHoy = ventasHoy.reduce((s,v)=>s+v.total,0);

  const ventasPorDia = useMemo(()=>{
    const g={}; ventas.forEach(v=>{
      const k=new Date(v.fecha).toDateString();
      if(!g[k]) g[k]={fecha:v.fecha,ventas:[],total:0};
      g[k].ventas.push(v); g[k].total+=v.total;
    });
    return Object.values(g).sort((a,b)=>new Date(b.fecha)-new Date(a.fecha));
  },[ventas]);

  // ── Reporte mensual ──
  const ventasMes = useMemo(()=>{
    const [y,m]=mesReporte.split("-").map(Number);
    return ventas.filter(v=>{ const d=new Date(v.fecha); return d.getFullYear()===y && d.getMonth()+1===m; });
  },[ventas,mesReporte]);

  const reporte = useMemo(()=>{
    const total=ventasMes.reduce((s,v)=>s+v.total,0);
    const cant=ventasMes.length;
    const ticket=cant?total/cant:0;
    const prods={};
    ventasMes.forEach(v=>v.items.forEach(i=>{
      if(!prods[i.nombre]) prods[i.nombre]={nombre:i.nombre,emoji:i.emoji,cantidad:0,total:0};
      prods[i.nombre].cantidad+=i.cantidad; prods[i.nombre].total+=i.precio*i.cantidad;
    }));
    const ranking=Object.values(prods).sort((a,b)=>b.total-a.total);
    const dias=new Set(ventasMes.map(v=>new Date(v.fecha).toDateString())).size;
    return {total,cant,ticket,ranking,dias};
  },[ventasMes]);

  // ── Admin login ──
  const loginAdmin = () => {
    if (adminPass===ADMIN_PASSWORD) { setIsAdmin(true); setShowAdminLogin(false); setAdminPass(""); setAdminError(""); setPantalla("admin"); }
    else { setAdminError("Contraseña incorrecta"); }
  };

  // ── Admin: form producto ──
  const abrirNuevo = () => {
    const lastId = Math.max(...productos.map(p=>p.id),0);
    const newCod = `ROM-${String(lastId+1).padStart(4,"0")}`;
    setFormProd({ nombre:"", detalle:"", precio:"", stock:"", categoria:"Snacks", emoji:"📦", codigo:newCod });
    setModoForm("nuevo"); setEditando(null);
  };

  const abrirEditar = (p) => {
    setFormProd({...p, precio:String(p.precio), stock:String(p.stock)});
    setModoForm("editar"); setEditando(p.id);
  };

  const guardarProducto = async () => {
    if (!formProd.nombre || !formProd.precio) { toast_("Nombre y precio requeridos","error"); return; }
    const prod = { ...formProd, precio:Number(formProd.precio), stock:Number(formProd.stock)||0 };
    let nuevos;
    if (modoForm==="nuevo") {
      const lastId = Math.max(...productos.map(p=>p.id),0);
      prod.id = lastId+1;
      prod.codigo = `ROM-${String(prod.id).padStart(4,"0")}`;
      nuevos = [...productos, prod];
      toast_(`✅ ${prod.nombre} agregado`);
    } else {
      nuevos = productos.map(p=>p.id===editando ? prod : p);
      toast_(`✅ ${prod.nombre} actualizado`);
    }
    await saveProductos(nuevos);
    setEditando(null); setFormProd({});
  };

  const eliminarProducto = async (id) => {
    const nuevos = productos.filter(p=>p.id!==id);
    await saveProductos(nuevos);
    toast_("Producto eliminado");
  };

  if (loading) return (
    <div style={{...S.root, display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column", gap:16}}>
      <div style={{fontSize:48}}>🏪</div>
      <div style={{color:"#e2e8f0", fontSize:18, fontWeight:700}}>Distribuidora Roma</div>
      <div style={{color:"#64748b", fontSize:14}}>Cargando datos...</div>
    </div>
  );

  return (
    <div style={S.root}>
      {toast && <div style={{...S.toast, background:toast.tipo==="error"?"#ef4444":"#10b981"}}>{toast.msg}</div>}

      {/* LOGIN ADMIN MODAL */}
      {showAdminLogin && (
        <div style={S.overlay}>
          <div style={S.modal}>
            <div style={S.modalTitle}>🔐 Acceso Administrador</div>
            <input style={S.input} type="password" placeholder="Contraseña" value={adminPass}
              onChange={e=>setAdminPass(e.target.value)} onKeyDown={e=>e.key==="Enter"&&loginAdmin()} />
            {adminError && <div style={{color:"#ef4444",fontSize:13,marginTop:4}}>{adminError}</div>}
            <button style={S.btnPrimario} onClick={loginAdmin}>Ingresar</button>
            <button style={S.btnLimpiar} onClick={()=>{setShowAdminLogin(false);setAdminPass("");setAdminError("");}}>Cancelar</button>
            <div style={{fontSize:11,color:"#475569",textAlign:"center",marginTop:8}}>Contraseña demo: <b style={{color:"#94a3b8"}}>roma2024</b></div>
          </div>
        </div>
      )}

      {/* HEADER */}
      <header style={S.header}>
        <div style={S.headerInner}>
          <div style={S.logo}>
            <div style={S.logoCircle}>R</div>
            <div>
              <div style={S.logoText}>Distribuidora Roma</div>
              <div style={S.logoSub}>Lista de Precios</div>
            </div>
          </div>
          {isAdmin
            ? <button style={S.adminBadgeOn} onClick={()=>{setIsAdmin(false);setPantalla("catalogo");}}>👑 Admin ✕</button>
            : <button style={S.adminBadgeOff} onClick={()=>setShowAdminLogin(true)}>🔐 Admin</button>
          }
        </div>
      </header>

      {/* NAV */}
      <nav style={S.tabs}>
        {[
          {id:"catalogo", icon:"🏪", label:"Catálogo"},
          {id:"carrito", icon:"🛒", label: cantCarrito>0?`Carrito (${cantCarrito})`:"Carrito"},
          {id:"ventas", icon:"📋", label:"Ventas"},
          {id:"reporte", icon:"📊", label:"Reporte"},
          ...(isAdmin ? [{id:"admin",icon:"⚙️",label:"Admin"}] : []),
        ].map(t => (
          <button key={t.id} style={{...S.tab,...(pantalla===t.id?S.tabOn:{})}} onClick={()=>{setPantalla(t.id);setVentaDetalle(null);}}>
            <span style={{fontSize:16}}>{t.icon}</span>
            <span style={S.tabLabel}>{t.label}</span>
          </button>
        ))}
      </nav>

      <main style={S.main}>

        {/* ═══ CATÁLOGO ═══ */}
        {pantalla==="catalogo" && (
          <div>
            <div style={S.sectionHead}>
              <h2 style={S.sectionTitle}>Lista de Precios</h2>
              <span style={S.badge}>{productosFiltrados.length} prod.</span>
            </div>

            <div style={S.searchWrap}>
              <span style={{marginRight:8}}>🔍</span>
              <input style={S.searchIn} placeholder="Buscar por nombre o código..." value={busqueda} onChange={e=>setBusqueda(e.target.value)} />
              {busqueda && <button style={S.clearBtn} onClick={()=>setBusqueda("")}>✕</button>}
            </div>

            <div style={S.chips}>
              {CATEGORIAS.map(c => (
                <button key={c} style={{...S.chip,...(categoriaFiltro===c?S.chipOn:{})}} onClick={()=>setCategoriaFiltro(c)}>
                  {c==="Snacks"?"🍿 ":c==="Especias"?"🧂 ":c==="Limpieza"?"🧹 ":c==="Fiambreria"?"🥩 ":""}{c}
                </button>
              ))}
            </div>

            <div style={S.grid}>
              {productosFiltrados.map(p => (
                <div key={p.id} style={{...S.card,...(p.stock===0?S.cardOff:{})}}>
                  <div style={S.cardTop}>
                    <span style={S.cardEmoji}>{p.emoji}</span>
                    <span style={S.cardCodigo}>{p.codigo}</span>
                  </div>
                  <div style={S.cardNombre}>{p.nombre}</div>
                  <div style={S.cardDetalle}>{p.detalle}</div>
                  <div style={S.cardPrecio}>{$(p.precio)}</div>
                  <div style={{...S.stockTag, background:p.stock>50?"#d1fae5":p.stock>0?"#fef3c7":"#fee2e2", color:p.stock>50?"#065f46":p.stock>0?"#92400e":"#991b1b"}}>
                    {p.stock>0?`📦 ${p.stock}`:"❌ Sin stock"}
                  </div>
                  <button style={{...S.btnAgregar,...(p.stock===0?S.btnOff:{})}} onClick={()=>agregar(p)} disabled={p.stock===0}>
                    {p.stock===0?"Sin stock":"+ Agregar"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ═══ CARRITO ═══ */}
        {pantalla==="carrito" && (
          <div>
            <h2 style={S.sectionTitle}>Nueva Venta</h2>
            <div style={{marginBottom:16}}>
              <label style={S.label}>👤 Cliente</label>
              <input style={S.input} placeholder="Nombre del cliente (opcional)" value={cliente} onChange={e=>setCliente(e.target.value)} />
            </div>
            {carrito.length===0 ? (
              <div style={S.empty}>
                <div style={{fontSize:52}}>🛒</div>
                <p style={{color:"#64748b"}}>El carrito está vacío</p>
                <button style={S.btnSec} onClick={()=>setPantalla("catalogo")}>Ir al catálogo</button>
              </div>
            ) : (<>
              {carrito.map(item=>(
                <div key={item.id} style={S.cartItem}>
                  <span style={{fontSize:22}}>{item.emoji}</span>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontWeight:700,fontSize:13,color:"#f1f5f9",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{item.nombre}</div>
                    <div style={{fontSize:11,color:"#64748b"}}>{item.codigo} · {$(item.precio)}/u</div>
                  </div>
                  <div style={S.cantRow}>
                    <button style={S.btnQ} onClick={()=>cambiarCant(item.id,-1)}>−</button>
                    <span style={{minWidth:20,textAlign:"center",fontWeight:700}}>{item.cantidad}</span>
                    <button style={S.btnQ} onClick={()=>cambiarCant(item.id,1)}>+</button>
                  </div>
                  <span style={{fontSize:13,fontWeight:700,color:"#34d399",minWidth:70,textAlign:"right"}}>{$(item.precio*item.cantidad)}</span>
                  <button style={{background:"none",border:"none",color:"#ef4444",cursor:"pointer",fontSize:16,padding:4}} onClick={()=>setCarrito(prev=>prev.filter(i=>i.id!==item.id))}>✕</button>
                </div>
              ))}
              <div style={S.totalBox}>
                <div style={{display:"flex",justifyContent:"space-between",color:"#94a3b8",fontSize:14,marginBottom:8}}>
                  <span>{cantCarrito} artículos</span><span>{$(totalCarrito)}</span>
                </div>
                <div style={{display:"flex",justifyContent:"space-between",fontWeight:800,fontSize:18,color:"#f1f5f9",paddingTop:10,borderTop:"1px solid #334155",marginBottom:16}}>
                  <span>TOTAL</span><span style={{color:"#34d399"}}>{$(totalCarrito)}</span>
                </div>
                <button style={S.btnConfirmar} onClick={confirmarVenta}>✅ Confirmar Venta</button>
                <button style={S.btnLimpiar} onClick={()=>setCarrito([])}>🗑 Vaciar carrito</button>
              </div>
            </>)}
          </div>
        )}

        {/* ═══ VENTAS ═══ */}
        {pantalla==="ventas" && !ventaDetalle && (
          <div>
            <h2 style={S.sectionTitle}>Ventas del Día</h2>
            <div style={S.resumenDia}>
              <div style={{textAlign:"center",flex:1}}>
                <div style={{fontSize:28,fontWeight:800,color:"#fff"}}>{ventasHoy.length}</div>
                <div style={{fontSize:11,color:"#bfdbfe"}}>Ventas hoy</div>
              </div>
              <div style={{width:1,background:"rgba(255,255,255,0.2)",margin:"0 12px"}} />
              <div style={{textAlign:"center",flex:2}}>
                <div style={{fontSize:20,fontWeight:800,color:"#fff"}}>{$(totalHoy)}</div>
                <div style={{fontSize:11,color:"#bfdbfe"}}>Total facturado</div>
              </div>
            </div>
            {ventas.length===0 ? (
              <div style={S.empty}><div style={{fontSize:52}}>📋</div><p style={{color:"#64748b"}}>Sin ventas aún</p></div>
            ) : ventasPorDia.map(g=>(
              <div key={g.fecha} style={{marginBottom:20}}>
                <div style={{display:"flex",justifyContent:"space-between",paddingBottom:8,borderBottom:"1px solid #334155",marginBottom:8}}>
                  <span style={{fontSize:13,fontWeight:700,color:"#94a3b8",textTransform:"capitalize"}}>{fechaDia(g.fecha)}</span>
                  <span style={{fontSize:12,color:"#60a5fa"}}>{$(g.total)} · {g.ventas.length} ventas</span>
                </div>
                {g.ventas.map(v=>(
                  <div key={v.id} style={S.ventaRow} onClick={()=>setVentaDetalle(v)}>
                    <div style={{flex:1}}>
                      <div style={{fontWeight:600,fontSize:14,color:"#f1f5f9"}}>👤 {v.cliente}</div>
                      <div style={{fontSize:12,color:"#64748b",marginTop:2}}>{new Date(v.fecha).toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit"})} · {v.items.length} producto{v.items.length!==1?"s":""}</div>
                    </div>
                    <span style={{fontWeight:700,color:"#34d399",fontSize:15}}>{$(v.total)}</span>
                    <span style={{color:"#475569",fontSize:20,marginLeft:6}}>›</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* ═══ DETALLE VENTA ═══ */}
        {pantalla==="ventas" && ventaDetalle && (
          <div>
            <button style={{background:"none",border:"none",color:"#60a5fa",fontSize:15,fontWeight:600,cursor:"pointer",padding:"0 0 16px 0"}} onClick={()=>setVentaDetalle(null)}>← Volver</button>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
              <h2 style={S.sectionTitle}>Detalle de Venta</h2>
              <span style={{background:"#334155",color:"#94a3b8",padding:"3px 10px",borderRadius:8,fontSize:12,fontFamily:"monospace"}}>#{ventaDetalle.id}</span>
            </div>
            <div style={{background:"#1e293b",borderRadius:14,padding:16,marginBottom:16,border:"1px solid #334155"}}>
              {[["📅 Fecha",fechaHora(ventaDetalle.fecha)],["👤 Cliente",ventaDetalle.cliente]].map(([k,v])=>(
                <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:"1px solid #0f172a",fontSize:14,color:"#94a3b8",gap:16}}>
                  <span>{k}</span><span style={{color:"#f1f5f9",textAlign:"right"}}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{background:"#1e293b",borderRadius:14,padding:16,marginBottom:16,border:"1px solid #334155"}}>
              <div style={{fontSize:12,fontWeight:700,color:"#64748b",marginBottom:12,textTransform:"uppercase",letterSpacing:"0.5px"}}>Productos</div>
              {ventaDetalle.items.map((it,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",borderBottom:"1px solid #0f172a"}}>
                  <span style={{fontSize:20}}>{it.emoji}</span>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:600,fontSize:14,color:"#f1f5f9"}}>{it.nombre}</div>
                    <div style={{fontSize:11,color:"#64748b"}}>{it.codigo} · {it.cantidad} × {$(it.precio)}</div>
                  </div>
                  <span style={{fontWeight:700,color:"#34d399",fontSize:14}}>{$(it.precio*it.cantidad)}</span>
                </div>
              ))}
            </div>
            <div style={{background:"linear-gradient(135deg,#064e3b,#065f46)",borderRadius:14,padding:"16px 20px",display:"flex",justifyContent:"space-between",alignItems:"center",border:"1px solid #10b981"}}>
              <span style={{fontWeight:700,color:"#6ee7b7"}}>TOTAL</span>
              <span style={{fontSize:22,fontWeight:800,color:"#34d399"}}>{$(ventaDetalle.total)}</span>
            </div>
          </div>
        )}

        {/* ═══ REPORTE ═══ */}
        {pantalla==="reporte" && (
          <div>
            <h2 style={S.sectionTitle}>Informe Mensual</h2>
            <div style={{marginBottom:20}}>
              <label style={S.label}>📅 Período</label>
              <input type="month" style={S.input} value={mesReporte} onChange={e=>setMesReporte(e.target.value)} />
            </div>
            {ventasMes.length===0 ? (
              <div style={S.empty}><div style={{fontSize:52}}>📊</div><p style={{color:"#64748b"}}>Sin ventas en este período</p></div>
            ) : (<>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:20}}>
                {[
                  {icon:"💰",val:$(reporte.total),lab:"Facturación"},
                  {icon:"🧾",val:reporte.cant,lab:"Ventas"},
                  {icon:"📈",val:$(reporte.ticket),lab:"Ticket Prom."},
                  {icon:"📅",val:reporte.dias,lab:"Días activos"},
                ].map(k=>(
                  <div key={k.lab} style={{background:"#1e293b",borderRadius:16,padding:16,border:"1px solid #334155",textAlign:"center"}}>
                    <div style={{fontSize:24,marginBottom:4}}>{k.icon}</div>
                    <div style={{fontSize:17,fontWeight:800,color:"#f1f5f9",marginBottom:2}}>{k.val}</div>
                    <div style={{fontSize:11,color:"#64748b",textTransform:"uppercase",letterSpacing:"0.5px"}}>{k.lab}</div>
                  </div>
                ))}
              </div>
              <div style={{background:"#1e293b",borderRadius:16,padding:16,border:"1px solid #334155",marginBottom:16}}>
                <div style={{fontSize:12,fontWeight:700,color:"#64748b",textTransform:"uppercase",letterSpacing:"0.5px",marginBottom:12}}>🏆 Ranking de Productos</div>
                {reporte.ranking.map((p,i)=>(
                  <div key={p.nombre} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 0",borderBottom:"1px solid #0f172a"}}>
                    <span style={{fontSize:16,fontWeight:800,color:["#f59e0b","#94a3b8","#b45309"][i]||"#475569",minWidth:20}}>{i+1}</span>
                    <span style={{fontSize:20}}>{p.emoji}</span>
                    <div style={{flex:1}}>
                      <div style={{fontSize:13,fontWeight:600,color:"#f1f5f9"}}>{p.nombre}</div>
                      <div style={{height:4,background:"#334155",borderRadius:4,marginTop:4,overflow:"hidden"}}>
                        <div style={{height:"100%",background:i===0?"#f59e0b":i===1?"#94a3b8":i===2?"#b45309":"#3b82f6",width:`${(p.total/reporte.ranking[0].total)*100}%`,borderRadius:4}} />
                      </div>
                    </div>
                    <span style={{fontSize:12,fontWeight:700,color:"#34d399",minWidth:80,textAlign:"right"}}>{$(p.total)}</span>
                  </div>
                ))}
              </div>
            </>)}
          </div>
        )}

        {/* ═══ PANEL ADMIN ═══ */}
        {pantalla==="admin" && isAdmin && (
          <div>
            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:20}}>
              <div style={{fontSize:28}}>⚙️</div>
              <div>
                <h2 style={{...S.sectionTitle,margin:0}}>Panel Administrador</h2>
                <div style={{fontSize:12,color:"#64748b"}}>Gestión de productos y precios</div>
              </div>
            </div>

            {/* Sub-tabs admin */}
            <div style={{display:"flex",gap:8,marginBottom:20}}>
              {[["productos","📦 Productos"],["nuevo","➕ Nuevo"]].map(([k,l])=>(
                <button key={k} style={{...S.chip,...(adminTab===k?S.chipOn:{})}} onClick={()=>{setAdminTab(k);if(k==="nuevo")abrirNuevo();}}>
                  {l}
                </button>
              ))}
            </div>

            {/* Lista de productos */}
            {adminTab==="productos" && (
              <div>
                {productos.map(p=>(
                  <div key={p.id} style={{...S.cartItem, alignItems:"flex-start"}}>
                    <span style={{fontSize:20,marginTop:2}}>{p.emoji}</span>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontWeight:700,fontSize:13,color:"#f1f5f9"}}>{p.nombre}</div>
                      <div style={{fontSize:11,color:"#64748b"}}>{p.codigo} · {p.detalle}</div>
                      <div style={{fontSize:13,color:"#34d399",fontWeight:700,marginTop:2}}>{$(p.precio)} <span style={{color:"#64748b",fontSize:11}}>· stock: {p.stock}</span></div>
                    </div>
                    <div style={{display:"flex",flexDirection:"column",gap:6}}>
                      <button style={{...S.btnQ,background:"#1d4ed8",color:"#fff",width:52,fontSize:11,fontWeight:700}} onClick={()=>{abrirEditar(p);setAdminTab("nuevo");}}>✏️ Edit</button>
                      <button style={{...S.btnQ,background:"#7f1d1d",color:"#fca5a5",width:52,fontSize:11,fontWeight:700}} onClick={()=>eliminarProducto(p.id)}>🗑 Del</button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Formulario nuevo/editar */}
            {adminTab==="nuevo" && (
              <div style={{background:"#1e293b",borderRadius:16,padding:20,border:"1px solid #334155"}}>
                <div style={{fontWeight:700,fontSize:16,color:"#f1f5f9",marginBottom:16}}>
                  {modoForm==="nuevo"?"➕ Nuevo Producto":"✏️ Editar: "+formProd.nombre}
                </div>
                {[
                  {key:"nombre",label:"Nombre del producto",placeholder:"Ej: Maní salado"},
                  {key:"detalle",label:"Detalle / Presentación",placeholder:"Ej: 100 g"},
                  {key:"precio",label:"Precio ($)",placeholder:"Ej: 5500",type:"number"},
                  {key:"stock",label:"Stock disponible",placeholder:"Ej: 500",type:"number"},
                  {key:"emoji",label:"Emoji",placeholder:"🍿"},
                ].map(f=>(
                  <div key={f.key} style={{marginBottom:12}}>
                    <label style={S.label}>{f.label}</label>
                    <input style={S.input} type={f.type||"text"} placeholder={f.placeholder}
                      value={formProd[f.key]||""} onChange={e=>setFormProd(prev=>({...prev,[f.key]:e.target.value}))} />
                  </div>
                ))}
                <div style={{marginBottom:16}}>
                  <label style={S.label}>Categoría</label>
                  <select style={{...S.input,cursor:"pointer"}} value={formProd.categoria||"Snacks"}
                    onChange={e=>setFormProd(prev=>({...prev,categoria:e.target.value}))}>
                    {["Snacks","Especias","Limpieza","Fiambreria"].map(c=><option key={c}>{c}</option>)}
                  </select>
                </div>
                <button style={S.btnConfirmar} onClick={guardarProducto}>
                  {modoForm==="nuevo"?"➕ Agregar Producto":"💾 Guardar Cambios"}
                </button>
                {modoForm==="editar" && (
                  <button style={S.btnLimpiar} onClick={()=>{setModoForm("nuevo");setEditando(null);setFormProd({});setAdminTab("productos");}}>
                    Cancelar edición
                  </button>
                )}
              </div>
            )}
          </div>
        )}

      </main>
    </div>
  );
}

// ─── ESTILOS ──────────────────────────────────────────────────────────────────
const S = {
  root: { minHeight:"100vh", background:"#0f172a", color:"#f1f5f9", fontFamily:"'Segoe UI',system-ui,sans-serif", maxWidth:480, margin:"0 auto", position:"relative" },
  toast: { position:"fixed", top:16, left:"50%", transform:"translateX(-50%)", padding:"10px 20px", borderRadius:12, color:"#fff", fontWeight:600, fontSize:14, zIndex:9999, boxShadow:"0 4px 20px rgba(0,0,0,0.5)", whiteSpace:"nowrap" },
  overlay: { position:"fixed", inset:0, background:"rgba(0,0,0,0.7)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:1000, padding:20 },
  modal: { background:"#1e293b", borderRadius:20, padding:28, width:"100%", maxWidth:340, border:"1px solid #334155", display:"flex", flexDirection:"column", gap:12 },
  modalTitle: { fontSize:18, fontWeight:800, color:"#f1f5f9", textAlign:"center" },
  header: { background:"linear-gradient(135deg,#7c1d1d,#b91c1c)", padding:"14px 18px", borderBottom:"1px solid rgba(255,255,255,0.1)" },
  headerInner: { display:"flex", justifyContent:"space-between", alignItems:"center" },
  logo: { display:"flex", alignItems:"center", gap:10 },
  logoCircle: { width:40, height:40, borderRadius:12, background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, fontWeight:900, color:"#fff" },
  logoText: { fontSize:17, fontWeight:800, color:"#fff", letterSpacing:"-0.3px" },
  logoSub: { fontSize:11, color:"#fca5a5" },
  adminBadgeOff: { background:"rgba(255,255,255,0.1)", border:"1px solid rgba(255,255,255,0.2)", color:"#fca5a5", padding:"6px 12px", borderRadius:20, fontSize:12, fontWeight:600, cursor:"pointer" },
  adminBadgeOn: { background:"#fef3c7", border:"none", color:"#92400e", padding:"6px 12px", borderRadius:20, fontSize:12, fontWeight:700, cursor:"pointer" },
  tabs: { display:"flex", background:"#1e293b", borderBottom:"1px solid #334155", overflowX:"auto" },
  tab: { flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:2, padding:"10px 4px", background:"none", border:"none", color:"#64748b", fontSize:10, fontWeight:600, cursor:"pointer", whiteSpace:"nowrap", minWidth:60 },
  tabOn: { color:"#f87171", borderBottom:"2px solid #ef4444" },
  tabLabel: { fontSize:9, letterSpacing:"0.5px", textTransform:"uppercase" },
  main: { padding:"16px 14px", paddingBottom:80 },
  sectionHead: { display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14 },
  sectionTitle: { fontSize:20, fontWeight:700, color:"#f1f5f9", margin:0 },
  badge: { background:"#7f1d1d", color:"#fca5a5", padding:"3px 10px", borderRadius:20, fontSize:12, fontWeight:600 },
  searchWrap: { display:"flex", alignItems:"center", background:"#1e293b", borderRadius:12, padding:"10px 14px", marginBottom:12, border:"1px solid #334155" },
  searchIn: { flex:1, background:"none", border:"none", color:"#f1f5f9", fontSize:14, outline:"none" },
  clearBtn: { background:"none", border:"none", color:"#64748b", cursor:"pointer", fontSize:14, padding:2 },
  chips: { display:"flex", gap:8, marginBottom:16, overflowX:"auto", paddingBottom:4 },
  chip: { padding:"6px 12px", borderRadius:20, border:"1px solid #334155", background:"#1e293b", color:"#94a3b8", fontSize:12, fontWeight:500, cursor:"pointer", whiteSpace:"nowrap" },
  chipOn: { background:"#7f1d1d", borderColor:"#ef4444", color:"#fca5a5" },
  grid: { display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 },
  card: { background:"#1e293b", borderRadius:14, padding:12, border:"1px solid #334155", display:"flex", flexDirection:"column", gap:6 },
  cardOff: { opacity:0.45 },
  cardTop: { display:"flex", justifyContent:"space-between", alignItems:"center" },
  cardEmoji: { fontSize:26 },
  cardCodigo: { fontSize:10, color:"#475569", fontFamily:"monospace", background:"#0f172a", padding:"2px 6px", borderRadius:6 },
  cardNombre: { fontWeight:700, fontSize:13, color:"#f1f5f9", lineHeight:1.3 },
  cardDetalle: { fontSize:11, color:"#64748b" },
  cardPrecio: { fontSize:16, fontWeight:800, color:"#f87171" },
  stockTag: { display:"inline-block", padding:"2px 8px", borderRadius:8, fontSize:11, fontWeight:600, alignSelf:"flex-start" },
  btnAgregar: { background:"linear-gradient(135deg,#991b1b,#dc2626)", color:"#fff", border:"none", borderRadius:10, padding:"8px 0", fontWeight:700, fontSize:13, cursor:"pointer", width:"100%", marginTop:2 },
  btnOff: { background:"#374151", color:"#6b7280", cursor:"not-allowed" },
  label: { display:"block", fontSize:12, fontWeight:600, color:"#94a3b8", marginBottom:5 },
  input: { width:"100%", background:"#0f172a", border:"1px solid #334155", borderRadius:10, padding:"10px 12px", color:"#f1f5f9", fontSize:14, outline:"none", boxSizing:"border-box" },
  empty: { textAlign:"center", padding:"52px 0", display:"flex", flexDirection:"column", alignItems:"center", gap:8 },
  btnSec: { background:"#1e293b", border:"1px solid #334155", color:"#94a3b8", padding:"10px 20px", borderRadius:10, cursor:"pointer", fontSize:13, fontWeight:600 },
  cartItem: { background:"#1e293b", borderRadius:12, padding:"12px 14px", display:"flex", alignItems:"center", gap:10, marginBottom:8, border:"1px solid #334155" },
  cantRow: { display:"flex", alignItems:"center", gap:6 },
  btnQ: { background:"#334155", border:"none", color:"#f1f5f9", width:26, height:26, borderRadius:8, fontSize:15, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" },
  totalBox: { background:"#1e293b", borderRadius:16, padding:18, border:"1px solid #334155", marginTop:8 },
  btnConfirmar: { width:"100%", background:"linear-gradient(135deg,#991b1b,#dc2626)", color:"#fff", border:"none", borderRadius:12, padding:"14px 0", fontWeight:800, fontSize:16, cursor:"pointer", marginBottom:8 },
  btnLimpiar: { width:"100%", background:"none", border:"1px solid #334155", color:"#64748b", borderRadius:12, padding:"10px 0", fontWeight:600, fontSize:14, cursor:"pointer" },
  btnPrimario: { background:"linear-gradient(135deg,#991b1b,#dc2626)", color:"#fff", border:"none", borderRadius:10, padding:"12px 0", fontWeight:700, fontSize:15, cursor:"pointer" },
  resumenDia: { display:"flex", background:"linear-gradient(135deg,#7f1d1d,#b91c1c)", borderRadius:16, padding:"18px 20px", marginBottom:20, alignItems:"center" },
  ventaRow: { background:"#1e293b", borderRadius:12, padding:"12px 14px", display:"flex", alignItems:"center", marginBottom:8, cursor:"pointer", border:"1px solid #334155" },
};
