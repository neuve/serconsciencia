// Backend de la caja de suscripción: el Apps Script de inessentia.mx, que guarda el formulario
// en una hoja de Google. Estos dos valores se copiaron tal cual de
// /Users/neuve/inessentia/sitio/src/data/red-config.ts (RI_API y RI_TOKEN) el 2026-12-06.
// Si inessentia.mx cambia de despliegue o de token, hay que actualizarlos aquí.
// El token es un filtro contra spam, no un secreto: viaja en el navegador de cualquiera.
export const RI_API =
  'https://script.google.com/macros/s/AKfycbycOyYKXloAQYnkGXoDHYxMJgd__BOnnP_AepTObUvHpk8JH_VWz4bLJYVbdOQOiM-NFg/exec';
export const RI_TOKEN = 'inessentia-red-2026';
