#!/usr/bin/env bash
# Da de alta una app en el hub a partir de apps/_template (app-onboarding).
#
#   scripts/new-app.sh <slug> ["Nombre visible"]
#
# <slug> es el nombre del repo privado de la app, en kebab-case (p. ej. macos-otra-app).
# Crea apps/<slug>/app.json y docs/<idioma>/apps/<slug>/*.md para cada idioma de la plantilla.
# No modifica nada si el slug no es válido o ya existe.
set -euo pipefail

ROOT="${HUB_ROOT:-$(cd "$(dirname "$0")/.." && pwd)}"
TEMPLATE="$ROOT/apps/_template"
slug="${1:-}"
name="${2:-}"

die() { echo "new-app: $*" >&2; exit 1; }

[[ -n "$slug" ]] || die "uso: scripts/new-app.sh <slug> [\"Nombre visible\"]"
[[ "$slug" =~ ^[a-z0-9]+(-[a-z0-9]+)*$ ]] || die "slug no válido: «${slug}» (usa kebab-case: minúsculas, números y guiones)"
[[ "$slug" != _* ]] || die "slug reservado: «${slug}»"
[[ -d "$TEMPLATE/pages" ]] || die "no se encuentra la plantilla en $TEMPLATE"

if [[ -z "$name" ]]; then
  # macos-otra-app → Otra App (sin el prefijo macos-)
  name="$(echo "${slug#macos-}" | tr '-' ' ' | awk '{for (i = 1; i <= NF; i++) $i = toupper(substr($i, 1, 1)) substr($i, 2)} 1')"
fi
[[ "$name" != *'|'* && "$name" != *'\'* && "$name" != *'"'* ]] || die "el nombre no puede contener «|», «\\» ni comillas dobles"

# Comprobar todo antes de escribir nada.
targets=("$ROOT/apps/$slug")
for dir in "$TEMPLATE"/pages/*/; do
  lang="$(basename "$dir")"
  [[ -d "$ROOT/docs/$lang" ]] || die "la plantilla tiene el idioma «${lang}», pero no existe docs/$lang"
  targets+=("$ROOT/docs/$lang/apps/$slug")
done
for t in "${targets[@]}"; do
  [[ ! -e "$t" ]] || die "ya existe: ${t#"$ROOT"/}"
done

bundle="AMAT$(echo "$name" | tr -d ' ').app"
render() { sed -e "s|__SLUG__|$slug|g" -e "s|__NAME__|$name|g" -e "s|__BUNDLE__|$bundle|g" "$1" > "$2"; }

mkdir -p "$ROOT/apps/$slug"
render "$TEMPLATE/app.json" "$ROOT/apps/$slug/app.json"
for dir in "$TEMPLATE"/pages/*/; do
  lang="$(basename "$dir")"
  mkdir -p "$ROOT/docs/$lang/apps/$slug"
  for page in "$dir"*.md; do
    render "$page" "$ROOT/docs/$lang/apps/$slug/$(basename "$page")"
  done
done

# Formularios de incidencias y sugerencias (issue-reporting, H-44): la app nueva, antes de «Portal web / General».
FORMS="${ISSUE_FORMS_DIR:-$ROOT/../.github/ISSUE_TEMPLATE}"
for form in bug_report.yml feature_request.yml; do
  f="$FORMS/$form"
  if [[ -f "$f" ]] && grep -q '^ *- "Portal web / General"$' "$f"; then
    awk -v name="$name" '/^ *- "Portal web \/ General"$/ { match($0, /^ */); printf "%s- \"%s\"\n", substr($0, 1, RLENGTH), name } { print }' "$f" > "$f.tmp" && mv "$f.tmp" "$f"
  else
    echo "new-app: aviso: no se ha podido añadir «${name}» a $form; añádelo a mano" >&2
  fi
done

echo "App «${name}» ($slug) creada:"
echo "  apps/$slug/app.json         → completa el resumen en cada idioma y los requisitos"
echo "  docs/<idioma>/apps/$slug/   → presentación, instalación y guía"
echo "  assets/apps/$slug/icon/     → añade icon-1024.png (y los demás tamaños)"
echo "  .github/ISSUE_TEMPLATE/      → «${name}» añadida a los formularios de incidencias y sugerencias"
echo "Después configura el repo privado ivanamat/$slug (ver README.md)."
