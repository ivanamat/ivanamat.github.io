# Publicar las capturas de las guías de uso

## Por qué

Las guías de las apps empiezan a llevar capturas (`docs/images/<idioma>/<nombre>.png`, por ejemplo los
Ajustes de File Transfer 0.2.0). El hub las quitaba al importar la guía, porque son rutas relativas a
un repo privado. El usuario quiere verlas también en la web.

## Qué cambia

- El publicador (`publish-app.yml`) adjunta a la release del hub las capturas de los idiomas del hub
  como `guide-image.<idioma>.<nombre>.png`, solo PNG y con nombres seguros.
- El bot (`app-released.yml`) las descarga y `update-app-release.mjs` las copia a
  `src/assets/apps/<slug>/guide/<idioma>/`.
- `import-guide.mjs` muestra cada captura desde esa copia; las imágenes relativas que no tiene el hub
  se siguen quitando.
- Nueva versión del publicador: `publisher-v1.1.0` (MINOR, compatible) y alias `publisher-v1`.

## Impacto

- Specs: `app-release-mirroring` (nuevo requisito de capturas; las releases admiten esos PNG).
- Código: `src/scripts/import-guide.mjs`, `src/scripts/update-app-release.mjs`, sus tests y los dos
  workflows. Ningún código de las apps entra en el hub: solo imágenes de la documentación de usuario.
