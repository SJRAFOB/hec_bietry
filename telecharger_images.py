# Télécharge les 24 photos des filières (Unsplash, licence libre) dans media/filieres/
# Usage (dans le dossier hec) :   python telecharger_images.py
import os, urllib.request
WEB = {
'licence-finance-comptabilite':'1709880945165-d2208c6ad2ec','licence-marketing':'1533750349088-cd871a92f312',
'licence-gestion-patrimoine':'1758519289074-9de36003622b','licence-marketing-international':'1650526087824-163941841b52',
'licence-ressources-humaines':'1686771416282-3888ddaf249b','licence-logistique':'1759826350352-c5b0b77729bd',
'licence-droit-affaires':'1774898988393-5c752e4d55e9','licence-communication-digitale':'1690883793939-f8cca2f28ee0',
'licence-administration-affaires':'1541746972996-4e0b0f43e02a','licence-numerique-multimedia':'1572044162444-ad60f128bdea',
'licence-informatique':'1555066931-4365d14bab8c','master-finance':'1611974789855-9c2a0a7236a3',
'master-audit-controle-gestion':'1711097383282-28097ae16b1d','master-marketing-management':'1557804506-669a67965ba0',
'master-gestion-rh':'1765020553552-6286dde23660','master-droit-affaires-fiscalite':'1554224155-cfa08c2a758f',
'master-management-administration-affaires':'1573167507387-6b4b98cb7c13','master-communication-digitale':'1611926653458-09294b3142bf',
'master-transport-logistique':'1578575437130-527eed3abbec','master-management-projets':'1503551723145-6c040742065b-v2',
'master-informatique':'1772235231771-f17980e811e4','master-developpement-durable':'1762381157076-4872b31961e0',
'master-intelligence-economique':'1551288049-bebda4e38f71','master-management-qualite':'1748256086767-8974ee677f77'}

dossier = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'media', 'filieres')
os.makedirs(dossier, exist_ok=True)
ok = 0
for slug, ident in WEB.items():
    cible = os.path.join(dossier, slug + '.jpg')
    if os.path.exists(cible) and os.path.getsize(cible) > 5000:
        ok += 1; continue
    url = f'https://images.unsplash.com/photo-{ident}?ixlib=rb-4.1.0&w=800&h=500&fit=crop&q=75&auto=format&fm=jpg'
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=30) as r, open(cible, 'wb') as f:
            f.write(r.read())
        ok += 1; print('OK ', slug)
    except Exception as e:
        print('ERREUR', slug, e)
print(f'{ok}/{len(WEB)} images dans media/filieres/')
