"""Builds the AI for Teachers course from course/source.html.

Run:  python3 course/build.py
Makes ai-for-teachers.html (opened on the website) and downloads/ai-for-teachers.html
(one file with its fonts inside, so it works offline). Edit source.html, never those two.
"""
import base64
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
FONTS = ROOT / "fonts" / "course"
FACES = [  # family, file name, weight, style
    ("Source Serif 4", "source-serif-4", 600, "normal"), ("Source Serif 4", "source-serif-4", 700, "normal"),
    ("Source Sans 3", "source-sans-3", 400, "normal"), ("Source Sans 3", "source-sans-3", 400, "italic"),
    ("Source Sans 3", "source-sans-3", 600, "normal"), ("Source Sans 3", "source-sans-3", 700, "normal"),
    ("JetBrains Mono", "jetbrains-mono", 400, "normal"), ("JetBrains Mono", "jetbrains-mono", 600, "normal"),
    ("Fredoka", "fredoka", 500, "normal"), ("Fredoka", "fredoka", 600, "normal"),
    ("Nunito", "nunito", 400, "normal"), ("Nunito", "nunito", 600, "normal"),
    ("Nunito", "nunito", 700, "normal"), ("Nunito", "nunito", 800, "normal"),
    # The choices in Reading options
    ("OpenDyslexic", "opendyslexic", 400, "normal"), ("OpenDyslexic", "opendyslexic", 700, "normal"),
    ("Lexend", "lexend", 400, "normal"), ("Lexend", "lexend", 600, "normal"), ("Lexend", "lexend", 700, "normal"),
    ("Atkinson Hyperlegible", "atkinson-hyperlegible", 400, "normal"),
    ("Atkinson Hyperlegible", "atkinson-hyperlegible", 700, "normal"),
    ("Comic Neue", "comic-neue", 400, "normal"), ("Comic Neue", "comic-neue", 700, "normal"),
]
LICENCE = "/* These fonts are all under the SIL Open Font License 1.1: https://openfontlicense.org */"


def fonts(inside):
    rules = [LICENCE]
    for family, name, weight, style in FACES:
        file = FONTS / f"{name}-latin-{weight}-{style}.woff2"
        if inside:
            src = "data:font/woff2;base64," + base64.b64encode(file.read_bytes()).decode()
        else:
            src = f"/fonts/course/{file.name}"
        rules.append(f'@font-face{{font-family:"{family}";font-style:{style};font-weight:{weight};'
                     f'font-display:swap;src:url({src}) format("woff2")}}')
    return "\n".join(rules)


ONLINE = {
    "HEAD": '''<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta name="description" content="A free interactive course for teachers on using AI well, by Chris Eccles. Use it online or download it to share with staff.">
<link rel="canonical" href="https://christophereccles.co.uk/ai-for-teachers">
<script src="/js/count.js" data-open="ai-for-teachers" defer></script>''',
    "TOP_LINK": '<p class="src"><a href="/resources#ai-training">Chris Eccles, Resources</a></p>',
    "DOWNLOAD_LINK": '\n      <a class="dl" href="/downloads/ai-for-teachers" download="AI-for-teachers.html" data-count="ai-for-teachers">Download it to share with staff</a>',
}
DOWNLOAD = {"HEAD": "", "TOP_LINK": '<p class="src">Free staff training by Chris Eccles</p>', "DOWNLOAD_LINK": ""}


def build(parts, inside, out):
    parts = {**parts, "FONTS": fonts(inside), "READING_OPTIONS": (ROOT / "course/reading-options.js").read_text(),
             "FX": (ROOT / "course/fx.js").read_text()}
    page = re.sub(r"\{\{([A-Z_]+)\}\}", lambda m: parts[m.group(1)], (ROOT / "course/source.html").read_text())
    (ROOT / out).write_text(page)
    print(out, len(page) // 1024, "KB")


build(ONLINE, False, "ai-for-teachers.html")
build(DOWNLOAD, True, "downloads/ai-for-teachers.html")
