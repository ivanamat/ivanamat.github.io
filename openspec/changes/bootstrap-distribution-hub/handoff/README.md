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
