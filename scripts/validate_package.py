#!/usr/bin/env python3
"""Validate the additive package manifest and essential repository files."""
from __future__ import annotations
import hashlib, json, re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / 'PACKAGE-MANIFEST.json'
REQUIRED = ['README.md','SKILL.md','CHANGELOG.md','LICENSE','CORE/ROUTER.md','docs/ADDITIVE-STRUCTURE-POLICY.md','portal/index.html','tests/test_package.py',
            'WEB/README.md','WEB/WEB-BUILD-STANDARDS.md','WEB/ICONS-LUCIDE.md','WEB/LEGAL-COMPLIANCE/README.md','WEB/LEGAL-COMPLIANCE/COOKIE-BANNER-ANPD-SPEC.md',
            'SPECIALISTS/PRIVACY-LGPD-COMPLIANCE.md','CORE/SKILL-MCP-AND-PLUGIN-VETTING.md','PROMPTS/WEBSITE-STANDARDS-PREAMBLE.md',
            'VIDEO/REMOTION-PLAYBOOK.md','VIDEO/MOTION-DESIGN-PRINCIPLES.md','VIDEO/PLATFORM-EXPORT-PRESETS.md','landing-page/privacidade.html']
# Entry-point documents whose backticked module paths must exist on disk.
LINK_CHECKED = ['SKILL.md', 'CORE/ROUTER.md', 'WEB/README.md', 'AGENTS.md']
PATH_TOKEN = re.compile(r'`([A-Za-z0-9_./-]+/[A-Za-z0-9_.-]+\.(?:md|json|py|js|css|html|txt))`')

def fail(message: str) -> None:
    print(f'ERROR: {message}', file=sys.stderr)
    raise SystemExit(1)

def skill_version() -> str:
    match = re.search(r'Master Skill (\d+\.\d+\.\d+)', (ROOT / 'SKILL.md').read_text(encoding='utf-8'))
    if not match: fail('SKILL.md must declare "Master Skill X.Y.Z" in its title')
    return match.group(1)

def check_links() -> None:
    for rel in LINK_CHECKED:
        text = (ROOT / rel).read_text(encoding='utf-8')
        for token in sorted(set(PATH_TOKEN.findall(text))):
            if not (ROOT / token).is_file(): fail(f'{rel} references a missing file: {token}')

def main() -> None:
    if not MANIFEST.is_file(): fail('PACKAGE-MANIFEST.json is missing')
    data = json.loads(MANIFEST.read_text(encoding='utf-8'))
    if data.get('name') != 'Engineering Creative AI': fail('unexpected package name')
    version = skill_version()
    if data.get('version') != version: fail(f"manifest version {data.get('version')} must match SKILL.md version {version}")
    for rel in REQUIRED:
        if not (ROOT / rel).is_file(): fail(f'required file missing: {rel}')
    check_links()
    declared = {entry['path']: entry for entry in data.get('files', [])}
    actual = {p.relative_to(ROOT).as_posix() for p in ROOT.rglob('*') if p.is_file() and p != MANIFEST and '.git' not in p.parts and '__pycache__' not in p.parts}
    missing = sorted(actual - set(declared))
    stale = sorted(set(declared) - actual)
    if missing: fail('files missing from manifest: ' + ', '.join(missing[:20]))
    if stale: fail('manifest paths missing from disk: ' + ', '.join(stale[:20]))
    for rel, entry in declared.items():
        content = (ROOT / rel).read_bytes()
        digest = hashlib.sha256(content).hexdigest()
        if entry.get('sha256') != digest: fail(f'hash mismatch: {rel}')
        if entry.get('bytes') != len(content): fail(f'byte count mismatch: {rel}')
    if data.get('file_count') != len(actual) + 1: fail('file_count mismatch (includes manifest itself)')
    print(f"OK: {data['name']} {data['version']} — {len(actual)+1} files; hashes, required paths and entry-point links valid.")

if __name__ == '__main__': main()
