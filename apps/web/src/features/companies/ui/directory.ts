// @ts-nocheck — módulo migrado del prototipo original; se tipará al convertirlo a componentes React.
/* Directorio público de empresas verificadas */
import { MODS, TCLS } from '../../../data/catalogs';
import { empty, logo } from '../../../shared/ui/feedback';
import { daysTo, dmy, esc, norm } from '../../../shared/ui/format';
import { ic } from '../../../shared/ui/icons';
import { V, me } from '../../../app/runtime';
import { Vw } from '../../../app/views';
import { D } from '../../../shared/infrastructure/local-workspace';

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
export function empCards(l){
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
