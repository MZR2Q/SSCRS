# -*- coding: utf-8 -*-
# Assembles the "final look" deck from the screenshots in shots/.
import os
from PIL import Image
W=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))
S=lambda n: os.path.join(W,'shots',n+'.png')
def jpg(im,name,maxw,q=88):
    if isinstance(im,str): im=Image.open(im)
    im=im.convert('RGB')
    if im.width>maxw: im=im.resize((maxw,round(im.height*maxw/im.width)),Image.LANCZOS)
    im.save(os.path.join(W,'img',name+'.jpg'),quality=q,optimize=True); return 'img/'+name+'.jpg',im.width,im.height
def cut(name,src,bounds,css_w,maxw):
    im=Image.open(S(src)); k=im.width/css_w; out=[]
    for i,(a,b) in enumerate(bounds):
        out.append(jpg(im.crop((0,round(a*k),im.width,round(min(b*k,im.height)))),f'{name}-{i}',maxw))
    return out
P=[]; pg=[0]
def page(body):
    pg[0]+=1; P.append(f'<section class="page">{body}<div class="foot"><span>SSCRS — الشكل النهائي</span><span class="num">{pg[0]}</span></div></section>')
def head(title,tag,idea):
    return f'<div class="head"><h2>{title}</h2><span class="tag">{tag}</span></div><p class="idea">{idea}</p>'
fr=lambda p: f'<div class="frame"><img src="{p[0]}"></div>'
def cols(items,avail=150.0,gap=5.0,maxw=None):
    """Side-by-side images sharing one height budget; returns html."""
    n=len(items); tot=273.0-gap*(n-1)
    w=min(tot/n, min(avail/(it[2]/it[1]) for it in items))
    if maxw: w=min(w,maxw)
    return f'<div class="cols" style="grid-template-columns:repeat({n},{w:.1f}mm);gap:{gap}mm">'+''.join(fr(it) for it in items)+'</div>'

# 1 — home, first screen
p=jpg(S('f-home-top'),'home-top',2200)
page(head('الصفحة الرئيسية — أول شاشة','الشكل النهائي','نفس الوضع الحالي بألوانه، مع الناف بار الجديد وبطاقة الهيرو الكحلية وقد صارت سلايدر أخبار.')+
     f'<div class="one" style="width:232mm">{fr(p)}</div>')

# 2 — news slider
fs=[jpg(S(n),n,1300) for n in ['f-slide-1','f-slide-move','f-slide-2']]
caps=['الخبر الأول','أثناء الانتقال — الخبر ينزلق جانبًا','الخبر الثاني']
page(head('<i>١</i>سلايدر الأخبار','بطاقة الهيرو','البطاقة الكحلية نفسها بشكلها الحالي، ومحتواها صار أخبارًا تنزلق جانبًا تلقائيًا كل ٥٫٥ ثانية: تصنيف الخبر، عنوانه، تاريخه، وزر «اقرأ المزيد». تتوقف عند مرور المؤشر، وفيها أسهم ونقاط للتنقل. التغيير الوحيد في الشكل وسم صغير «آخر الأخبار» أعلى البطاقة. الأخبار الخمسة مؤقتة وتُعدَّل من ملف واحد.')+
     '<div class="cols" style="grid-template-columns:repeat(3,1fr);gap:5mm">'+''.join(f'<figure><figcaption>{c}</figcaption>{fr(f)}</figure>' for c,f in zip(caps,fs))+'</div>')

# 3 — home, full page in order
hs=cut('home','f-home-full',[(0,1816),(1816,3717),(3717,6301)],1440,1300)
page(head('<i>٢</i>ترتيب الصفحة الرئيسية','الأرقام قبل العضويات','الصفحة كاملة من اليمين إلى اليسار: الهيرو والبوكسات الأربعة ثم «الجمعية في أرقام»، ثم فئات العضوية المسعّرة والأخبار، ثم المعرض والشركاء والتذييل.')+cols(hs[::-1] if False else hs,avail=152.0))

# 4 — navbar
rows=''
for n,lab in [('f-nav-default','الوضع العادي'),('f-nav-hover','عند التحويم (Hover) — أسلوب المقترح ٢: خلفية نعناعية وخط أخضر أسفل الشريط'),('f-nav-open','القائمة المنسدلة — تخرج من نفس الخط الأخضر'),('f-nav-active','الصفحة الحالية (Active) — نفس أسلوب التحويم'),('f-nav-ar','بالعربية')]:
    p=jpg(S(n),n,2600); rows+=f'<div class="st"><span>{lab}</span>{fr(p)}</div>'
page(head('<i>٣</i>الناف بار','المقترح ١ + هوفر المقترح ٢','شكل وحجم وخط المقترح ١ (Inter بحجم 16px وسماكة واضحة)، وحالتا التحويم والصفحة الحالية بأسلوب المقترح ٢. أُضيف رابط «Members»، وصار دخول الأعضاء أيقونة.')+
     f'<div class="strips" style="width:236mm">{rows}</div>')

# 5 — two of the four tiles outlined
qb,qa,qr=[jpg(S(n),n,2400) for n in ['f-box-quads-before','f-box-quads','f-box-quads-ar']]
fig=lambda c,im: f'<figure style="margin-bottom:3mm"><figcaption>{c}</figcaption>{fr(im)}</figure>'
page(head('<i>٤</i>البوكسات الأربعة: اثنان غير مملوءين','بوكسات الصفحة الرئيسية','الأول والثالث بقيا مملوءين بلونيهما الحاليين، والثاني والرابع صارا أبيضين بحدّ رفيع مع بقاء لون كلٍّ منهما في الأيقونة والرابط. باقي بوكسات الموقع الكحلية لم تُمَس.')+
     '<div class="one" style="width:184mm">'+fig('قبل — الأربعة مملوءة',qb)+fig('بعد — مملوء وغير مملوء بالتناوب',qa)+fig('بعد — بالعربية',qr)+'</div>')

# 6 — Members → apply
js=cut('join','f-join-full',[(0,1114),(1114,2397)],1440,1500)
page(head('<i>٥</i>Members ← التقديم على العضوية','صفحة جديدة: join.html','رابط «Members» في الناف بار، وزرّا «Join the Society» و«Become a Member»، كلها تؤدي إلى هذه الصفحة: الفئات الثلاث ثم ثلاث خطوات للتقديم مع تحميل النموذج والمراسلة.')+cols(js,avail=142.0,gap=6.0))

# 7 — Membership → current members
d=cut('dir','f-dir-full',[(0,1720)],1440,1500)+[jpg(S('f-dir-ar'),'dir-ar',1500)]
page(head('<i>٥</i>Membership ← الأعضاء الحاليون بصورهم','صفحة جديدة: directory.html','رابط «Membership» يفتح دليل الأعضاء: بطاقة لكل عضو فيها صورته واسمه وتخصصه وجهة عمله ومدينته ونوع عضويته، مع بحث فوري. الأعضاء عيّنة مؤقتة، والصورة الرمزية تظهر لمن لا صورة له بعد. على اليسار النسخة العربية.')+cols(d,avail=140.0,gap=6.0))

# 8 — Arabic home
p=jpg(S('f-home-top-ar'),'home-top-ar',2200)
page(head('الصفحة الرئيسية بالعربية','نفس التعديلات عند تبديل اللغة','الناف بار والسلايدر والبوكسات تنعكس كاملة من اليمين إلى اليسار، والسلايدر ينزلق بالاتجاه المعاكس.')+
     f'<div class="one" style="width:232mm">{fr(p)}</div>')

CSS='''@page{size:A4 landscape;margin:0}*{box-sizing:border-box;margin:0;padding:0}
:root{--ink:#0B2444;--navy:#1B4C93;--green:#3C7A2A;--deep:#2F5A24;--mint:#E7F1E2;--muted:#6B778C;--line:#E0E6EE;--g50:#F5F7FA}
body{font-family:"IBM Plex Sans Arabic","IBM Plex Sans",sans-serif;color:var(--ink);background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:297mm;height:210mm;padding:11mm 12mm 12mm;page-break-after:always;position:relative;overflow:hidden}
.page:last-child{page-break-after:auto}
.foot{position:absolute;bottom:5mm;left:12mm;right:12mm;display:flex;justify-content:space-between;font-size:7.5pt;color:var(--muted)}
.num{font-family:"IBM Plex Sans";direction:ltr}
.head{display:flex;align-items:center;justify-content:space-between;gap:6mm;margin-bottom:2mm}
h2{font-size:15pt;font-weight:600;line-height:1.3}
h2 i{font-style:normal;display:inline-grid;place-items:center;width:8mm;height:8mm;border-radius:50%;background:var(--deep);color:#fff;font-size:11pt;margin-inline-end:3mm;vertical-align:middle}
.tag{flex:none;font-size:8.5pt;color:var(--deep);background:var(--mint);border:1px solid #CFE3C6;padding:1.2mm 3.5mm;border-radius:99px;white-space:nowrap;font-weight:600}
.idea{font-size:9.5pt;line-height:1.75;color:#3F4A5C;margin-bottom:3.5mm;max-width:262mm}
.frame{border:1px solid var(--line);border-radius:3px;overflow:hidden;background:#fff}
.frame img{display:block;width:100%}
.one{margin:0 auto}
.cols{display:grid;justify-content:center;align-items:start}
figure{margin:0}figcaption{font-size:8.5pt;font-weight:600;color:var(--navy);margin-bottom:1.2mm}
.strips{margin:0 auto}.st{margin-bottom:2.2mm}.st span{display:block;font-size:8.5pt;font-weight:600;color:var(--navy);margin-bottom:.9mm}
'''
html=f'''<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>SSCRS — الشكل النهائي</title>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<style>{CSS}</style></head><body>{''.join(P)}</body></html>'''
open(os.path.join(W,'deck.html'),'w',encoding='utf-8').write(html); print('deck pages',pg[0])
