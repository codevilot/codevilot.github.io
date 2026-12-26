"""Refresh the committed web fonts after npm ci. Requires fonttools[woff]."""
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parents[1]
styles = root / "src/styles"
source = root / "node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2"


def write(path, chars, family):
    font = TTFont(path)
    options = subset.Options()
    options.name_IDs += [13, 14]
    job = subset.Subsetter(options)
    job.populate(text=chars)
    job.subset(font)
    # Give the modified fonts their own names, including variable font instances.
    for record in font["name"].names:
        if record.nameID in (1, 3, 4, 6, 16, 21, 25):
            record.string = family.encode(record.getEncoding())
    if "fvar" in font:
        for instance in font["fvar"].instances:
            instance.postscriptNameID = 0xffff
    font.save(styles / (family + ".woff2"))


ui = ''.join(p.read_text() for p in (root / 'src/components').glob('*.astro'))
articles = ''.join(p.read_text() for p in (root / 'src/posts').rglob('*.md'))
latin = ''.join(map(chr, range(32, 256)))
core = set(latin + ui + '←↑→↓…–—‘’“”•')
# Cover standard Korean syllables as well as those used by current posts.
hangul = {chr(i) for i in range(0xac00, 0xd7a4) if len(chr(i).encode('euc_kr', 'ignore')) == 2}
write(source, ''.join(sorted(core)), 'CodevilotUI')
write(source, ''.join(sorted((hangul | set(articles)) - core)), 'CodevilotText')
write(styles / 'Paperlogy-5Medium.woff2', 'Articles Tools 기술 글 도구 모음', 'CodevilotNav')
