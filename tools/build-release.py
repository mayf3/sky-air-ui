#!/usr/bin/env python3
"""Build a deterministic, immutable visual release from Learn-derived sources."""
import argparse
import base64
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def digest(data):
    return hashlib.sha256(data).hexdigest()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--version', required=True)
    args = parser.parse_args()
    if not args.version or any(c not in '0123456789.-' for c in args.version):
        parser.error('Use an explicit numeric release version')
    tokens = json.loads((ROOT / 'src/tokens.json').read_text())
    header = f'/* mayf3-visual-system {args.version}; generated, edit src/ for a new release. */\n'
    variables = ':root {\n' + ''.join(f'  --mf-{key}: {value};\n' for key, value in tokens.items()) + '}\n\n'
    css = header + variables + (ROOT / 'src/foundation.css').read_text()
    image = (ROOT / 'assets/seaside-hero.jpg').read_bytes()
    inline = css.replace('./seaside-hero.jpg', 'data:image/jpeg;base64,' + base64.b64encode(image).decode())
    files = {
        'seaside.css': css.encode(),
        'seaside.inline.css': inline.encode(),
        'seaside-hero.jpg': image,
        'SKILL.md': (ROOT / 'skills/mayf3-visual-style/SKILL.md').read_bytes(),
    }
    manifest = {
        'schemaVersion': 'mayf3-visual-release-v1',
        'repository': 'mayf3-visual-system',
        'version': args.version,
        'reference': 'interactive-learning-lab/platform/src/styles.css + platform/public/images/seaside-hero.jpg',
        'backgroundSha256': digest(image),
        'files': {name: {'sha256': digest(data), 'bytes': len(data)} for name, data in files.items()},
    }
    files['manifest.json'] = (json.dumps(manifest, ensure_ascii=False, indent=2) + '\n').encode()
    target = ROOT / 'releases' / args.version
    if target.exists():
        if {p.name for p in target.iterdir()} != set(files) or any((target / name).read_bytes() != data for name, data in files.items()):
            raise SystemExit('Release differs from published bytes; choose a new version')
        print(f'UNCHANGED {target}')
        return
    target.mkdir(parents=True)
    for name, data in files.items():
        (target / name).write_bytes(data)
    print(f'BUILT {target}')


if __name__ == '__main__':
    main()
