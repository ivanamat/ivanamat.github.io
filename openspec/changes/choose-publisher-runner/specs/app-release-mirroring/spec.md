## ADDED Requirements

### Requirement: Runner elegido por el repo de la aplicación
El publicador DEBE (MUST) aceptar la entrada `runs-on` en JSON y ejecutar su job en ese runner, con `"ubuntu-latest"` por defecto, para que cada repo privado pueda usar sus runners propios.

#### Scenario: Runners propios
- **WHEN** File Transfer llama al publicador con `runs-on: '["self-hosted","amat"]'`
- **THEN** el job de publicación se ejecuta en un runner propio de File Transfer y no gasta minutos de GitHub

#### Scenario: Sin la entrada
- **WHEN** un repo llama a `publisher-v2.1.0` sin `runs-on`
- **THEN** el job se ejecuta en `ubuntu-latest`, como con `publisher-v2.0.0`
