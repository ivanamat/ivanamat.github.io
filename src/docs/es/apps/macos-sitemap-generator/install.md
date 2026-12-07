---
title: Instalar Sitemap Generator
description: Requisitos, descarga de la última versión e instalación de Sitemap Generator para macOS.
---

# Instalar Sitemap Generator

<DownloadButton app="macos-sitemap-generator" />

## Requisitos

- **macOS 15 Sequoia** o posterior.
- Un Mac con **Apple Silicon** o **Intel**.
- Unos 20 MB de espacio libre.

::: info Idioma de la aplicación
La aplicación está disponible en **español**.
:::

## Última versión

<!-- download:start -->
<!-- Bloque generado automáticamente en cada versión; no lo edites a mano. -->

- **Versión:** 0.1.0 (publicada el 2026-12-05)
- **Descarga:** [AMAT-Sitemap-Generator-0.1.0.dmg](https://github.com/ivanamat/ivanamat.github.io/releases/download/macos-sitemap-generator-v0.1.0/AMAT-Sitemap-Generator-0.1.0.dmg)
- **SHA-256:** `7add35574b5f43411573ef33ee43a65c3c9a5117b85adc30716a6a67e34d7eb9`
- [Todas las versiones](https://github.com/ivanamat/ivanamat.github.io/releases?q=macos-sitemap-generator-v&expanded=true)

<!-- download:end -->

## Instalación

1. Descarga el archivo `.dmg` de la última versión.
2. Ábrelo y arrastra la aplicación a la carpeta **Aplicaciones**.
3. Expulsa el disco del `.dmg` y ábrela desde **Aplicaciones** o **Launchpad**. Si macOS la bloquea,
   sigue la sección siguiente.

::: info Nombre de la aplicación y nombre del archivo
La aplicación se llama **Sitemap Generator**, y así la verás en Finder, el Dock, Launchpad, Spotlight y la
barra de menús. El archivo se llama `AMATSitemapGenerator.app`, sin espacios, para que las rutas del
Terminal no necesiten comillas; solo lo verás en el Terminal, en «Obtener información» o si Finder
muestra todas las extensiones. No lo renombres.
:::

## Si macOS bloquea la primera apertura {#gatekeeper}

Mientras la aplicación no tenga un certificado **Apple Developer ID**, las versiones se publican **firmadas
ad hoc** y **sin notarizar**. macOS (Gatekeeper) solo abre directamente las aplicaciones descargadas de
Internet que Apple ha verificado. El aviso no significa que la aplicación sea dañina, sino que **Apple no la
ha verificado**.

La primera vez verás un aviso como *«No se puede abrir "Sitemap Generator" porque Apple no puede
comprobar si contiene software malicioso»*. Puedes abrirla de dos formas. Solo hay que hacerlo una
vez.

### Opción A: desde Ajustes del Sistema (recomendada)

1. Intenta abrir la aplicación y pulsa **OK** (o **Hecho**) en el aviso.
2. Abre **Ajustes del Sistema → Privacidad y seguridad**.
3. Baja hasta la sección **Seguridad**. Verás *«Se ha bloqueado "Sitemap Generator"…»*. Pulsa
   **Abrir igualmente**.
4. Confirma con tu contraseña o Touch ID y pulsa **Abrir** en el último aviso.

::: tip
En macOS 15 o posterior ya no funciona el antiguo truco de Control-clic → «Abrir»: usa Ajustes del
Sistema o la opción B.
:::

### Opción B: desde el Terminal

Quita el atributo de cuarentena que macOS añade a lo descargado y abre la aplicación con normalidad:

```sh
xattr -cr /Applications/AMATSitemapGenerator.app
```

`xattr -cr` solo borra los atributos extendidos de esa aplicación (entre ellos `com.apple.quarantine`). No
desactiva Gatekeeper para nada más. Hazlo solo con aplicaciones de origen conocido.

## Comprobar la descarga

Cada versión se publica con su suma SHA-256, que aparece arriba y en el archivo `SHA256SUMS.txt` de
la release. Para comprobar que el `.dmg` no se ha alterado:

1. Abre el **Terminal** y escribe `shasum -a 256 ` (con un espacio al final).
2. Arrastra el `.dmg` descargado a la ventana del Terminal y pulsa **Intro**.
3. Compara el resultado con la suma SHA-256 de arriba: deben ser idénticas.

```sh
shasum -a 256 ~/Downloads/nombre-del-archivo.dmg
```

## Actualizar

Descarga la nueva versión y reemplaza la aplicación en **Aplicaciones**. La aplicación no guarda datos entre
sesiones, así que no hay nada que migrar.

## Desinstalar

1. Cierra la aplicación y borra `AMATSitemapGenerator.app` de **Aplicaciones**.
2. Opcionalmente, borra su contenedor del sandbox. La aplicación no guarda nada en él y ocupa muy poco:
   1. En Finder, pulsa **⇧⌘G**, escribe `~/Library/Containers/` y pulsa **Intro**.
   2. Arrastra la carpeta `es.ivanamat.AmatSitemapGenerator` a la **Papelera** y confirma con tu
      contraseña o Touch ID.

::: info El Terminal no puede borrar el contenedor
macOS protege los contenedores de las aplicaciones, incluso frente a `sudo`: `rm` responde *Operation not
permitted*. Bórralo desde Finder o, si prefieres el Terminal, dale antes **Acceso total al disco** en
**Ajustes del Sistema → Privacidad y seguridad**.
:::

Los sitemaps y los informes que hayas guardado son tuyos y no se borran.

Más detalles en la [guía de uso](./user_guide).
