// Google Tag Manager con el Modo de consentimiento v2 (spec site-analytics, decisión H-23).
//
// Orden obligatorio en <head>, en un único script síncrono:
//   1. gtag('consent', 'default', …) con todo denegado: sin consentimiento no hay cookies de analítica;
//   2. si el visitante ya decidió (localStorage «hub-consent»), se restaura su decisión;
//   3. fragmento oficial de Tag Manager (evento gtm.js, que el contenedor necesita para disparar),
//      diferido hasta que la página ha cargado (H-45): no compite con la imagen principal ni con el
//      JavaScript del sitio. Lo que se envíe antes (vistas de página) espera en dataLayer.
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
    // El evento gtm.js va a dataLayer al principio, como en el fragmento oficial, para que el orden de los
    // eventos no cambie; solo se retrasa la descarga del contenedor.
    `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var done=false;` +
      `function load(){if(done)return;done=true;var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';` +
      `j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);}` +
      `function later(){if('requestIdleCallback' in w){w.requestIdleCallback(load,{timeout:2000})}else{setTimeout(load,1)}}` +
      `if(d.readyState==='complete'){later()}else{w.addEventListener('load',later,{once:true})}})(window,document,'script','dataLayer','${id}');`,
  ].join('\n')
}
