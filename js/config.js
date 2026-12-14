/* ==========================================================================
   config.js — AJUSTES DE LA VERSIÓN PÚBLICA (se pueden cambiar sin programar)
   Para cambiar algo desde la web de GitHub: abre este archivo, pulsa el lápiz
   (Edit), cambia el valor entre comillas y pulsa «Commit changes».
   ========================================================================== */
window.Alki = window.Alki || {};

// Modo demostración: con «?demo» en la dirección (p. ej. .../Alki-APP/?demo) la app
// funciona con datos ficticios en el navegador, sin Firebase y sin tocar los datos reales.
Alki.demo = /[?&]demo\b/.test(location.search);

// Entorno de pruebas: con «?prueba» (p. ej. app.alkirentals.com/?prueba) la app usa
// un proyecto de Firebase aparte («Alki App Pruebas») con datos 100 % ficticios.
// Los datos se guardan en el servidor, pero nunca se mezclan con los reales.
// No pide confirmar el correo, porque las cuentas de prueba usan correos ficticios.
Alki.prueba = !Alki.demo && /[?&]prueba\b/.test(location.search);
// Lo que se añade a la cartera ficticia del entorno de pruebas
Alki.datosPrueba = {
  // Residente de prueba: el profesor (habitación libre Aza14-H2 de la cartera ficticia)
  contratos: 'Aza14-H2;002. Calle del Azahar 14 P3 (Aza14) - Josep Martí;Lucas Aguilera;rooms;active;01/09/2026;31/08/2027;345,00;690,00',
  inquilinos: 'Lucas Aguilera;lucasaguilera@alki.casa;600 000 100;;Inquilino - Aza14 H2 -;;active;up_to_date',
  // Personas del equipo que el encargado da de alta solas al conectarse
  equipo: [{ id: 'eq-lucas-aguilera', nombre: 'Lucas Aguilera', email: 'lucasaguilera@alki.casa', puesto: 'Profesor (acceso de evaluación)' }]
};

Alki.config = {
  // Muestra la franja «Versión de prueba» y el botón «Tu opinión»
  modoPrueba: true,

  // Dónde se envían las opiniones. Si pones el enlace de un Google Forms o
  // Tally, el botón lo abre. Si lo dejas vacío, se abre un correo a esta dirección.
  opinionUrl: '',
  opinionCorreo: 'daniel@alki.casa',

  // Estadísticas de uso. proveedor: 'ga4' (Google Analytics), 'umami' o 'cloudflare'.
  //  · ga4: id = «G-XXXXXXXXXX». Usa cookies → se pide permiso antes de medir.
  //  · umami: id = el «website ID» de Umami (sin cookies, no hace falta permiso).
  //  · cloudflare: id = el «token» de Cloudflare Web Analytics (sin cookies).
  // Mientras id esté vacío no se mide nada.
  analitica: { proveedor: 'ga4', id: '' },

  // Firebase: datos compartidos del panel del equipo. Mientras esté vacío, cada
  // móvil guarda su propia copia (modo demostración). Se rellena con los datos
  // de «Configuración del proyecto → Tus apps → Web» en console.firebase.google.com
  firebase: Alki.demo ? {} : Alki.prueba ? {
    apiKey: 'AIzaSyBWcTIYs3V5rHgALOR_oNcxgRl_vWNycuE', authDomain: 'alki-app-pruebas.firebaseapp.com', projectId: 'alki-app-pruebas',
    storageBucket: 'alki-app-pruebas.firebasestorage.app', messagingSenderId: '328115762863', appId: '1:328115762863:web:cf5d8bda8faf34a93c465a'
  } : { apiKey: 'AIzaSyBeQALOHfmJbMBdSDZITuH430AF5AV2MOI', authDomain: 'alki-app-1bd26.firebaseapp.com', projectId: 'alki-app-1bd26', appId: '1:459664611165:web:295ec4486e12227bfd3ab4' }
};
