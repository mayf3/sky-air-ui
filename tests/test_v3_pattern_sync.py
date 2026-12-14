"""The preview sync keeps native patterns opt-in and checks every selected file."""
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


class PatternSyncTest(unittest.TestCase):
    def test_optional_files_and_lock(self):
        with tempfile.TemporaryDirectory() as temp:
            public = Path(temp)
            target = public / "v3"

            def sync(*args, ok=True):
                result = subprocess.run(
                    [sys.executable, str(ROOT / "tools/sync-v3-preview.py"),
                     "--public", str(public), *args], capture_output=True, text=True
                )
                self.assertEqual(result.returncode == 0, ok, result.stderr)

            sync()
            self.assertFalse((target / "patterns").exists())
            layer = target / "controls-3.4.css"
            self.assertFalse(layer.exists())
            sync("--with-controls", "--check", ok=False)
            sync("--with-controls")
            self.assertEqual(layer.read_bytes(), (ROOT / "packages/react/src" / layer.name).read_bytes())
            sync("--check")
            layer.write_text("locally modified")
            sync("--check", ok=False)
            sync(ok=False)
            sync("--force")
            sync("--check")
            sync("--with-patterns", "--check", ok=False)
            sync("--with-patterns")
            sync("--check")
            component = target / "patterns/trace-inspector.js"
            self.assertEqual(component.read_bytes(), (ROOT / "src/v3/patterns/trace-inspector.js").read_bytes())
            component.write_text("locally modified")
            sync("--check", ok=False)
            sync(ok=False)
            sync("--force")
            sync("--check")
            lock = json.loads((target / "lock.json").read_text())
            del lock["files"]["patterns/trace-inspector.js"]
            (target / "lock.json").write_text(json.dumps(lock))
            sync("--check", ok=False)
