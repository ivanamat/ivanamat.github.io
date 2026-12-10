# app-release-mirroring Specification

## Purpose

Publica en el hub público los instaladores y las guías de cada versión de una app cuyo código está
en un repo privado. Mantiene actualizados los datos y la documentación del sitio sin exponer código
y sin que el hub guarde secretos.

## Requirements

### Requirement: Etiquetas de release por app
Cada release del hub DEBE (MUST) llevar la etiqueta `<slug>-v<versión>`:
- `<slug>` es el nombre del repo privado de la app y de su carpeta en `src/apps/`.
- `<versión>` es SemVer, con prerelease opcional.

El título es «<Nombre de la app> <versión>». Se publica con `--latest=false` y, si la release de
origen es una prerelease, también como prerelease.

#### Scenario: Dos apps sin colisión
- **WHEN** dos apps publican su versión 1.0.0
- **THEN** el hub tiene las releases `app-uno-v1.0.0` y `app-dos-v1.0.0`, independientes

#### Scenario: Prerelease
- **WHEN** la app publica `v2.0.0-beta.1` como prerelease en su repo
- **THEN** el hub crea `<slug>-v2.0.0-beta.1` marcada como prerelease

### Requirement: Assets permitidos
Una release del hub DEBE (MUST) contener solo:
- el `.dmg` de la versión;
- `SHA256SUMS.txt` con, al menos, la línea de ese `.dmg`;
- las guías de uso de esa versión (`USER_GUIDE.<idioma>.md`) en los idiomas disponibles.

No se copia ningún otro archivo (`.zip`, código ni artefactos de build).

#### Scenario: Release de origen con más archivos
- **GIVEN** la release privada contiene `.zip`, `.dmg` y `SHA256SUMS.txt`
- **WHEN** se publica en el hub
- **THEN** la release del hub contiene solo el `.dmg`, `SHA256SUMS.txt` y las guías

### Requirement: Workflow reutilizable de publicación
El hub DEBE (MUST) ofrecer un workflow reutilizable (`workflow_call`) que el repo privado llama
indicando su etiqueta `vX.Y.Z`. El workflow:
1. descarga el `.dmg` y `SHA256SUMS.txt` de la release privada y comprueba la suma;
2. toma las guías de uso de esa etiqueta;
3. crea o completa la release en el hub;
4. envía el aviso `app-released`.

#### Scenario: Publicación correcta
- **GIVEN** la release privada `v1.2.0` con su `.dmg` y `SHA256SUMS.txt`
- **WHEN** el repo privado llama al workflow con la etiqueta `v1.2.0`
- **THEN** existe la release `<slug>-v1.2.0` en el hub con sus assets y el hub recibe el aviso `app-released`

#### Scenario: Suma incorrecta
- **GIVEN** el SHA-256 del `.dmg` descargado no coincide con `SHA256SUMS.txt`
- **WHEN** se ejecuta el workflow
- **THEN** falla sin crear ni modificar nada en el hub

#### Scenario: Reintento idempotente
- **GIVEN** la release del hub ya existe por una ejecución anterior interrumpida
- **WHEN** se vuelve a ejecutar el workflow para la misma etiqueta
- **THEN** reemplaza los assets, conserva la release y vuelve a enviar el aviso, sin duplicar nada

### Requirement: Notas de versión saneadas
Las notas de la release del hub DEBEN (MUST) reproducir las notas de la release privada, con:
- un enlace al principio a la página de instalación;
- todos los enlaces al repo privado convertidos en texto plano;
- todas las rutas relativas del repo privado convertidas en texto plano.

#### Scenario: Enlace al repo privado
- **GIVEN** las notas privadas contienen `[README](https://github.com/ivanamat/<slug>/blob/main/README.md)`
- **WHEN** se publican en el hub
- **THEN** las notas del hub contienen el texto «README» sin enlace

### Requirement: Contrato del aviso app-released
El aviso DEBE (MUST) ser un `repository_dispatch` con `event_type: app-released` y un
`client_payload` con:
- `app` (slug);
- `version`;
- `tag` (igual a `<app>-v<version>`);
- `asset` (nombre del `.dmg`);
- `sha256` (64 caracteres hexadecimales en minúscula);
- `prerelease` (booleano);
- `published_at` (ISO 8601).

No incluye URLs: el hub las construye.

#### Scenario: Payload completo
- **WHEN** el workflow de publicación envía el aviso de la versión 1.2.0
- **THEN** el payload contiene exactamente esos campos con valores coherentes con la release del hub

### Requirement: Validación del aviso en el hub
El hub DEBE (MUST) rechazar un aviso, sin modificar nada, si:
- `app` no tiene carpeta en `src/apps/`;
- algún campo no cumple su formato;
- la release `tag` no existe en el hub;
- la release no contiene `asset`;
- el SHA-256 de su `SHA256SUMS.txt` no coincide con el payload.

Los datos del payload nunca se interpolan dentro de órdenes de shell.

#### Scenario: App desconocida
- **WHEN** llega un aviso con `app: "no-existe"`
- **THEN** el workflow falla con un error claro y no hace commit ni despliegue

#### Scenario: Intento de inyección
- **WHEN** llega un aviso con `version: "1.0.0; rm -rf /"`
- **THEN** el workflow lo rechaza por formato no válido sin ejecutar nada de su contenido

### Requirement: Actualización automática de datos y documentación
Tras validar un aviso, el hub DEBE (MUST):
1. actualizar `src/apps/<slug>/app.json` (versión estable o prerelease, asset, SHA-256 y fecha);
2. regenerar el bloque de descarga de `install.md` en cada idioma;
3. actualizar `user_guide.md` en cada idioma con la guía de esa versión, si es estable;
4. hacer un único commit en `main` y desplegar el sitio en la misma ejecución.

#### Scenario: Nueva versión estable
- **GIVEN** la versión vigente es 1.1.0
- **WHEN** llega un aviso válido de la 1.2.0 estable
- **THEN** `app.json`, los bloques de descarga y las guías pasan a la 1.2.0 en un commit «chore(release): <slug> 1.2.0» y el sitio desplegado muestra la 1.2.0

#### Scenario: Aviso repetido
- **GIVEN** la versión vigente ya es la 1.2.0 con el mismo SHA-256
- **WHEN** llega otra vez el aviso de la 1.2.0
- **THEN** no se crea ningún commit y el workflow termina correctamente

#### Scenario: Versión antigua
- **GIVEN** la versión estable vigente es la 1.2.0
- **WHEN** llega un aviso válido de la 1.1.5
- **THEN** la versión estable sigue siendo la 1.2.0 y no se modifican los datos

#### Scenario: Avisos simultáneos
- **WHEN** llegan a la vez avisos de dos apps distintas
- **THEN** se procesan uno tras otro y ambos cambios acaban en `main` y en el sitio desplegado

### Requirement: Sincronización de las guías de uso
La guía de cada idioma DEBE (MUST) proceder de `docs/<idioma>/USER_GUIDE.md` del repo privado en la etiqueta publicada, con `pt-BR` y `zh-Hans` normalizados a `pt` y `zh` (H-28). En el hub:
- los enlaces relativos al repo privado se convierten en texto plano, salvo los de instalación, que llevan a la página de instalación del hub;
- si falta un idioma, se importa la guía inglesa con un aviso en el idioma de la página (H-29); si tampoco hay guía inglesa, se conserva la vigente con un aviso.

#### Scenario: Guías en los seis idiomas
- **GIVEN** la etiqueta contiene `docs/{es,en,fr,de,pt-BR,zh-Hans}/USER_GUIDE.md`
- **WHEN** se publica la versión
- **THEN** `src/docs/{es,en,fr,de,pt,zh}/apps/<slug>/user_guide.md` del hub reflejan esas guías

#### Scenario: Guías en los dos idiomas
- **GIVEN** la etiqueta solo contiene `docs/es/USER_GUIDE.md` y `docs/en/USER_GUIDE.md`
- **WHEN** se publica la versión
- **THEN** las guías es y en del hub reflejan esas guías, y la francesa (como la de los demás idiomas sin guía) es la inglesa con un aviso en francés de que aún no está traducida

#### Scenario: Estructura antigua del repo de la app
- **GIVEN** la etiqueta solo contiene `docs/USER_GUIDE.md` (sin carpetas por idioma)
- **WHEN** se publica la versión
- **THEN** se usa como guía en español y las guías de los demás idiomas del hub se conservan, con un aviso en el resumen del workflow

### Requirement: Credenciales de mínimo privilegio
La escritura en el hub desde los repos privados DEBE (MUST) hacerse con tokens de corta duración de
una GitHub App instalada solo en `ivanamat/macos`, con permisos de lectura y escritura en Contents y
de lectura en Metadata. El hub no guarda secretos y sus workflows usan solo `GITHUB_TOKEN`.

#### Scenario: Alcance del token
- **WHEN** el workflow de publicación obtiene el token de la GitHub App
- **THEN** ese token no puede leer ni escribir en ningún repo distinto de `ivanamat/macos`

#### Scenario: PR desde un fork
- **WHEN** alguien abre un pull request en el hub desde un fork
- **THEN** la CI se ejecuta sin acceso a secretos ni permisos de escritura

### Requirement: Versionado SemVer de etiquetas y releases
Toda etiqueta y release del hub DEBE (MUST) seguir SemVer 2.0.0, y una etiqueta versionada no se
reutiliza ni se mueve:
- releases de apps: `<slug>-vX.Y.Z`, con prerelease opcional;
- publicador reutilizable: etiquetas inmutables `publisher-vX.Y.Z` y el alias de versión mayor
  `publisher-vX`, que apunta a la última `publisher-vX.y.z`.

#### Scenario: Versión de app no SemVer
- **WHEN** el repo de una app intenta publicar la etiqueta `v1.2` o `release-3`
- **THEN** el publicador falla sin crear nada en el hub

#### Scenario: Nueva versión compatible del publicador
- **GIVEN** la última versión del publicador es `publisher-v1.0.0`
- **WHEN** se publica una corrección compatible
- **THEN** se crea `publisher-v1.0.1`, el alias `publisher-v1` pasa a apuntar a ella y `publisher-v1.0.0` sigue apuntando a su commit original

#### Scenario: Cambio incompatible del publicador
- **WHEN** cambian de forma incompatible las entradas del publicador o el contrato del aviso
- **THEN** se publica `publisher-v2.0.0` con el alias `publisher-v2`, y los repos que usan `publisher-v1` siguen funcionando sin cambios

### Requirement: Versión vigente siempre publicada
La versión estable vigente de cada app en el hub DEBE (MUST) ser la última release estable
publicada en el repo de la app. Cada release estable de una app se publica en el hub como parte de
la propia release. Publicarla no es opcional.

#### Scenario: Nueva release en el repo de la app
- **WHEN** el repo de la app publica la release estable `v0.1.2`
- **THEN** en la misma ejecución se publica `<slug>-v0.1.2` en el hub y el sitio pasa a ofrecer la 0.1.2

### Requirement: Control de desfase
La CI del hub DEBE (MUST) comparar, en cada ejecución programada diaria, la versión vigente de cada
app con la última release estable publicada en el hub para esa app. Si el sitio no ofrece la más
reciente, la ejecución falla con un error que indica la app y las dos versiones.

#### Scenario: Release del hub no aplicada
- **GIVEN** existe la release `<slug>-v0.1.2` en el hub y `app.json` sigue en la 0.1.1
- **WHEN** se ejecuta el control diario
- **THEN** falla con «<slug>: el sitio ofrece 0.1.1 y la última release es 0.1.2»

### Requirement: Capturas de las guías de uso
El sistema DEBE (MUST) publicar en el hub las capturas de las guías (`docs/images/<idioma>/<nombre>.png`) de los idiomas del hub, con `pt-BR` y `zh-Hans` normalizados a `pt` y `zh`, adjuntas a la release como `guide-image.<idioma>.<nombre>.png`, copiarlas a `src/assets/apps/<slug>/guide/<idioma>/` y mostrarlas en la guía importada. Solo se admiten PNG con nombres en minúsculas, cifras y guiones (H-26).

#### Scenario: Guía con capturas
- **GIVEN** la guía china de una versión enlaza `../images/zh-Hans/settings.png` y la etiqueta contiene esa imagen
- **WHEN** se publica la versión y el hub aplica el aviso
- **THEN** la release del hub incluye `guide-image.zh.settings.png` y la guía del hub la muestra desde `/assets/apps/<slug>/guide/zh/settings.png`

#### Scenario: Imagen no admitida
- **GIVEN** la etiqueta contiene `docs/images/es/Mi captura.png`
- **WHEN** se publica la versión
- **THEN** esa imagen no se adjunta y la guía no la muestra

### Requirement: Runner elegido por el repo de la aplicación
El publicador DEBE (MUST) aceptar la entrada `runs-on` en JSON y ejecutar su job en ese runner, con `"ubuntu-latest"` por defecto, para que cada repo privado pueda usar sus runners propios.

#### Scenario: Runners propios
- **WHEN** File Transfer llama al publicador con `runs-on: '["self-hosted","amat"]'`
- **THEN** el job de publicación se ejecuta en un runner propio de File Transfer y no gasta minutos de GitHub

#### Scenario: Sin la entrada
- **WHEN** un repo llama a `publisher-v2.1.0` sin `runs-on`
- **THEN** el job se ejecuta en `ubuntu-latest`, como con `publisher-v2.0.0`
