/* ==================================================================
   Empleo ULEAM · Detalle de vacante (v1.1)
   El encabezado de la vacante (logo, título, empresa) se desplaza con el contenido.
   Al bajar aparece una barra compacta fija con el puesto y las acciones
   (Postular y Guardar), para leer el detalle sin perder la acción principal.
   Se carga después de perfil.js.
   ================================================================== */
const vacPanelBase=vacPanel;
vacPanel=function(v){const h=vacPanelBase.apply(this,arguments);if(!v||!h)return h;const e=empOf(v.empresaId);
  const mini=`<div class="vp-mini" role="region" aria-label="Acciones de la vacante"><div class="vp-mini-in"><div class="vp-mini-t"><b>${esc(v.titulo)}</b><span>${esc(e.comercial)} · ${esc(v.ciudad)}</span></div><div class="vp-mini-a">${vacCTA(v)}</div></div></div>`;
  return h.replace('<article class="vp">','<article class="vp">'+mini)};

/* En la página de una vacante, su título es el encabezado principal (WCAG 1.3.1 / 2.4.6). */
const vdetalleBase=Vw.vdetalle;
Vw.vdetalle=function(){return vdetalleBase.apply(this,arguments).replace(/<h2 class="vp-t">([\s\S]*?)<\/h2>/,'<h1 class="vp-t">$1</h1>')};

/* Muestra la barra cuando el encabezado sale de la vista, en el panel lateral o en la página completa. */
const VacMini={
  upd(){const hb=document.querySelector('header.top')?.getBoundingClientRect().bottom||0;document.documentElement.style.setProperty('--top-h',Math.max(0,Math.round(hb))+'px');
    document.querySelectorAll('.vp').forEach(vp=>{const h=vp.querySelector('.vp-h'),m=vp.querySelector('.vp-mini');if(!h||!m)return;
    const pan=vp.closest('.vpanel');const top=pan&&getComputedStyle(pan).overflowY!=='visible'?pan.getBoundingClientRect().top:(document.querySelector('header.top')?.getBoundingClientRect().bottom||0);
    const on=h.getBoundingClientRect().bottom<top+8;m.classList.toggle('on',on);m.querySelector('.vp-mini-in').toggleAttribute('inert',!on)})}
};
document.addEventListener('scroll',()=>VacMini.upd(),{capture:true,passive:true});
window.addEventListener('resize',()=>VacMini.upd());
/* ---------- Buscador del encabezado: escribir filtra directamente en la sección de cada rol ---------- */
const HS={
  cfg(){const u=me();if(!u)return null;
    if(u.rol==='candidato')return {view:'vacantes',label:'Buscar vacantes',ph:'Cargo, empresa o competencia',get:()=>V.q||'',set:q=>{V.q=q},live:q=>App.setQ(q),page:'q'};
    if(u.rol==='empresa'&&allowed('epost'))return {view:'epost',label:'Buscar postulantes',ph:'Nombre, carrera o competencia',get:()=>(V.af&&V.af.q)||'',set:q=>{(V.af||(V.af=AF0())).q=q},live:q=>App.afQ(q),page:'aq'};
    if(u.rol==='admin'&&allowed('avacantes'))return {view:'avacantes',label:'Buscar vacantes',ph:'Cargo, empresa o competencia',get:()=>(V.mf&&V.mf.q)||'',set:q=>{V.mf=V.mf||MF0();V.mf.q=q},live:q=>App.fq('mf',q),page:'fl-q'};
    return null},
  html(){const c=this.cfg();if(!c)return '';
    return `<form class="hsearch d-only" role="search" onsubmit="event.preventDefault();HS.go(this.q.value,true)" data-h="7">${ic('search')}<label class="sr" for="hs-q">${c.label}</label><input id="hs-q" name="q" type="search" placeholder="${c.label}…" title="${c.ph}" value="${esc(V.view===c.view?c.get():'')}" autocomplete="off" oninput="HS.go(this.value)"><kbd aria-hidden="true">/</kbd></form>`},
  go(q,enter){const c=this.cfg();if(!c)return;
    if(V.view===c.view){c.live(q);const pi=document.getElementById(c.page);if(pi&&pi!==document.activeElement)pi.value=q;if(enter)document.getElementById(c.page)?.scrollIntoView({block:'center'});return}
    App.nav(c.view);c.set(q);App.render();
    const el=document.getElementById('hs-q');if(el){el.value=q;el.focus();el.setSelectionRange(q.length,q.length)}}
};
const renderVacBase=App.render;
App.render=function(){renderVacBase.apply(this,arguments);VacMini.upd()};
App.render();
