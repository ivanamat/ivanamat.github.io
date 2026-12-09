---
title: Iván Amat · DevSecOps / AI Engineering
titleTemplate: false
description: Iván Amat, DevSecOps and AI Engineering · Arquitectura cloud-native y desarrollo asistido por IA con Spec-Driven Development (SDD). Native macOS apps.
layout: page
sidebar: false
aside: false
search: false
head:
  - - script
    - {}
    - |
      // Redirección inicial por idioma, igual que en /macos/ (domain.mts): idioma guardado > idioma del
      // navegador (es, en, fr, de, pt*, zh*) > español.
      (function () {
        var supported = ['es', 'en', 'fr', 'de', 'pt', 'zh'], lang
        try { lang = localStorage.getItem('hub-lang') } catch (e) {}
        if (supported.indexOf(lang) < 0) {
          var prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']
          var first = String(prefs[0] || '').toLowerCase().slice(0, 2)
          lang = supported.indexOf(first) >= 0 ? first : 'es'
        }
        // Conserva la consulta y el ancla (utm_*, gtm_debug de Tag Assistant…).
        location.replace(lang + '/' + location.search + location.hash)
      })()
---

<div class="lang-choice">

# Iván Amat

[Español](./es/) · [English](./en/) · [Français](./fr/) · [Deutsch](./de/) · [Português](./pt/) · [简体中文](./zh/)

</div>

<style>
.lang-choice { text-align: center; padding: 96px 24px; }
.lang-choice h1 { font-size: 28px; margin-bottom: 24px; }
.lang-choice p { font-size: 20px; }
</style>
