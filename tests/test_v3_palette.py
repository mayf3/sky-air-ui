"""Keep the V3 design tokens, stylesheet and preview version in sync."""
import json
import re
import runpy
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "src" / "v3"


class V3PaletteTest(unittest.TestCase):
    def setUp(self):
        self.tokens = json.loads((SOURCE / "tokens.json").read_text())
        self.stylesheet = (SOURCE / "foundation.css").read_text()

    def declarations(self, selector):
        rule = re.search(r"^" + re.escape(selector) + r"\s*\{([^}]+)\}", self.stylesheet, re.M)
        self.assertIsNotNone(rule, selector)
        return dict(re.findall(r"--mf-([\w-]+):\s*([^;]+);", rule[1]))

    def test_color_and_shadow_roles_match_stylesheet(self):
        for selector, colors, shadows in (
            (".mf3", "color", "shadow"),
            ('.mf3[data-theme="dark"]', "dark", "darkShadow"),
        ):
            css = self.declarations(selector)
            for group, prefix, base in ((colors, "", "color"), (shadows, "shadow-", "shadow")):
                with self.subTest(group=group):
                    self.assertEqual(self.tokens[group].keys(), self.tokens[base].keys())
                    for role, value in self.tokens[group].items():
                        self.assertEqual(css.get(prefix + role), value, role)

    def test_shared_roles_match_stylesheet(self):
        css = self.declarations(".mf3")
        for group, name in (
            ("typography", lambda k: k.replace("size-", "text-")),
            ("space", lambda k: "space-" + k),
            ("radius", lambda k: "radius-" + k),
            ("control", lambda k: k.replace("height-", "control-")),
            ("motion", lambda k: k if k == "ease" else "duration-" + k),
            ("layout", lambda k: k),
            ("material", lambda k: k),
        ):
            for role, value in self.tokens[group].items():
                with self.subTest(group=group, role=role):
                    self.assertEqual(css.get(name(role)), value)

    def test_preview_version_matches_registry_and_sync(self):
        registry = json.loads((ROOT / "registry" / "patterns-v3.json").read_text())
        sync = runpy.run_path(str(ROOT / "tools" / "sync-v3-preview.py"))
        self.assertEqual(self.tokens["version"], registry["version"])
        self.assertEqual(self.tokens["version"], sync["VERSION"])


if __name__ == "__main__":
    unittest.main()
