# Diseño

### H-53: Runner elegido por el repo que llama
- **Entrada `runs-on` en JSON** (`fromJSON`), porque una entrada de `workflow_call` no puede ser una
  lista: `'"ubuntu-latest"'` (por defecto) o `'["self-hosted","amat"]'`.
- **Seguridad:** un workflow reutilizable se ejecuta en el repo que lo llama, con sus runners. El hub
  es público, pero nunca ejecuta este workflow por sí mismo, así que ningún evento del hub (ni una PR
  desde un fork) llega a los runners propios, que solo están registrados en los repos privados.
- **Herramientas:** el publicador usa `gh`, `jq`, Node.js y `git`, que la imagen del runner incluye
  desde `github-runners` 0.1.5.
- **Versión compatible:** `publisher-v2.1.0`; el alias `publisher-v2` pasa a apuntar a ella.
