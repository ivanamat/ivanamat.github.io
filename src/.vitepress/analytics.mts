// Google Tag Manager con el Modo de consentimiento v2 (spec site-analytics, decisión H-23).
//
// Orden obligatorio en <head>, en un único script síncrono:
//   1. gtag('consent', 'default', …) con todo denegado: sin consentimiento no hay cookies de analítica;
//   2. si el visitante ya decidió (localStorage «hub-consent»), se restaura su decisión;
//   3. fragmento oficial de Tag Manager (evento gtm.js, que el contenedor necesita para disparar).
//
// No se incluye el <noscript> de Tag Manager: sin JavaScript no se puede pedir consentimiento, así
// que tampoco se mide.
export const GTM_ID = 'GTM-PD2KCFR2'
export const CONSENT_KEY = 'hub-consent'

export function analyticsHeadScript(id: string = GTM_ID): string {
  if (!/^GTM-[A-Z0-9]+$/.test(id)) throw new Error(`ID de Tag Manager no válido: ${id}`)
  return [
    `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}`,
    `gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});`,
    `try{if(localStorage.getItem('${CONSENT_KEY}')==='granted'){gtag('consent','update',{analytics_storage:'granted'});}}catch(e){}`,
    `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});` +
      `var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;` +
      `j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');`,
  ].join('\n')
}
