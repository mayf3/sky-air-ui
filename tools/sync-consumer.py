#!/usr/bin/env python3
"""Copy or verify a fixed visual release; never rewrite product UI entrypoints."""
import argparse
import hashlib
import json
import os
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def sha(data):
    return hashlib.sha256(data).hexdigest()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--project-root', type=Path, required=True)
    parser.add_argument('--target', required=True, help='Directory relative to project root')
    parser.add_argument('--version', required=True)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    project = args.project_root.resolve(strict=True)
    target = (project / args.target).resolve()
    if target == project or not target.is_relative_to(project):
        parser.error('Target must be inside the project')
    release = (ROOT / 'releases' / args.version).resolve(strict=True)
    if not release.is_relative_to(ROOT / 'releases'):
        parser.error('Invalid release version')
    manifest_bytes = (release / 'manifest.json').read_bytes()
    manifest = json.loads(manifest_bytes)
    if manifest['version'] != args.version:
        raise SystemExit('Release version mismatch')
    files = {'manifest.json': manifest_bytes}
    for name, entry in manifest['files'].items():
        if Path(name).name != name:
            raise SystemExit('Invalid release filename')
        data = (release / name).read_bytes()
        if sha(data) != entry['sha256'] or len(data) != entry['bytes']:
            raise SystemExit(f'Release integrity failure: {name}')
        files[name] = data
    lock = {
        'repository': 'mayf3-visual-system',
        'version': args.version,
        'path': target.relative_to(project).as_posix(),
        'manifestSha256': sha(manifest_bytes),
    }
    lock_bytes = (json.dumps(lock, ensure_ascii=False, indent=2) + '\n').encode()
    skill_link = project / '.agents/skills/mayf3-visual-style'
    relative_skill = os.path.relpath(target, skill_link.parent)
    if args.check:
        for name, data in files.items():
            if not (target / name).is_file() or (target / name).read_bytes() != data:
                raise SystemExit(f'Consumer differs: {target / name}')
        if (project / 'visual-system.lock.json').read_bytes() != lock_bytes:
            raise SystemExit('Consumer lock differs')
        if not skill_link.is_symlink() or os.readlink(skill_link) != relative_skill:
            raise SystemExit('Project skill is not linked to the locked release')
        print(f'PASS {project.name} {args.version}')
        return
    for name, data in files.items():
        path = target / name
        if path.exists() and path.read_bytes() != data:
            raise SystemExit(f'Refusing to overwrite a changed release: {path}')
    if skill_link.exists() and not skill_link.is_symlink():
        raise SystemExit(f'Refusing to overwrite an existing skill directory: {skill_link}')
    target.mkdir(parents=True, exist_ok=True)
    for name, data in files.items():
        (target / name).write_bytes(data)
    (project / 'visual-system.lock.json').write_bytes(lock_bytes)
    skill_link.parent.mkdir(parents=True, exist_ok=True)
    if skill_link.is_symlink():
        skill_link.unlink()
    skill_link.symlink_to(relative_skill, target_is_directory=True)
    print(f'SYNCED {project.name} {args.version}')


if __name__ == '__main__':
    main()
