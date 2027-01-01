# Rebuilds scripts/fonts/NotoSansTC-{Regular,Bold}.ttf, the fonts the Chinese
# resume is rendered with. react-pdf cannot use a variable font, so this pins
# the wght axis to 400 and 700, then subsets each to common Traditional Chinese
# plus Latin so the committed files stay small. Usage:
#   python3 scripts/fonts/subset-fonts.py NotoSansTC[wght].ttf scripts/fonts src/i18n
# (source: github.com/google/fonts/tree/main/ofl/notosanstc, SIL OFL 1.1)
import sys, pathlib
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset

src, outdir, extra_dir = sys.argv[1], pathlib.Path(sys.argv[2]), pathlib.Path(sys.argv[3])
chars = set()
# Big5 symbols + level-1 hanzi (the ~5,400 commonly used Traditional Chinese characters)
for hi in range(0xA1, 0xC7):
    for lo in list(range(0x40, 0x7F)) + list(range(0xA1, 0xFF)):
        try: chars.add(bytes([hi, lo]).decode("big5"))
        except UnicodeDecodeError: pass
chars |= {chr(c) for c in range(0x20, 0x250)}          # ASCII, Latin-1, Latin Extended
chars |= {chr(c) for c in range(0x2000, 0x2070)}       # general punctuation
chars |= {chr(c) for c in range(0x3000, 0x3040)}       # CJK punctuation
chars |= {chr(c) for c in range(0xFF00, 0xFFF0)}       # fullwidth forms
chars |= set("·•→↗←©®™")
for f in extra_dir.rglob("*"):                          # whatever the zh data uses today
    if f.suffix in (".js", ".json"): chars |= set(f.read_text(encoding="utf-8"))
chars = {c for c in chars if c.isprintable() or c == " "}

for weight, name in ((400, "Regular"), (700, "Bold")):
    vf = TTFont(src)
    static = instancer.instantiateVariableFont(vf, {"wght": weight})
    opts = subset.Options(); opts.layout_features = ["*"]; opts.name_IDs = ["*"]; opts.notdef_outline = True
    s = subset.Subsetter(opts); s.populate(unicodes=[ord(c) for c in chars]); s.subset(static)
    out = outdir / f"NotoSansTC-{name}.ttf"; static.save(out)
    print(out, out.stat().st_size // 1024, "KB,", len(static.getBestCmap()), "glyphs mapped")
