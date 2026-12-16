/* ==================================================================
   Empleo ULEAM · Vacantes y directorio de empresas (búsqueda, filtros, detalle, guardar/ocultar)
   Responsable: Integrante 4
   
   ================================================================== */

function vCard(v){
  const e=empOf(v.empresaId),u=me();const a=u&&u.rol==='candidato'&&iaOn()?aff(v,u.id):null;const dl=daysTo(v.cierre);const ap=u&&myPost(v.id);
  const sal=+v.salMax>0?money(v.salMin)+(v.salMax!==v.salMin?' – '+money(v.salMax):''):'Sin remuneración';
  return `<button type="button" class="vac" data-vid="${v.id}" onclick="App.openVac('${v.id}')" aria-label="${esc(v.titulo)} en ${esc(e.comercial)}">
   <span class="jc-top">${logo(e)}${a?affBadge(a):''}</span>
   <span class="jc-co"><b>${esc(e.comercial)}</b><span>${ago(v.creada)}</span></span>
   <h3>${esc(v.titulo)}</h3>
   <span class="tags"><span class="tag jt">${{empleo:'Empleo',pasantia:'Pasantía',practicas:'Prácticas'}[v.tipo]}</span><span class="tag jt">${MODS[v.modalidad]}</span>${ap?`<span class="tag t-ok">${ic('check')}Postulaste</span>`:dl<=5?`<span class="tag t-warn">${ic('clock')}Cierra en ${dl} ${dl===1?'día':'días'}</span>`:''}</span>
   <span class="jc-f"><span class="jc-s"><b>${sal}</b><span>${esc(v.ciudad)}</span></span><span class="jc-go">${ap?'Ver estado':'Ver vacante'}</span></span></button>`;
}
const pf=()=>{const u=me();if(!u)return {fav:[],hid:[]};const p=D.prefs[u.id]=D.prefs[u.id]||{};p.fav=p.fav||[];p.hid=p.hid||[];return p};
const isFav=id=>pf().fav.includes(id),isHid=id=>pf().hid.includes(id);
function vActs(v){const u=me();if(u&&u.rol!=='candidato')return '';const f=u&&isFav(v.id),h=u&&isHid(v.id);
  return `<span class="vac-act">${h?`<button type="button" class="ibtn sm" onclick="App.unhide('${v.id}')" aria-label="Volver a mostrar ${esc(v.titulo)}" data-tip="Volver a mostrar">${ic('eye')}</button>`:`<button type="button" class="ibtn sm ${f?'on':''}" onclick="App.fav('${v.id}')" aria-pressed="${!!f}" aria-label="${f?'Quitar de guardadas':'Guardar'}: ${esc(v.titulo)}" data-tip="${f?'Quitar de guardadas':'Guardar para después'}">${ic(f?'bookF':'book')}</button>${u?`<button type="button" class="ibtn sm" onclick="App.hide('${v.id}')" aria-label="No me interesa: ${esc(v.titulo)}" data-tip="No me interesa: ocultar">${ic('thumbD')}</button>`:''}`}</span>`}
function vacList(){
  const u=me(),q=norm(V.q);
  const P=pf();
  let r=D.vacantes.filter(v=>v.estado==='publicada'&&daysTo(v.cierre)>=0).filter(v=>{
    if(V.ver==='fav'){if(!P.fav.includes(v.id))return false}else if(V.ver==='hid'){if(!P.hid.includes(v.id))return false}else if(P.hid.includes(v.id))return false;
    if(V.tipo!=='all'&&v.tipo!==V.tipo)return false;if(V.emp&&V.emp!=='all'&&v.empresaId!==V.emp)return false;if(V.mod!=='all'&&v.modalidad!==V.mod)return false;if(V.ciudad!=='all'&&v.ciudad!==V.ciudad)return false;if(V.fac&&V.fac!=='all'&&!v.carreras.some(c=>CARRERAS[c]===V.fac))return false;if(V.car&&V.car!=='all'&&!v.carreras.includes(V.car))return false;
    if(q){const e=empOf(v.empresaId);const h=norm([v.titulo,e.comercial,v.ciudad,v.desc,v.competencias.join(' '),v.carreras.join(' '),TIPOS[v.tipo]].join(' '));return q.split(/\s+/).every(w=>h.includes(w))}return true});
  if(V.orden==='afinidad'&&u&&u.rol==='candidato')r.sort((a,b)=>aff(b,u.id).s-aff(a,u.id).s);
  else if(V.orden==='cierre')r.sort((a,b)=>a.cierre.localeCompare(b.cierre));else r.sort((a,b)=>b.creada.localeCompare(a.creada));
  return r;
}
Vw.vacantes=()=>{
  const u=me(),r=vacList();const act=(V.tipo!=='all')+(V.mod!=='all')+(V.ciudad!=='all')+(V.emp&&V.emp!=='all'?1:0)+(V.fac&&V.fac!=='all'?1:0)+(V.car&&V.car!=='all'?1:0)+(V.q?1:0);
  const emps=D.empresas.filter(e=>D.vacantes.some(v=>v.empresaId===e.id&&v.estado==='publicada'));
  const cities=[...new Set(D.vacantes.filter(v=>v.estado==='publicada').map(v=>v.ciudad))];
  if(!r.some(v=>v.id===V.sel))V.sel=r[0]?.id||null;
  const actF=act-(V.q?1:0);
  return `<div class="vx-top"><h1>Vacantes</h1><p class="muted" style="margin:4px 0 14px">Empleos, pasantías y prácticas de empresas verificadas.</p></div>
  <div class="fl-lay"><aside class="fl-side ${V.flOpen?'open':''}" aria-label="Filtros de vacantes" data-h="7">
   <div class="af-h"><b>Filtros</b>${actF?`<button type="button" class="lnk" onclick="App.clearF()">Limpiar (${actF})</button>`:''}</div>
   <div class="af-g"><span class="fl-l" id="ftl">Tipo de vacante</span><div class="hscroll fl-opts" role="group" aria-labelledby="ftl" data-h="6">${[['all','Todas'],...Object.entries(TIPOS)].map(([k,l])=>`<button type="button" class="chip" aria-pressed="${V.tipo===k}" onclick="App.setF('tipo','${k}')">${l}</button>`).join('')}</div></div>
   <div class="filters">
    <div class="af-g"><label for="ff">Facultad</label><select id="ff" onchange="V.car='all';App.setF('fac',this.value)"><option value="all">Todas las facultades</option>${Object.keys(FACULTADES).map(f=>`<option value="${esc(f)}" ${V.fac===f?'selected':''}>${esc(f)}</option>`).join('')}</select></div>
    <div class="af-g"><label for="fca">Carrera</label><select id="fca" onchange="if(this.value!=='all')V.fac=CARRERAS[this.value];App.setF('car',this.value)"><option value="all">Todas las carreras</option>${Object.entries(FACULTADES).filter(([f])=>!V.fac||V.fac==='all'||V.fac===f).map(([f,cs])=>`<optgroup label="${esc(f)}">${cs.map(c=>`<option value="${esc(c)}" ${V.car===c?'selected':''}>${esc(c)}</option>`).join('')}</optgroup>`).join('')}</select></div>
    <div class="af-g"><label for="fe">Empresa</label><select id="fe" onchange="App.setF('emp',this.value)"><option value="all">Todas las empresas</option>${emps.map(e=>`<option value="${e.id}" ${V.emp===e.id?'selected':''}>${esc(e.comercial)}</option>`).join('')}</select></div>
    <div class="af-g"><label for="fm">Modalidad</label><select id="fm" onchange="App.setF('mod',this.value)"><option value="all">Cualquier modalidad</option>${Object.entries(MODS).map(([k,l])=>`<option value="${k}" ${V.mod===k?'selected':''}>${l}</option>`).join('')}</select></div>
    <div class="af-g"><label for="fc">Ciudad</label><select id="fc" onchange="App.setF('ciudad',this.value)"><option value="all">Todas las ciudades</option>${cities.map(c=>`<option ${V.ciudad===c?'selected':''}>${c}</option>`).join('')}</select></div>
    <div class="af-g"><label for="fo">Ordenar</label><select id="fo" onchange="App.setF('orden',this.value)">${[['reciente','Más recientes'],['cierre','Cierran pronto'],...(u&&u.rol==='candidato'&&iaOn()?[['afinidad','Mayor coincidencia']]:[])].map(([k,l])=>`<option value="${k}" ${V.orden===k?'selected':''}>${l}</option>`).join('')}</select></div></div>
  </aside>
  <div class="fl-s"><div class="search" data-h="7">${ic('search')}<label class="sr" for="q">Buscar vacantes</label><input id="q" type="search" value="${esc(V.q)}" placeholder="Cargo, empresa o competencia" oninput="App.setQ(this.value)" autocomplete="off"></div><button type="button" class="btn btn-sec f-tog fl-tog" aria-expanded="${!!V.flOpen}" onclick="V.flOpen=!V.flOpen;App.render()">${ic('list')} Filtros${actF?` <span class="tag" style="padding:0 7px">${actF}</span>`:''}</button></div>
  <div class="fl-main">
   ${u&&u.rol==='candidato'?`<div class="tabs vx-v" role="tablist" aria-label="Vista">${[['all','Todas',''],['fav','Guardadas',pf().fav.length],['hid','Ocultas',pf().hid.length]].map(([k,l,n])=>`<button role="tab" type="button" aria-selected="${(V.ver||'all')===k}" onclick="V.ver='${k}';App.render()">${l}${n!==''?`<span class="c">${n}</span>`:''}</button>`).join('')}</div>`:''}
   <div class="resbar" role="status" data-h="1"><span id="rc"><b>${r.length}</b> ${r.length===1?'vacante':'vacantes'}</span>${act?`<button type="button" class="lnk" onclick="App.clearF()" data-h="3">Limpiar filtros (${act})</button>`:''}</div>
   <div class="split" id="split"><div class="vlist" id="res" role="list" aria-label="Lista de vacantes">${resHTML(r)}</div>
   <aside class="vpanel" id="vpanel" aria-live="polite" aria-label="Detalle de la vacante seleccionada">${V.sel?vacPanel(vacOf(V.sel)):''}</aside></div></div></div>`;
};
const resHTML=r=>r.length?r.map(v=>`<div class="vac-w" role="listitem">${vCard(v).replace('class="vac"',`class="vac" aria-current="${v.id===V.sel}"`)}${vActs(v)}</div>`).join(''):V.ver==='fav'?empty('book','Aún no guardas vacantes','Toca el marcador de una vacante para tenerla a mano aquí.','<button class="btn btn-pri" type="button" onclick="V.ver=\'all\';App.render()">Ver todas las vacantes</button>'):V.ver==='hid'?empty('eye','No tienes vacantes ocultas','Las vacantes que marques con “No me interesa” aparecerán aquí.','<button class="btn btn-pri" type="button" onclick="V.ver=\'all\';App.render()">Ver todas las vacantes</button>'):empty('search','No encontramos vacantes','Prueba con otra palabra o quita algún filtro. Por ejemplo, busca “pasantía” o “Excel”.','<button class="btn btn-pri" type="button" onclick="App.clearF()">Limpiar filtros</button>');

function vacCTA(v){
  const u=me();const cand=u&&u.rol==='candidato';const p=cand?myPost(v.id):null;
  if(!u)return `<button class="btn btn-pri" type="button" onclick="App.nav('login')">Inicia sesión para postular</button><button class="btn btn-sec" type="button" onclick="App.register('candidato')">Crear cuenta gratis</button>`;
  if(cand){
    if(p){const s=EST[p.estado];return `<span class="vp-st">Tu postulación: <span class="tag ${s[1]}">${s[0]}</span> <span class="muted small">desde el ${dmy(p.fecha)}</span></span><button class="btn btn-sec" type="button" onclick="App.nav('postulaciones')">Ver seguimiento</button>${['recibida','revision'].includes(p.estado)?`<button class="btn btn-dan" type="button" onclick="App.withdraw('${p.id}')">Retirar</button>`:''}`}
    const pr=prog(u.id);
    return pr.pct<60?`<div class="alert warn" style="flex-basis:100%" data-h="5">${ic('info')}<span>Completa tu perfil al menos al 60 % para postular (vas en ${pr.pct} %).</span></div><button class="btn btn-pri" type="button" onclick="App.nav('perfil')">Completar mi perfil</button>`
      :`<button class="btn btn-pri" type="button" onclick="App.apply('${v.id}')" data-h="5">Postular</button><button class="btn btn-sec" type="button" aria-pressed="${isFav(v.id)}" onclick="App.fav('${v.id}')">${ic(isFav(v.id)?'bookF':'book')} ${isFav(v.id)?'Guardada':'Guardar'}</button><span class="muted small">Se enviará tu hoja de vida estandarizada.</span>`;
  }
  if(u.rol==='admin'&&can('vac')&&v.estado==='revision')return `<button class="btn btn-ok" type="button" onclick="App.modVac('${v.id}',true)">Aprobar publicación</button><button class="btn btn-dan" type="button" onclick="App.modVac('${v.id}',false)">Rechazar</button>`;
  if(u.rol==='empresa'&&v.empresaId===u.empresaId){if(v.estado==='aprobacion')return isTit(u)?`<button class="btn btn-ok" type="button" onclick="App.vacApprove('${v.id}')">${ic('check')} Aprobar y enviar a la ULEAM</button><button class="btn btn-sec" type="button" onclick="App.vacReturn('${v.id}')">Devolver con observaciones</button>`:`<span class="vp-st small muted">${ic('clock')} Esperando la aprobación de ${esc(uname(titOf(u.empresaId)))}.</span>`;
    return can('ats')?`<button class="btn btn-pri" type="button" onclick="App.go('ats','${v.id}')">Ver postulantes</button>`:''}
  return '';
}
function vacPanel(v){
  if(!v)return '';
  const e=empOf(v.empresaId),u=me();const cand=u&&u.rol==='candidato';const a=cand&&iaOn()?aff(v,u.id):null;const dl=daysTo(v.cierre);
  const mineSet=cand?(D.perfiles[u.id]?.competencias||[]).map(c=>norm(c.n)):[];
  const est=v.estado!=='publicada'?`<span class="tag ${v.estado==='revision'?'t-warn':'t-red'}">${v.estado==='revision'?'En revisión':v.estado==='cerrada'?'Cerrada':'Rechazada'}</span>`:'';
  const cta=vacCTA(v);
  return `<article class="vp"><header class="vp-h">
    <div class="row" style="flex-wrap:nowrap;align-items:flex-start;gap:14px">${logo(e,52)}<div style="min-width:0"><h2 class="vp-t">${esc(v.titulo)}</h2>
     <p class="vp-co">${esc(e.razon)} <span class="tag t-ok">${ic('shield')}Empresa verificada</span> ${est}</p><p class="muted small" style="margin-top:2px">${esc(v.ciudad)}, Manabí · ${MODS[v.modalidad]}</p></div></div>
    ${cta?`<div class="vp-cta" data-h="1">${cta}</div>`:''}</header>
   <section class="vp-s"><h3>Detalles de la vacante</h3><div class="vp-det">
    <div class="meta">${ic('cash')}<span><b>${+v.salMax>0?money(v.salMin)+(v.salMax!==v.salMin?' – '+money(v.salMax):''):'Sin remuneración'}</b><br>${v.tipo==='pasantia'?'Ayuda económica mensual':'Mensual'}</span></div>
    <div class="meta">${ic('cal')}<span><b>Cierra el ${dmy(v.cierre)}</b><br>${dl>=0?`Quedan ${dl} ${dl===1?'día':'días'}`:'Cerrada'}</span></div>
    <div class="meta">${ic('brief')}<span><b>${TIPOS[v.tipo]}</b><br>${v.plazas} ${v.plazas==1?'plaza':'plazas'} · publicada ${ago(v.creada)}</span></div>
    <div class="meta">${ic('grad')}<span><b>Carreras</b><br>${v.carreras.map(esc).join(', ')}</span></div></div></section>
   <section class="vp-s"><h3>Competencias que buscan</h3><div class="chipset">${v.competencias.map(c=>{const h=mineSet.includes(norm(c));return `<span class="chip ${h?'hit':''}">${h?ic('check')+'<span class="sr">Tienes esta competencia: </span>':''}${esc(c)}</span>`}).join('')}</div>
    ${a?`<div style="margin-top:14px">${affWhy(a,v)}</div>`:''}</section>
   <section class="vp-s"><h3>Descripción del puesto</h3><p>${esc(v.desc)}</p><h3 style="margin-top:18px">Requisitos</h3><p>${esc(v.requisitos)}</p></section>
   <section class="vp-s"><h3>Sobre la empresa</h3><div class="row" style="flex-wrap:nowrap">${logo(e,40)}<div><b style="font-weight:600">${esc(e.comercial)}</b><p class="muted small">${esc(e.sector)} · ${esc(e.tamano)} · ${esc(e.ciudad)}</p></div></div>
    <div class="row" style="margin-top:8px">${e.web?`<a class="lnk" style="padding-left:0" href="${esc(e.web)}" target="_blank" rel="noopener">Sitio web ${ic('ext')}</a>`:''}${u&&u.rol==='admin'?`<button class="btn btn-sec btn-sm" type="button" onclick="App.go('aempdet','${e.id}')">${ic('build')} Ver ficha de la empresa</button>`:''}</div></section></article>`;
}
Vw.vdetalle=id=>{
  const v=vacOf(id);if(!v)return empty('alert','La vacante ya no existe','Puede haber sido cerrada por la empresa.','<button class="btn btn-pri" type="button" onclick="App.home()">Volver</button>');
  return `<button type="button" class="back" onclick="App.back()" data-h="3">${ic('chevL')} Volver</button><div class="vp-page">${vacPanel(v)}</div>`;
};


Vw.empresas=()=>{
  const q=norm(V.eq||'');const sec=V.esec||'all';
  const all=D.empresas.filter(e=>e.estado==='aprobada');
  const ciu=V.eciu||'all';const actE=(sec!=='all')+(ciu!=='all');const ciuds=[...new Set(all.map(e=>e.ciudad))].sort();
  const l=all.filter(e=>(sec==='all'||e.sector===sec)&&(ciu==='all'||e.ciudad===ciu)&&(!q||q.split(/\s+/).every(w=>norm([e.comercial,e.razon,e.sector,e.ciudad].join(' ')).includes(w))));
  const secs=[...new Set(all.map(e=>e.sector))];
  return `<div class="page-h"><div><h1>Empresas</h1><p class="muted">Empresas verificadas por la ULEAM que publican vacantes en la plataforma.</p></div></div>
  <div class="fl-lay"><aside class="fl-side ${V.flOpen?'open':''}" aria-label="Filtros de empresas" data-h="7">
   <div class="af-h"><b>Filtros</b>${sec!=='all'||ciu!=='all'?`<button type="button" class="lnk" onclick="V.esec='all';V.eciu='all';App.render()">Limpiar</button>`:''}</div>
   <div class="af-g"><span class="fl-l" id="fsl">Sector</span><div class="hscroll fl-opts" role="group" aria-labelledby="fsl">${[['all','Todos los sectores'],...secs.map(x=>[x,x])].map(([k,lb])=>`<button type="button" class="chip" aria-pressed="${sec===k}" onclick="V.esec='${esc(k)}';App.render()">${esc(lb)}<span class="fl-n">${k==='all'?all.length:all.filter(e=>e.sector===k).length}</span></button>`).join('')}</div></div>
   <div class="filters"><div class="af-g"><label for="eci">Ciudad</label><select id="eci" onchange="V.eciu=this.value;App.render()"><option value="all">Todas las ciudades</option>${ciuds.map(c=>`<option ${ciu===c?'selected':''}>${esc(c)}</option>`).join('')}</select></div></div>
  </aside>
  <div class="fl-s"><div class="search" data-h="7">${ic('search')}<label class="sr" for="eq">Buscar empresas</label><input id="eq" type="search" value="${esc(V.eq||'')}" placeholder="Nombre de la empresa, sector o ciudad" oninput="V.eq=this.value;App.drawEmp()" autocomplete="off"></div><button type="button" class="btn btn-sec f-tog fl-tog" aria-expanded="${!!V.flOpen}" onclick="V.flOpen=!V.flOpen;App.render()">${ic('list')} Filtros${actE?` <span class="tag" style="padding:0 7px">${actE}</span>`:''}</button></div>
  <div class="fl-main">
   <div class="resbar" role="status" data-h="1"><span id="ec"><b>${l.length}</b> ${l.length===1?'empresa':'empresas'}</span>${(q||sec!=='all'||ciu!=='all')?`<button class="lnk" type="button" onclick="V.eq='';V.esec='all';V.eciu='all';App.render()">Limpiar filtros</button>`:''}</div>
   <div id="eres">${empCards(l)}</div></div></div>
  ${me()?'':`<div class="co-cta"><div><b>¿Tu empresa aún no está aquí?</b><p class="muted small">Regístrala y la verificamos en máximo 48 horas laborables.</p></div><button class="btn btn-vino" type="button" onclick="App.register('empresa')">Registrar empresa ${ic('chevR')}</button></div>`}`;
};
function compGroups(l){const g=[['tec','Técnicas'],['tra','Transversales']].map(([k,t])=>[t,l.filter(c=>compT(c)===k)]).filter(x=>x[1].length);
  const ne=l.filter(c=>!(c.ev&&c.ev.d)).length;
  return g.map(([t,cs])=>`<div class="cmp-g"><h4 class="cmp-h">${t} <span class="muted small">(${cs.length})</span></h4><ul class="cmp-l2">${cs.map(c=>`<li><div><b>${esc(c.n)}</b>${c.ev&&c.ev.d?`<span class="cmp-e2">${esc(evTxt(c))}</span>`:''}</div><span class="cmp-lv">${NIV[c.l]}</span></li>`).join('')}</ul></div>`).join('')+(ne?`<p class="small muted" style="margin-top:10px">${ne} ${ne===1?'competencia no tiene':'competencias no tienen'} evidencia. Agregarla ayuda a que la empresa confíe en tu nivel.</p>`:'');}
function empCards(l){
  if(!l.length)return empty('build','No encontramos empresas','Prueba con otro nombre o sector.','<button class="btn btn-pri" type="button" onclick="V.eq=\'\';V.esec=\'all\';V.eciu=\'all\';App.render()">Limpiar filtros</button>');
  const narrow=window.innerWidth<900;if(!l.some(e=>e.id===V.esel))V.esel=narrow?null:l[0].id;
  const open=e=>D.vacantes.filter(v=>v.empresaId===e.id&&v.estado==='publicada'&&daysTo(v.cierre)>=0);
  const panel=e=>{const vs=open(e);return `${narrow?`<button type="button" class="back" onclick="V.esel=null;App.render()">${ic('chevL')} Empresas</button>`:''}
    <div class="pd-h">${logo(e,56)}<div style="flex:1;min-width:0"><h2>${esc(e.comercial)}</h2><p class="muted small">${esc(e.razon)}</p><p class="co-m" style="margin-top:8px"><span class="tag t-ok">${ic('shield')}Verificada por la ULEAM</span></p></div></div>
    <div class="pd-s"><dl class="co-dl"><dt>Sector</dt><dd>${esc(e.sector)}</dd><dt>Ciudad</dt><dd>${esc(e.ciudad)}</dd><dt>Tamaño</dt><dd>${esc(e.tamano)}</dd><dt>Sitio web</dt><dd>${e.web?`<a href="${esc(e.web)}" target="_blank" rel="noopener">${esc(e.web.replace('https://',''))}</a>`:'—'}</dd></dl></div>
    <div class="pd-s"><h3 class="lbl">Vacantes abiertas (${vs.length})</h3>${vs.length?vs.map(v=>`<button type="button" class="prow" onclick="App.openVac('${v.id}')"><span style="flex:1;min-width:0"><b>${esc(v.titulo)}</b><span class="muted small">${MODS[v.modalidad]} · ${esc(v.ciudad)} · cierra el ${dmy(v.cierre)}</span></span><span class="tag ${TCLS[v.tipo]}">${{empleo:'Empleo',pasantia:'Pasantía',practicas:'Prácticas'}[v.tipo]}</span></button>`).join(''):'<p class="muted small">Sin vacantes abiertas por ahora.</p>'}
     ${vs.length?`<button class="btn btn-sec btn-sm" style="margin-top:12px" type="button" onclick="App.openEmp('${e.id}')">Ver sus vacantes en la búsqueda ${ic('chevR')}</button>`:''}</div>`};
  const sel=l.find(e=>e.id===V.esel);
  if(narrow&&sel)return `<section class="pd">${panel(sel)}</section>`;
  return `<div class="pl"><div class="pl-l" role="list">${l.map(e=>{const n=open(e).length;return `<button type="button" class="pl-r" role="listitem" aria-current="${e.id===V.esel}" onclick="V.esel='${e.id}';App.drawEmp();${narrow?'window.scrollTo(0,0)':''}">${logo(e)}<span class="pl-b"><b>${esc(e.comercial)}</b><span class="muted small">${esc(e.sector)} · ${esc(e.ciudad)}</span></span><span class="pl-t"><span class="small"><b style="font-weight:600">${n}</b> ${n===1?'vacante':'vacantes'}</span></span></button>`}).join('')}</div>${narrow?'':`<section class="pd" aria-live="polite">${sel?panel(sel):''}</section>`}</div>`;
}
