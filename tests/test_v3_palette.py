"""Keep the V3 palette used by design tools in sync with the rendered CSS."""
import json
import re
import unittest
from pathlib import Path


class V3PaletteTest(unittest.TestCase):
    def test_color_roles_match_stylesheet(self):
        source = Path(__file__).resolve().parents[1] / "src" / "v3"
        tokens = json.loads((source / "tokens.json").read_text())
        stylesheet = (source / "foundation.css").read_text()
        for scheme, selector in (("color", ".mf3"), ("dark", '.mf3[data-theme="dark"]')):
            with self.subTest(scheme=scheme):
                rule = re.search(r"^" + re.escape(selector) + r"\s*\{([^}]+)\}", stylesheet, re.M)
                self.assertIsNotNone(rule, selector)
                declarations = dict(re.findall(r"--mf-([\w-]+):\s*([^;]+);", rule[1]))
                for role, value in tokens[scheme].items():
                    self.assertEqual(declarations.get(role), value, role)
                self.assertEqual(tokens[scheme].keys(), tokens["color"].keys())


if __name__ == "__main__":
    unittest.main()
