---
title: Instalar File Transfer
description: Requisitos, descarga de la última versión e instalación de File Transfer para macOS.
---

# Instalar File Transfer

<DownloadButton app="macos-file-transfer-client" />

## Requisitos

- **macOS 15 Sequoia** o posterior.
- Un Mac con **Apple Silicon** o **Intel**.
- Unos 50 MB de espacio libre.

::: info Idioma de la aplicación
Desde la versión 0.2.0, la aplicación está en **español**, **inglés**, **francés**, **alemán**, **portugués
de Brasil** y **chino simplificado**. Usa el idioma de macOS y se puede cambiar en Ajustes.
:::

## Última versión

<!-- download:start -->
<!-- Bloque generado automáticamente en cada versión; no lo edites a mano. -->

- **Versión:** 0.2.0 (publicada el 2026-12-07)
- **Descarga:** [AMAT-File-Transfer-0.2.0.dmg](https://github.com/ivanamat/ivanamat.github.io/releases/download/macos-file-transfer-client-v0.2.0/AMAT-File-Transfer-0.2.0.dmg)
- **SHA-256:** `6adeea25861d7eeaa2df3383bfe45a3a9540c3dca43886f481202840f4b27178`
- [Todas las versiones](https://github.com/ivanamat/ivanamat.github.io/releases?q=macos-file-transfer-client-v&expanded=true)

<!-- download:end -->

## Instalación

1. Descarga el archivo `.dmg` de la última versión.
2. Ábrelo y arrastra la aplicación a la carpeta **Aplicaciones**.
3. Expulsa el disco del `.dmg` y ábrela desde **Aplicaciones** o **Launchpad**. Si macOS la bloquea,
   sigue la sección siguiente.

::: info Nombre de la aplicación y nombre del archivo
La aplicación se llama **File Transfer**, y así la verás en Finder, el Dock, Launchpad, Spotlight y la
barra de menús. El archivo se llama `AMATFileTransfer.app`, sin espacios, para que las rutas del
Terminal no necesiten comillas; solo lo verás en el Terminal, en «Obtener información» o si Finder
muestra todas las extensiones. No lo renombres.
:::

## Si macOS bloquea la primera apertura {#gatekeeper}

Mientras la aplicación no tenga un certificado **Apple Developer ID**, las versiones se publican **firmadas
ad hoc** y **sin notarizar**. macOS (Gatekeeper) solo abre directamente las aplicaciones descargadas de
Internet que Apple ha verificado. El aviso no significa que la aplicación sea dañina, sino que **Apple no la
ha verificado**.

La primera vez verás un aviso como *«No se puede abrir "File Transfer" porque Apple no puede
comprobar si contiene software malicioso»*. Puedes abrirla de dos formas. Solo hay que hacerlo una
vez.

### Opción A: desde Ajustes del Sistema (recomendada)

1. Intenta abrir la aplicación y pulsa **OK** (o **Hecho**) en el aviso.
2. Abre **Ajustes del Sistema → Privacidad y seguridad**.
3. Baja hasta la sección **Seguridad**. Verás *«Se ha bloqueado "File Transfer"…»*. Pulsa
   **Abrir igualmente**.
4. Confirma con tu contraseña o Touch ID y pulsa **Abrir** en el último aviso.

::: tip
En macOS 15 o posterior ya no funciona el antiguo truco de Control-clic → «Abrir»: usa Ajustes del
Sistema o la opción B.
:::

### Opción B: desde el Terminal

Quita el atributo de cuarentena que macOS añade a lo descargado y abre la aplicación con normalidad:

```sh
xattr -cr /Applications/AMATFileTransfer.app
```

`xattr -cr` solo borra los atributos extendidos de esa aplicación (entre ellos `com.apple.quarantine`). No
desactiva Gatekeeper para nada más. Hazlo solo con aplicaciones de origen conocido.

::: warning Integración con Finder
La integración con Finder necesita que la aplicación esté firmada con un certificado de Apple, así que **no
está disponible** en las versiones firmadas ad hoc. El resto de la aplicación funciona con normalidad.
:::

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

Descarga la nueva versión y reemplaza la aplicación en **Aplicaciones**. Tus conexiones, contraseñas y
preferencias se conservan.

## Desinstalar

1. Si la usas, desactiva **Mostrar en Finder** en la aplicación.
2. Borra `AMATFileTransfer.app` de **Aplicaciones**.
3. Para borrar también tus datos, elimina:
   - `~/Library/Application Support/AmatFileTransfer/`
   - `~/Library/Preferences/es.ivanamat.AmatFileTransfer.plist`
   - `~/Library/Caches/AmatFileTransfer/`
   - Opcionalmente, los elementos «File Transfer» de **Acceso a Llaveros** y, si instalaste la
     versión 0.1.0, los que se llaman «AMAT File Transfer».

Más detalles en la [guía de uso](./user_guide).
