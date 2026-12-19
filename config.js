/* Conexión de la sala en vivo (Supabase Realtime).
   Copie aquí la URL del proyecto y la clave pública (anon / publishable) desde
   Supabase › Project Settings › API. La clave pública está pensada para ir en el navegador.
   Si quedan vacías, las sesiones funcionan igual, pero sin sincronizar celulares. */
window.AULA_SUPABASE = {
  url: 'https://tadaoxkriggbbsehyidd.supabase.co',
  key: 'sb_publishable_BtK-ZzH_haG24yUcWsiUNw_IiuKZEgY'
};

/* Enlace de regreso al índice de sesiones (solo en el sitio web). */
if (location.pathname.indexOf('/sesiones/') >= 0) {
  window.AULA_INDICE = '../index.html';
  addEventListener('DOMContentLoaded', function () {
    var tries = 0, t = setInterval(function () {
      var box = document.querySelector('#aulaEntry .ae-card') || document.querySelector('#aulaEntry > div') || document.querySelector('#aulaEntry');
      if (box && !document.getElementById('aulaVolverIndice')) {
        var a = document.createElement('a'); a.id = 'aulaVolverIndice'; a.href = '../index.html'; a.textContent = '← Volver a todas las sesiones';
        a.style.cssText = 'display:block;margin:14px auto 0;text-align:center;color:#E7C98B;font:600 13px Montserrat,sans-serif;text-decoration:underline';
        box.appendChild(a); clearInterval(t);
      } else if (++tries > 40) clearInterval(t);
    }, 150);
  });
}
