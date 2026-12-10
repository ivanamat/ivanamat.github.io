# Runner configurable para el publicador

## Por qué
El publicador se ejecuta en el contexto del repo privado de cada aplicación y gasta sus minutos de
GitHub Free. El 10 de diciembre de 2026 el usuario pidió pasarlo a sus runners propios (stack
`github-runner`, repo `ivanamat/github-runners`), como el resto de jobs de Linux de las aplicaciones.

## Qué cambia
- Entrada nueva `runs-on` del publicador, en JSON, con `"ubuntu-latest"` por defecto.
- Versión `publisher-v2.1.0` (compatible) y alias `publisher-v2` movido a ella.

## Impacto
Delta en `app-release-mirroring`. Los repos que no pasen `runs-on` siguen igual.
