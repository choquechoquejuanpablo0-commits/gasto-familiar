// =========================================================
// auth.js - Control de sesión (login/registro) con Supabase Auth
// =========================================================

async function registrar(email, password) {
  const { data, error } = await supabase.auth.signUp({ email, password });
  return { data, error };
}

async function iniciarSesion(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  return { data, error };
}

async function cerrarSesion() {
  await supabase.auth.signOut();
  window.location.href = "login.html";
}

// ¿Estamos en login.html o en el resto de la app?
function enPaginaLogin() {
  return window.location.pathname.endsWith("login.html");
}

// Revisa la sesión actual al cargar la página y redirige si hace falta
async function verificarSesion() {
  const { data: { session } } = await supabase.auth.getSession();

  if (!session && !enPaginaLogin()) {
    window.location.href = "login.html";
  }

  if (session && enPaginaLogin()) {
    window.location.href = "index.html";
  }
}

verificarSesion();

// Reacciona a cambios de sesión (login, logout, expiración de token, etc.)
supabase.auth.onAuthStateChange((event, session) => {
  if (!session && !enPaginaLogin()) {
    window.location.href = "login.html";
  }
});