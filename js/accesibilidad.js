/* ==================================================================
   Empleo ULEAM · Accesibilidad y personalización (mejoras v1.1)
   Se carga después de trayectoria.js y antes de app.js.
   M2 · 1.3.1 / 2.4.6: título principal (H1) en el inicio público.
   M4 · 1.3.5 Identificar el propósito de la entrada: autocomplete en correo y celular.
   M6 · ISO 9241-110 Personalización: tamaño del texto, espaciado, enlaces subrayados,
        foco reforzado y movimiento reducido, guardados en este navegador.
   ================================================================== */

/* M4: los campos de correo y celular declaran su propósito para que el navegador
   y las tecnologías de apoyo los autocompleten (también evita reescribir datos, 3.3.7). */
const AC_TIPO={email:'email',cel:'tel-national'};
const fldBase=fld;
fld=o=>fldBase(o.ac||o.ro||!AC_TIPO[o.v]?o:{...o,ac:AC_TIPO[o.v]});

/* M2: la portada tenía solo H2 (el lema del carrusel); un lector de pantalla no encontraba el H1. */
const landingBase=Vw.landing;
Vw.landing=()=>`<h1 class="sr">Empleo ULEAM: empleo, pasantías y prácticas para estudiantes y graduados de la ULEAM</h1>`+landingBase();

/* M6: preferencias de visualización */
const A11Y={
  k:'empleo-uleam-a11y',
  p:{t:0,esp:false,lnk:false,mov:false,foco:false},
  load(){try{Object.assign(this.p,JSON.parse(localStorage.getItem(this.k))||{})}catch(e){}
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)this.p.mov=true;this.apply()},
  save(){try{localStorage.setItem(this.k,JSON.stringify(this.p))}catch(e){}},
  apply(){const c=document.documentElement.classList;
    c.remove('a11y-t1','a11y-t2');if(this.p.t)c.add('a11y-t'+this.p.t);
    ['esp','lnk','mov','foco'].forEach(k=>c.toggle('a11y-'+k,!!this.p[k]));
    if(this.p.mov&&typeof Car!=='undefined'&&!Car.paused){Car.paused=true;Car.stop&&Car.stop()}},
  set(k,v){this.p[k]=v;this.apply();this.save();
    UI.toast(k==='t'?`Tamaño del texto: ${['normal','grande','muy grande'][v]}`:'Preferencia guardada en este navegador')},
  reset(){this.p={t:0,esp:false,lnk:false,mov:false,foco:false};this.apply();this.save();UI.close();UI.toast('Preferencias restablecidas')},
  panel(){const p=this.p;
    const sw=(k,t,d)=>`<label class="a11y-sw"><input type="checkbox" ${p[k]?'checked':''} onchange="A11Y.set('${k}',this.checked)"><span>${t}<small>${d}</small></span></label>`;
    return `<h3 style="margin:18px 0 6px">Accesibilidad y preferencias</h3><p class="muted small" style="margin-bottom:8px">Ajusta la plataforma a tu forma de leer y navegar. Se guarda solo en este navegador.</p>
      <div class="a11y-set"><fieldset><legend>Tamaño del texto</legend><div class="a11y-seg">${['Normal','Grande','Muy grande'].map((t,i)=>`<label><input type="radio" name="a11y-t" ${p.t===i?'checked':''} onchange="A11Y.set('t',${i})"><span>${t}</span></label>`).join('')}</div></fieldset>
      <fieldset><legend>Lectura y navegación</legend>
      ${sw('esp','Más espacio entre líneas','Facilita la lectura a personas con dislexia o baja visión.')}
      ${sw('lnk','Subrayar los enlaces','Distingue los enlaces sin depender del color.')}
      ${sw('foco','Foco del teclado reforzado','Marca amarilla gruesa en el elemento activo al usar Tab.')}
      ${sw('mov','Reducir el movimiento','Detiene el carrusel y las animaciones.')}</fieldset>
      <button class="btn btn-sec btn-block" type="button" onclick="A11Y.reset()">Restablecer preferencias</button></div>`}
};
A11Y.load();

/* Con «Reducir el movimiento» el carrusel arranca detenido y su botón lo dice (H1, 2.2.2). */
const carInitBase=Car.init;
Car.init=function(){carInitBase.apply(this,arguments);if(A11Y.p.mov){this.paused=true;this.stop();const b=document.getElementById('cpause');
  if(b){b.innerHTML=ic('play');b.setAttribute('aria-label','Reanudar carrusel')}}};

/* M8 · Migas de pan (patrón de navegación, clase 7): muestran dónde está la persona y el camino
   que siguió desde el inicio de su rol; cada nivel anterior se puede tocar para volver con sus filtros.
   H3 Control y libertad · H6 Reconocimiento · ISO 9241-110 Autoexplicación · WCAG 2.4.8 Ubicación. */
const CRUMB_PUB={landing:'Inicio',vacantes:'Vacantes',empresas:'Empresas',login:'Entrar',registro:'Crear cuenta'};
const CRUMB_PARENT={vform:'evacantes',eform:'empresa',hv:'perfil',banco:'epost'};
function crumbLabel(view,param){
  if(view==='vdetalle')return vacOf(param)?.titulo||DETAIL.vdetalle;
  if(view==='aempdet')return empOf(param)?.comercial||DETAIL.aempdet;
  if(view==='ats'){const v=vacOf(param);return v?'Postulantes: '+v.titulo:DETAIL.ats}
  if(view==='cand'){const p=D.postulaciones.find(x=>x.id===param);return p?uname(D.users.find(u=>u.id===p.userId))||DETAIL.cand:DETAIL.cand}
  if(view==='vform')return Fm.data.__edit?'Editar vacante':'Nueva vacante';
  const it=navItems().find(i=>i[0]===view);
  return DETAIL[view]||(it&&it[1])||CRUMB_PUB[view]||view;
}
A11Y.trail=function(){
  const home=navItems()[0][0];
  const t=V.prev.map((p,j)=>({view:p.view,param:p.param,j}));t.push({view:V.view,param:V.param,cur:true});
  /* Los formularios abren sin historial: se antepone la sección a la que pertenecen. */
  const sec=CRUMB_PARENT[t[0].view];if(sec&&navItems().some(i=>i[0]===sec))t.unshift({view:sec,sec:true});
  if(t[0].view!==home)t.unshift({view:home,home:true});
  return t;
};
A11Y.crumbs=function(where){
  if(['login','registro'].includes(V.view))return '';
  const t=this.trail();if(t.length<2)return '';
  return `<nav class="crumbs crumbs-${where}" aria-label="Migas de pan" data-h="3,6"><ol>${t.map(s=>{const l=esc(crumbLabel(s.view,s.param));
    return `<li>${s.cur?`<span aria-current="page" title="${l}">${l}</span>`:`<button type="button" title="Volver a ${l}" onclick="${s.home?'App.home()':s.sec?`App.nav('${s.view}')`:`A11Y.crumbTo(${s.j})`}">${l}</button>`}</li>`}).join('')}</ol></nav>`;
};
/* Volver a un nivel anterior restaura esa pantalla tal como se dejó (pestaña y posición). */
A11Y.crumbTo=function(j){const p=V.prev[j];if(!p)return App.home();V.prev=V.prev.slice(0,j);V.view=p.view;V.param=p.param;V.tab=p.tab;
  App.render();window.scrollTo(0,p.y||0);document.getElementById('main').focus({preventScroll:true})};
/* En móvil y en las páginas públicas van al inicio del contenido; en escritorio, en el encabezado fijo (ui.js). */
Object.keys(Vw).forEach(k=>{const base=Vw[k];Vw[k]=function(){return A11Y.crumbs('main')+base.apply(this,arguments)}});

/* El panel vive en Ayuda, que está en el mismo lugar en todas las pantallas (3.2.6 Ayuda coherente). */
const helpBase=UI.help;
UI.help=function(){helpBase.apply(this,arguments);const db=document.querySelector('#layer .drawer .db');
  if(db){const at=[...db.querySelectorAll('h3')].find(h=>h.textContent==='Evaluación'||h.textContent==='Datos de demostración');
    const box=document.createElement('div');box.innerHTML=A11Y.panel();at?db.insertBefore(box,at):db.appendChild(box)}};
