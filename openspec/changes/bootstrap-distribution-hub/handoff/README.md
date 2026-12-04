# Traspaso al cambio `publish-to-public-hub` (repo ivanamat/macos-file-transfer-client)

Material preparado aquí para el cambio OpenSpec del repo privado. Ese cambio se aprueba aparte.

| Archivo | Uso |
|---|---|
| `USER_GUIDE.en.md` | Traducción al inglés de `docs/USER_GUIDE.md` (HEAD). Debe quedar como `docs/en/USER_GUIDE.md`; sus enlaces ya usan `../../README.md`. |

## Correcciones detectadas en el repo privado

1. **`README.md` → «Por qué aparece el aviso»** dice «El código es abierto: puedes revisarlo o
   compilarlo tú mismo», pero el repo es privado. Hay que quitarlo o reformularlo.
2. **`docs/USER_GUIDE.md` §1** remite al README para «instalar desde una release o compilar desde el
   código». Para el usuario final, conviene enlazar la instalación del hub
   (`https://ivanamat.github.io/macos/es/apps/macos-file-transfer-client/install`) y no mencionar la
   compilación, porque el código no es público. El importador del hub ya elimina el enlace «Compilar
   desde el código», pero la frase sigue mencionándolo.
3. **`docs/USER_GUIDE.md` §8, «Requisito de firma»**: «compila la app con tu propio certificado (ver
   el README)» tampoco es posible para el público.
4. **Rutas:** `docs/USER_GUIDE.md` → `docs/es/USER_GUIDE.md`. Actualizar las referencias en
   `openspec/config.yaml` (contexto, reglas y `update-living-docs`), `openspec/AGENTS.md`,
   `openspec/project.md`, `AGENTS.md`, `README.md` y `release.yml`, si la mencionan. La regla de
   documentación viva debe exigir **los dos idiomas**.
5. **Notas de release** (`release.yml`): enlazan a la guía y al README del repo privado. El hub ya las
   sanea, pero lo ideal es que enlacen directamente a las páginas del hub.
6. **Publicación obligatoria en el hub:** el `release.yml` del repo privado **debe** llamar al
   publicador del hub en el mismo workflow (job `publish`, `needs` del job que crea la release), con
   `uses: ivanamat/macos/.github/workflows/publish-app.yml@publisher-v1` y los secretos
   `HUB_APP_CLIENT_ID` (variable) y `HUB_APP_PRIVATE_KEY` (secreto). Si el job falla, la release
   queda en rojo: no es opcional ni manual (cambio `improve-site-seo-analytics-and-release-sync`,
   H-19). El hub, además, comprueba a diario que el sitio ofrece la última release (`release-drift.yml`).
7. **Nombre del `.dmg`:** hoy es `AMAT-File-Transfer-X.Y.Z.dmg`, con el nombre antiguo de la app. Se
   recomienda `AMATFileTransfer-X.Y.Z.dmg` (coincide con `AMATFileTransfer.app`), en `package.sh`,
   `SHA256SUMS.txt` y las notas. El hub toma el nombre del aviso y no necesita cambios.
8. **Notas de release limpias:** sin el `.zip` (el hub solo distribuye el `.dmg`), sin
   identificadores de cambios internos de OpenSpec, sin enlaces al README privado y sin texto sobre
   compilar desde el código. Lo que se escriba ahí es lo que verá el público.
9. **Nombre visible:** «File Transfer» en todo texto para el usuario. `AMATFileTransfer.app` solo en
   rutas y comandos del Terminal. «AMAT File Transfer» solo como nombre histórico de la 0.1.0.

## Texto para pedirlo en el contexto del repo privado

> Crea el cambio de OpenSpec `publish-to-public-hub` en este repo siguiendo
> `https://github.com/ivanamat/macos/blob/main/openspec/changes/bootstrap-distribution-hub/handoff/README.md`
> (puntos 1 a 9). Lo obligatorio: que `release.yml` tenga el job `publish` que llama a
> `ivanamat/macos/.github/workflows/publish-app.yml@publisher-v1`, de modo que cada release estable
> se publique en el hub en la misma ejecución; la guía en `docs/es/USER_GUIDE.md` y
> `docs/en/USER_GUIDE.md` (la inglesa está en `handoff/USER_GUIDE.en.md`); el `.dmg` renombrado a
> `AMATFileTransfer-X.Y.Z.dmg`; y notas de release limpias, sin `.zip`, sin ids de cambios, sin
> enlaces al README privado ni texto sobre compilar. Usa «File Transfer» como nombre visible en toda
> la documentación. Commits en inglés con Conventional Commits; versión siguiente en SemVer (0.1.2).
