# Maakt js/plaatsen.json: Nederlandse plaatsen, wijken, parken, natuurgebieden en meren met hun plek op de kaart.
# Zo kan Mijn vogels een getypte plek opzoeken zonder dat die plek naar een server gaat.
# Bron: Overture Maps (openbaar op Amazon S3), gemaakt van OpenStreetMap en andere open data. Bron noemen, zie fotos.html.
# Gebruik: pip install pyarrow shapely && python tools/plaatsen.py [uitgave, bijvoorbeeld 2026-12-16.0]
# Regel in het bestand: [naam, lat, lng, bij welke plaats of provincie (nummer in 'bij'), gewicht, zoom]
import json, math, os, re, sys
import pyarrow.compute as pc, pyarrow.dataset as ds, pyarrow.fs as fs
from shapely import wkb, prepare, STRtree, Point

UITGAVE = sys.argv[1] if len(sys.argv) > 1 else '2026-12-16.0'
s3 = fs.S3FileSystem(anonymous=True, region='us-west-2', proxy_options=os.environ.get('HTTPS_PROXY'))

def haal(thema, soort, filter, kolommen):
    d = ds.dataset(f'overturemaps-us-west-2/release/{UITGAVE}/theme={thema}/type={soort}/', filesystem=s3, format='parquet')
    return d.to_table(columns=kolommen, filter=filter).to_pylist()

b = lambda k: pc.field('bbox', k)
IN_BEELD = (b('xmin') > 3.2) & (b('xmax') < 7.3) & (b('ymin') > 50.7) & (b('ymax') < 53.7) & pc.field('names', 'primary').is_valid()
km = lambda a, c: math.hypot((a[0] - c[0]) * 111.2, (a[1] - c[1]) * 68)

gebied = haal('divisions', 'division_area', (pc.field('country') == 'NL') & (pc.field('subtype') == 'country'), ['geometry'])
nederland = [wkb.loads(g['geometry']) for g in gebied]
for g in nederland: prepare(g)

def namen(n):
    uit = [n['primary']] + [v for k, v in (n['common'] or []) if k in ('nl', 'fy')]
    uit += [r['value'] for r in (n['rules'] or []) if r['variant'] in ('common', 'alternate', 'short') and r['language'] in (None, 'nl', 'fy')]
    schoon = []
    for x in uit:
        for y in re.split(r'\s*[;/]\s*', x):
            if 2 <= len(y) <= 60 and re.search('[A-Za-z]{2}', y) and y not in schoon: schoon.append(y)
    return schoon

PROVINCIE = {'NL-DR': 'Drenthe', 'NL-FL': 'Flevoland', 'NL-FR': 'Friesland', 'NL-GE': 'Gelderland', 'NL-GR': 'Groningen', 'NL-LI': 'Limburg', 'NL-NB': 'Noord-Brabant',
             'NL-NH': 'Noord-Holland', 'NL-OV': 'Overijssel', 'NL-UT': 'Utrecht', 'NL-ZE': 'Zeeland', 'NL-ZH': 'Zuid-Holland'}
GEWICHT = {'city': 9, 'town': 7, 'village': 5, 'hamlet': 2}
ZOOM = {9: 12, 7: 13, 5: 14, 2: 15}
rijen, kernen = [], []   # rij: [namen, lat, lng, bij, gewicht, zoom]
for p in haal('divisions', 'division', IN_BEELD & (pc.field('country') == 'NL'), ['names', 'subtype', 'class', 'region', 'geometry']):
    g = wkb.loads(p['geometry']); lat, lng = g.y, g.x
    if p['subtype'] == 'locality':
        w = GEWICHT.get(p['class'], 2)
        rijen.append([namen(p['names']), lat, lng, PROVINCIE.get(p['region'], ''), w, ZOOM[w]])
        if w >= 5: kernen.append((lat, lng, namen(p['names'])[0], w))
    elif p['subtype'] in ('macrohood', 'neighborhood', 'microhood'):
        rijen.append([namen(p['names']), lat, lng, None, 2, 14])

boom = STRtree([Point(k[1] * .612, k[0]) for k in kernen])
def bij(lat, lng):
    # De dichtstbijzijnde kern; een stad trekt wat harder dan een dorp.
    vlak = [kernen[i] for i in boom.query(Point(lng * .612, lat).buffer(.13))]
    return min(vlak, key=lambda k: km((lat, lng), k) - (k[3] - 5) * .9)[2] if vlak else ''

SOORTEN = {
    'land_use': ['park', 'nature_reserve', 'national_park', 'wilderness_area', 'zoo', 'recreation_ground', 'protected_landscape_seascape'],
    'land': ['forest', 'wood', 'heath', 'beach', 'island', 'islet', 'archipelago', 'wetland', 'sand', 'dune', 'peninsula'],
    'water': ['lake', 'reservoir', 'water', 'pond', 'lagoon', 'oxbow', 'bay'],
}
for soort, klassen in SOORTEN.items():
    for p in haal('base', soort, IN_BEELD & pc.field('class').isin(klassen), ['names', 'class', 'bbox', 'geometry']):
        x = p['bbox']; breed = km((x['ymin'], x['xmin']), (x['ymax'], x['xmax']))
        if breed < (.25 if p['class'] in ('water', 'pond', 'islet', 'wood', 'forest', 'sand', 'wetland') else .08): continue
        g = wkb.loads(p['geometry'])
        punt = g.centroid if g.geom_type in ('Point', 'LineString', 'MultiLineString') or g.contains(g.centroid) else g.representative_point()
        if not any(n.contains(punt) for n in nederland): continue
        w = 6 if breed > 8 else 4 if breed > 2 else 3 if breed > .5 else 1
        rijen.append([namen(p['names']), punt.y, punt.x, None, w, 11 if breed > 12 else 12 if breed > 6 else 13 if breed > 3 else 14 if breed > 1.2 else 15])

# Bekende gebieden die in de bron ontbreken of anders heten (plek: Wikipedia).
hier = os.path.dirname(os.path.abspath(__file__))
for naam, lat, lng in json.load(open(os.path.join(hier, 'plaatsen-extra.json'))): rijen.append([[naam], lat, lng, None, 6, 12])
# En de goede vogelplekken van Topspot, bijvoorbeeld 'Lauwersmeer - Ezumakeeg'. Die staan op een paar kilometer nauwkeurig.
for maand in range(1, 13):
    for t in json.load(open(os.path.join(hier, '..', 'topspot', f'{maand}.json')))['plekken']:
        deel = re.sub(r'\s*(\(.*?\)|e\.o\.)', '', t['naam']).split(' - ')
        if '/' in deel[-1] or not re.match(r"[A-Z']", deel[-1]) or (len(deel) > 1 and deel[-1] in ('Noord', 'Oost', 'Zuid', 'West', 'Haven', 'Pier', 'Schor')): continue
        rijen.append([[deel[-1]], t['lat'], t['lng'], deel[0] if len(deel) > 1 else None, 0, 13])

# Dezelfde naam vlak bij elkaar is één plek: de belangrijkste blijft.
rijen.sort(key=lambda r: -r[4])
gezien, uit, nr = {}, [], {}
for ns, lat, lng, b_, w, z in rijen:
    if b_ is None: b_ = bij(lat, lng)
    for i, n in enumerate(ns):
        k = re.sub(r'[^a-z0-9]', '', n.lower())
        if any(km((lat, lng), q) < (4 if w else 12) for q in gezien.get(k, [])): continue
        gezien.setdefault(k, []).append((lat, lng))
        uit.append([n, round(lat, 4), round(lng, 4), nr.setdefault(b_, len(nr)), w, z])
uit.sort(key=lambda r: r[0])
doel = os.path.join(hier, '..', 'js', 'plaatsen.json')
with open(doel, 'w') as f: f.write('{"bij":' + json.dumps(list(nr), ensure_ascii=False, separators=(',', ':')) + ',"plaatsen":[\n' + ',\n'.join(json.dumps(r, ensure_ascii=False, separators=(',', ':')) for r in uit) + '\n]}\n')
print(len(uit), 'plekken,', os.path.getsize(doel) // 1024, 'kB')
