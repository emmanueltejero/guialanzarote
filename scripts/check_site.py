"""Run from the repository with python scripts/check_site.py before publishing."""
from pathlib import Path
import re
from urllib.parse import urlsplit
from xml.etree import ElementTree

root = Path(__file__).resolve().parents[1]
domain = 'https://gacomarlanzarote.com/'
entries = [root/'index.html', *sorted(root.glob('*/index.html'))]
assets = re.findall(r'"([^"]+)"', (root/'sw.js').read_text().split('const root=')[0])
urls = {el.text for el in ElementTree.parse(root/'sitemap.xml').iterfind('.//{*}loc')}
expected = set()
assert len(set(assets)) == len(assets)
for asset in assets:
    assert (root / urlsplit(asset).path).exists(), asset
for page in entries:
    path = page.relative_to(root).as_posix().removesuffix('index.html')
    html = page.read_text()
    url = domain + path
    assert f'rel="canonical" href="{url}"' in html, page
    assert f'property="og:url" content="{url}"' in html, page
    assert '<meta name="description"' in html, page
    if 'noindex' not in html:
        expected.add(url)
    image = re.search('property="og:image" content="([^"]+)"',html)[1]
    assert image.startswith(domain) and (root/image[len(domain):]).is_file(), image
    for link in re.findall(r'(?:href|src)="([^"]+)"',html):
        parts = urlsplit(link)
        if parts.scheme or not parts.path:
            continue
        target = root / parts.path.lstrip('/')
        assert (target/'index.html' if target.is_dir() else target).is_file(), link
        if target.suffix in ('.js','.css'):
            assert link in assets, link
assert urls == expected, urls ^ expected
print(f'{len(entries)} pages, {len(urls)} sitemap URLs, {len(assets)} offline resources')
