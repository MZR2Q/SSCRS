// node cap.js jobs.json — each job: {url,out,w,h,dsf,lang,prep,scroll,full,clipSel,pad,hover}
const { chromium } = require('playwright'); const fs=require('fs'); const path=require('path');
const B=process.env.CAP_BASE||'http://localhost:8765/';
const BASE='*,*::before,*::after{transition-duration:0s!important;transition-delay:0s!important}.reveal,[data-reveal]{opacity:1!important;transform:none!important}.chat-fab{display:none!important}html{scroll-behavior:auto!important}';
(async()=>{
  const jobs=JSON.parse(fs.readFileSync(process.argv[2],'utf8')); const b=await chromium.launch();
  for(const j of jobs){
    const ctx=await b.newContext({viewport:{width:j.w||1440,height:j.h||900},deviceScaleFactor:j.dsf||2});
    const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
    await p.goto(B+j.url+(j.lang==='ar'?(j.url.includes('?')?'&':'?')+'lang=ar':''),{waitUntil:'networkidle'});
    await p.addStyleTag({content:BASE+(j.css||'')});
    await p.evaluate(async()=>{await document.fonts.ready; const s=document.querySelector('[data-hero-slider]'); if(s){ s.dispatchEvent(new Event('mouseenter')); s.classList.add('is-paused'); }
      window.scrollTo(0,document.body.scrollHeight); await new Promise(r=>setTimeout(r,350)); window.scrollTo(0,0); await new Promise(r=>setTimeout(r,250));});
    if(j.prep) await p.evaluate(j.prep);
    if(j.scroll!==undefined){ const y=typeof j.scroll==='number'?j.scroll:await p.evaluate(s=>{const [sel,off]=s.split('|');const e=document.querySelector(sel);return Math.max(0,e.getBoundingClientRect().top+scrollY-(+off||0));},j.scroll); await p.evaluate(v=>window.scrollTo(0,v),y); }
    if(j.hover){ await p.hover(j.hover); }
    if(j.cursorAt){ await p.evaluate(a=>{const e=document.querySelector(a.s);const r=e.getBoundingClientRect();const c=document.createElement('div');c.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24"><path d="M5 2.5l14 9.2-6.3 1.3 3.6 7.1-2.7 1.4-3.6-7.2L5 19z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';c.style.cssText='position:fixed;z-index:99999;pointer-events:none;left:'+(r.left+r.width*a.fx)+'px;top:'+(r.top+r.height*a.fy)+'px';document.body.appendChild(c);},{s:j.cursorAt,fx:j.cfx===undefined?0.7:j.cfx,fy:j.cfy===undefined?0.6:j.cfy}); }
    await p.waitForTimeout(j.wait||350);
    const out=path.resolve(j.out); let opt={path:out};
    if(j.full) opt.fullPage=true;
    if(j.clipSel){ const r=await p.evaluate(a=>{const e=document.querySelector(a.s);const r=e.getBoundingClientRect();const pd=a.p;const x=Math.max(0,r.left-pd);const inView=r.top-pd>=0&&r.bottom+pd+(a.xb||0)<=innerHeight;return {inView,x,y:(inView?r.top:r.top+scrollY)-pd,width:Math.min(innerWidth-x,r.width+2*pd),height:r.height+2*pd+(a.xb||0)};},{s:j.clipSel,p:j.pad||0,xb:j.extraBottom||0}); if(r.y<0){r.height+=r.y;r.y=0;} if(!r.inView) opt.fullPage=true; delete r.inView; opt.clip=r; }
    if(j.span){ const r=await p.evaluate(a=>{const A=document.querySelector(a.a).getBoundingClientRect(),B=document.querySelector(a.b).getBoundingClientRect();return {x:0,y:A.top+scrollY-a.p,width:innerWidth,height:(B.bottom-A.top)+2*a.p};},{a:j.span[0],b:j.span[1],p:j.pad||0}); opt.fullPage=true; opt.clip=r; }
    await p.screenshot(opt); console.log('✓',j.out,errs.length?('ERRORS: '+errs.join(' | ')):'');
    await ctx.close();
  } await b.close();
})();
