import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

def read(rel):
    return (ROOT / rel).read_text(encoding='utf-8')

class PackageStructureTests(unittest.TestCase):
    def test_manifest_exists_and_version(self):
        data = json.loads(read('PACKAGE-MANIFEST.json'))
        skill_version = re.search(r'Master Skill (\d+\.\d+\.\d+)', read('SKILL.md')).group(1)
        self.assertEqual(data['version'], skill_version)
        self.assertGreater(data['file_count'], 60)

    def test_previous_baselines_are_preserved(self):
        for version in ('BASELINE-V1', 'BASELINE-V2'):
            self.assertTrue((ROOT / 'ARCHIVE' / 'PREVIOUS-BASELINES' / version / 'README.md').is_file())
            self.assertTrue((ROOT / 'ARCHIVE' / 'PREVIOUS-BASELINES' / version / 'SKILL.md').is_file())

    def test_additive_policy_exists(self):
        self.assertIn('não remover', read('docs/ADDITIVE-STRUCTURE-POLICY.md').lower())

    def test_portal_has_reduced_motion_support(self):
        self.assertIn('prefers-reduced-motion', read('portal/styles.css'))

    def test_landing_page_has_animated_canvas_hero_and_fallback(self):
        html = read('landing-page/index.html')
        css = read('landing-page/styles.css')
        script = read('landing-page/scene.js')
        self.assertIn('class="hero-canvas"', html)
        self.assertIn('prefers-reduced-motion', css)
        self.assertIn('prefers-reduced-motion', script)
        self.assertIn('requestAnimationFrame', script)
        self.assertIn('fallback', script)

    def test_landing_page_workflow_packages_static_artifact(self):
        workflow = read('.github/workflows/build-landing-page.yml')
        self.assertIn('landing-page/dist/', workflow)
        self.assertIn('actions/upload-artifact@v4', workflow)
        self.assertNotIn('deploy-pages', workflow)

    def test_skill_has_frontmatter(self):
        text = read('SKILL.md')
        self.assertTrue(text.startswith('---\n'))
        self.assertIn('name: planta-azul', text)

    def test_skill_keeps_direct_execution_and_client_site_prompt_policy(self):
        text = read('SKILL.md').lower()
        router = read('CORE/ROUTER.md').lower()
        self.assertIn('execução direta', text)
        self.assertIn('etapas de execução', router)
        self.assertIn('site de empresa/cliente externo', text)
        self.assertIn('site de empresa/cliente externo', router)

    def test_lgpd_and_web_standards_are_routed(self):
        skill = read('SKILL.md')
        router = read('CORE/ROUTER.md')
        for path in ('SPECIALISTS/PRIVACY-LGPD-COMPLIANCE.md', 'WEB/WEB-BUILD-STANDARDS.md', 'WEB/ICONS-LUCIDE.md'):
            self.assertIn(path, skill)
            self.assertIn(path, router)
            self.assertTrue((ROOT / path).is_file())
        self.assertTrue((ROOT / 'WORKFLOWS' / 'PRIVACY-AND-COOKIE-AUDIT.md').is_file())

    def test_lucide_is_the_icon_standard(self):
        self.assertIn('Lucide', read('SKILL.md'))
        self.assertIn('Lucide', read('PROMPTS/WEBSITE-STANDARDS-PREAMBLE.md'))
        icons = read('WEB/ICONS-LUCIDE.md')
        self.assertIn('https://lucide.dev', icons)
        self.assertIn('emoji', icons.lower())

    def test_web_standards_cover_core_requirements(self):
        text = read('WEB/WEB-BUILD-STANDARDS.md')
        for needle in ('Lucide', 'LGPD', 'WCAG 2.2', 'ECA-DIGITAL-MINORS.md', '[PREENCHER'):
            self.assertIn(needle, text)

    def test_preamble_requires_cookie_banner_and_legal_pages(self):
        text = read('PROMPTS/WEBSITE-STANDARDS-PREAMBLE.md')
        for needle in ('Rejeitar opcionais', 'Política de Privacidade', 'Política de Cookies', 'Lucide'):
            self.assertIn(needle, text)

    def test_cookie_banner_has_equal_prominence_and_keyboard_support(self):
        js = read('WEB/LEGAL-COMPLIANCE/COOKIE-CONSENT-EXAMPLE/cookie-consent.js')
        css = read('WEB/LEGAL-COMPLIANCE/COOKIE-CONSENT-EXAMPLE/cookie-consent.css')
        self.assertNotIn('data-action="accept" class="eca-primary"', js)
        self.assertIn('data-action="reject"', js)
        self.assertIn('Escape', js)
        self.assertIn('maxAgeDays', js)
        self.assertIn('.eca-consent__panel button.eca-primary', css)

    def test_vetting_module_treats_external_content_as_data(self):
        text = read('CORE/SKILL-MCP-AND-PLUGIN-VETTING.md').lower()
        self.assertIn('dado, não ordem', text)

    def test_video_modules_cover_remotion_motion_and_export(self):
        remotion = read('VIDEO/REMOTION-PLAYBOOK.md')
        for needle in ('useCurrentFrame', 'clamp', 'CSS transitions', 'premountFor', 'calculateMetadata', 'ffprobe'):
            self.assertIn(needle, remotion)
        self.assertIn('ease-out', read('VIDEO/MOTION-DESIGN-PRINCIPLES.md'))
        self.assertIn('faststart', read('VIDEO/PLATFORM-EXPORT-PRESETS.md'))
        index = read('VIDEO/README.md')
        for name in ('REMOTION-PLAYBOOK.md', 'MOTION-DESIGN-PRINCIPLES.md', 'PLATFORM-EXPORT-PRESETS.md'):
            self.assertIn(name, index)
        for path in ('VIDEO/REMOTION-PLAYBOOK.md', 'VIDEO/MOTION-DESIGN-PRINCIPLES.md', 'VIDEO/PLATFORM-EXPORT-PRESETS.md'):
            self.assertIn(path, read('SKILL.md'))

    def test_landing_page_is_current_accessible_and_discloses_third_parties(self):
        version = re.search(r'Master Skill (\d+\.\d+\.\d+)', read('SKILL.md')).group(1)
        html = read('landing-page/index.html')
        self.assertIn('V' + version, html)
        self.assertNotIn('V3.0.3', html)
        self.assertIn('skip-link', html)
        self.assertIn('rel="canonical"', html)
        self.assertIn('privacidade.html', html)
        self.assertNotIn('gsap@3/', html)
        privacy = read('landing-page/privacidade.html')
        for needle in ('Google Fonts', 'GitHub Pages'):
            self.assertIn(needle, privacy)

if __name__ == '__main__':
    unittest.main()
