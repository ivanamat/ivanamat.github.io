---
title: Iván Amat · macOS apps
layout: page
sidebar: false
aside: false
search: false
head:
  - - script
    - {}
    - |
      // Redirección inicial por idioma (H-03): idioma guardado por el usuario > idioma del navegador
      // (es* → es) > inglés. Ruta relativa para funcionar con cualquier `base`.
      (function () {
        var supported = ['es', 'en'], lang
        try { lang = localStorage.getItem('hub-lang') } catch (e) {}
        if (supported.indexOf(lang) < 0) {
          var prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']
          lang = String(prefs[0] || '').toLowerCase().indexOf('es') === 0 ? 'es' : 'en'
        }
        location.replace(lang + '/')
      })()
---

<div class="lang-choice">

# Apps para macOS · macOS apps

[Español](./es/) · [English](./en/)

</div>

<style>
.lang-choice { text-align: center; padding: 96px 24px; }
.lang-choice h1 { font-size: 28px; margin-bottom: 24px; }
.lang-choice p { font-size: 20px; }
</style>
