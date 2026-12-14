#!/usr/bin/env python3
"""Sync the V3 preview foundation into a consumer's static directory.

This mirrors the release discipline at preview scale: copy the foundation, token source
and any opted-in native patterns, write a lock with hashes, refuse to overwrite a
changed copy unless --force, and support --check.

Usage:
  python3 tools/sync-v3-preview.py --public <consumer>/public [--with-patterns] [--with-controls] [--check] [--force]

The script never touches product entrypoints or business code.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = {
    "foundation.css": ROOT / "src" / "v3" / "foundation.css",
    "tokens.json": ROOT / "src" / "v3" / "tokens.json",
}
VERSION = "3.3.0-preview.1"
CONTROL_FILE = "controls-3.4.css"


def sha256(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def source_commit() -> str:
    try:
        return subprocess.check_output(
            ["git", "rev-parse", "--short", "HEAD"], cwd=ROOT, text=True
        ).strip()
    except Exception:
        return "unknown"


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--public", required=True, help="consumer static/public directory")
    parser.add_argument("--check", action="store_true")
    parser.add_argument("--force", action="store_true")
    parser.add_argument("--with-patterns", action="store_true",
                        help="include native V3 pattern scripts and styles")
    parser.add_argument("--with-controls", action="store_true",
                        help="include opt-in Sky Air 3.4 preview controls")
    args = parser.parse_args()

    public = Path(args.public).expanduser().resolve()
    target = public / "v3"
    lock_path = target / "lock.json"

    current = json.loads(lock_path.read_text()) if lock_path.is_file() else {}
    locked_files = current.get("files", {})
    sources = dict(SOURCE)
    # The version identifies the unchanged foundation. Track the optional
    # layer separately, including on later --check runs without flags.
    if args.with_controls or CONTROL_FILE in locked_files or (target / CONTROL_FILE).is_file():
        sources[CONTROL_FILE] = ROOT / "packages" / "react" / "src" / CONTROL_FILE
    if args.with_patterns or any(name.startswith("patterns/") for name in locked_files):
        folder = ROOT / "src" / "v3" / "patterns"
        for path in sorted(folder.iterdir()):
            if path.is_file() and path.suffix in {".js", ".css"}:
                sources[f"patterns/{path.name}"] = path

    manifest = {
        "schemaVersion": "mayf3-v3-preview-lock-v1",
        "version": VERSION,
        "sourceCommit": source_commit(),
        "files": {name: {"sha256": sha256(p), "bytes": p.stat().st_size} for name, p in sources.items()},
    }

    if args.check:
        if not lock_path.exists():
            print("MISSING lock", file=sys.stderr)
            return 1
        problems = []
        if current.get("version") != VERSION:
            problems.append(f"version {current.get('version')} != {VERSION}")
        for name, meta in manifest["files"].items():
            path = target / name
            if locked_files.get(name) != meta:
                problems.append(f"lock mismatch {name}")
            if not path.exists():
                problems.append(f"missing {name}")
            elif sha256(path) != meta["sha256"]:
                problems.append(f"hash mismatch {name}")
        if problems:
            print("\n".join(problems), file=sys.stderr)
            return 1
        print(f"OK {VERSION} · {manifest['sourceCommit']}")
        return 0

    target.mkdir(parents=True, exist_ok=True)
    for name, src in sources.items():
        dst = target / name
        if dst.exists() and sha256(dst) != sha256(src) and not args.force:
            print(
                f"Refusing to overwrite changed {dst}. "
                "Review the diff, then re-run with --force if this is an intentional preview sync.",
                file=sys.stderr,
            )
            return 1
    for name, src in sources.items():
        dst = target / name
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(src, dst)

    lock_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n")
    print(f"synced {VERSION} · {manifest['sourceCommit']} → {target}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
