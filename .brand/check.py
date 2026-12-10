#!/usr/bin/env python3
"""Comprueba que las copias de la marca de este proyecto coinciden con brand.lock (B-06).

Lo copia brand-sync a .brand/check.py; el CI del proyecto lo ejecuta con `python3 .brand/check.py`.
No necesita acceso al repo privado ivanamat/brand. Los recursos de marca no se editan aquí: se
cambian en brand, se publica una versión y se sincroniza con `brand-sync`.
"""
import hashlib
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def problems(root=ROOT):
    try:
        with open(os.path.join(root, "brand.lock")) as fh:
            lock = json.load(fh)
        with open(os.path.join(root, "brand.json")) as fh:
            wanted = json.load(fh)
    except FileNotFoundError as exc:
        return [f"falta {os.path.basename(exc.filename)}: ejecuta brand-sync"]
    out = []
    if wanted.get("version") != lock.get("version"):
        out.append(f"brand.json pide la versión {wanted.get('version')} y brand.lock tiene {lock.get('version')}: ejecuta brand-sync")
    for target in wanted.get("files", {}):
        if target not in lock["files"] and not any(f.startswith(target.rstrip("/") + "/") for f in lock["files"]):
            out.append(f"{target}: está en brand.json pero no en brand.lock: ejecuta brand-sync")
    for rel, digest in sorted(lock["files"].items()):
        path = os.path.join(root, rel)
        if not os.path.isfile(path):
            out.append(f"{rel}: falta (viene de brand {lock['version']})")
        elif sha256(path) != digest:
            out.append(f"{rel}: no coincide con brand {lock['version']}; los recursos de marca se cambian en brand, no aquí")
    return out


def main():
    found = problems()
    for p in found:
        print(f"✗ {p}")
    if found:
        sys.exit(1)
    with open(os.path.join(ROOT, "brand.lock")) as fh:
        lock = json.load(fh)
    print(f"✓ {len(lock['files'])} archivos de marca coinciden con brand {lock['version']}")


if __name__ == "__main__":
    main()
