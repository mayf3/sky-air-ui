#!/usr/bin/env python3
"""Build a deterministic, immutable V3 (Sky Air) static release from src/v3/."""
import argparse
import hashlib
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

COMPAT_BRIDGE = """
/* V3.2 Sky Air -> consumer alias bridge for static pages */
.mf3 {
  --mf-paper: var(--mf-surface-canvas);
  --mf-surface-page: var(--mf-surface-default);
  --mf-surface-soft: var(--mf-surface-subtle);
  --mf-card: var(--mf-surface-raised);
  --mf-ink: var(--mf-text-primary);
  --mf-ink-muted: var(--mf-text-secondary);
  --mf-moss: var(--mf-accent);
  --mf-leaf: var(--mf-accent-strong);
  --mf-border: var(--mf-line);
  --mf-border-strong: var(--mf-control-border);
  --mf-mist: var(--mf-accent-soft);
  --mf-radius: var(--mf-radius-panel);
  --mf-font-heading: var(--mf-font-display);
}
"""


def digest(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def build_release_files(version: str, include_patterns: list[str], compat_bridge: bool) -> dict[str, bytes]:
    src_v3 = ROOT / 'src' / 'v3'
    foundation_path = src_v3 / 'foundation.css'
    tokens_path = src_v3 / 'tokens.json'

    if not foundation_path.exists() or not tokens_path.exists():
        raise SystemExit('Missing src/v3/foundation.css or src/v3/tokens.json')

    # Validate JSON before packaging
    tokens_raw = tokens_path.read_bytes()
    json.loads(tokens_raw.decode('utf-8'))

    header = (
        f'/* mayf3-visual-system {version} (V3.2 Sky Air static release); '
        'generated from src/v3/foundation.css + src/v3/tokens.json. */\n\n'
    )
    foundation_text = foundation_path.read_text(encoding='utf-8')
    sky_air_text = header + foundation_text
    if compat_bridge and 'consumer alias bridge' not in foundation_text:
        sky_air_text = sky_air_text.rstrip() + '\n' + COMPAT_BRIDGE

    files: dict[str, bytes] = {
        'sky-air.css': sky_air_text.encode('utf-8'),
        'tokens.json': tokens_raw,
    }

    patterns_dir = src_v3 / 'patterns'
    for pattern_name in include_patterns:
        src_file = patterns_dir / pattern_name
        if not src_file.is_file():
            raise SystemExit(f'Pattern file not found: {src_file}')
        files[f'patterns/{pattern_name}'] = src_file.read_bytes()

    manifest = {
        'schemaVersion': 'mayf3-visual-release-v1',
        'repository': 'mayf3-visual-system',
        'version': version,
        'theme': 'sky-air',
        'reference': 'mayf3-visual-system/src/v3/foundation.css + src/v3/tokens.json (codex/visual-studio-v3-2)',
        'files': {
            name: {'sha256': digest(data), 'bytes': len(data)}
            for name, data in files.items()
        },
    }
    files['manifest.json'] = (json.dumps(manifest, ensure_ascii=False, indent=2) + '\n').encode('utf-8')
    return files


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--version', required=True, help='Explicit numeric release version (e.g. 3.2.1)')
    parser.add_argument(
        '--include-pattern',
        action='append',
        default=[],
        help='Optional filename inside src/v3/patterns/ to bundle (repeatable)',
    )
    parser.add_argument(
        '--no-compat-bridge',
        action='store_true',
        help='Omit legacy consumer CSS variable aliases from sky-air.css',
    )
    parser.add_argument(
        '--output-dir',
        default='',
        help='Optional custom output directory (defaults to releases/<version>)',
    )
    parser.add_argument(
        '--dry-run',
        action='store_true',
        help='Validate and print planned file digests without writing to disk',
    )
    args = parser.parse_args()

    if not args.version or any(c not in '0123456789.-' for c in args.version):
        parser.error('Use an explicit numeric release version (e.g. 3.2.1)')

    files = build_release_files(
        version=args.version,
        include_patterns=args.include_pattern,
        compat_bridge=not args.no_compat_bridge,
    )

    target = Path(args.output_dir) if args.output_dir else (ROOT / 'releases' / args.version)

    if args.dry_run:
        print(f'DRY_RUN {target}')
        for name, data in files.items():
            print(f'  {name}: {len(data)} bytes sha256={digest(data)[:12]}')
        return

    if target.exists():
        existing = {
            p.relative_to(target).as_posix(): p.read_bytes()
            for p in target.rglob('*')
            if p.is_file()
        }
        if set(existing) != set(files) or any(existing[k] != v for k, v in files.items()):
            raise SystemExit(f'Release {target} differs from published bytes; choose a new version')
        print(f'UNCHANGED {target}')
        return

    for rel_name, data in files.items():
        out_path = target / rel_name
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_bytes(data)
    print(f'BUILT {target}')


if __name__ == '__main__':
    try:
        main()
    except KeyboardInterrupt:
        sys.exit(130)
