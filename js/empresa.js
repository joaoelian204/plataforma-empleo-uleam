/* ==================================================================
   Empleo ULEAM · Empresa: inicio, registro y verificación, vacantes, postulantes (ATS), ficha y entrevistas (F2, F4)
   Responsable: Integrante 6
   
   ================================================================== */

/* =================== EMPRESA =================== */
function empStatus(e){
  if(!e)return `<div class="card pad" data-h="1"><h2>Registra tu empresa</h2><p class="muted" style="margin:4px 0 12px">Para publicar vacantes necesitamos verificar los datos y documentos de tu empresa.</p><button class="btn btn-pri" type="button" onclick="App.empForm()">Registrar empresa</button></div>`;
  const lim=addBiz(pISO(e.solicitud),2);
  const tl=[['Solicitud enviada',dmy(e.solicitud),true],['Verificación de documentos',e.estado==='pendiente'?'En curso':dmy(e.revision||e.solicitud),e.estado!=='pendiente'],[e.estado==='rechazada'?'Rechazada':'Aprobada',e.estado==='pendiente'?'Antes del '+dmy(iso(lim)):dmy(e.revision||''),e.estado!=='pendiente']];
  if(e.estado==='pendiente')return `<div class="alert warn" data-h="1">${ic('clock')}<div><b>Tu empresa está en verificación</b><p class="small">Revisamos tus datos y documentos en máximo 48 horas laborables (antes del ${dmy(iso(lim))}). Mientras tanto no puedes publicar vacantes.</p></div></div>
    <ol class="track" style="margin-top:14px" aria-label="Estado de verificación">${tl.map((t,i)=>`<li class="${t[2]?'done':i===1?'cur':''}">${t[0]}<span class="muted" style="font-weight:600">${t[1]}</span></li>`).join('')}</ol>`;
  if(e.estado==='rechazada')return `<div class="alert err" data-h="9">${ic('alert')}<div><b>No pudimos aprobar tu empresa</b><p class="small">Motivo: ${esc(e.motivo||'')}</p><button class="btn btn-dans btn-sm" style="margin-top:8px" type="button" onclick="App.empForm()">Corregir y reenviar</button></div></div>`;
  return `<div class="alert ok" data-h="1">${ic('shield')}<div><b>Empresa verificada</b><p class="small">Aprobada el ${dmy(e.revision)}. Ya puedes publicar vacantes.</p></div></div>`;
}
Vw.einicio=()=>{const u=me(),e=myEmp();
  const vs=e?D.vacantes.filter(v=>v.empresaId===e.id):[];const ps=D.postulaciones.filter(p=>vs.some(v=>v.id===p.vacanteId)&&p.estado!=='retirada');
  const h=new Date().getHours();
  const hdr=`<div class="page-h" style="margin-bottom:18px"><div><p class="muted">${h<12?'Buenos días':h<19?'Buenas tardes':'Buenas noches'}, ${esc(u.nombres.split(' ')[0])}</p><h1>Inicio</h1></div>${e&&e.estado==='aprobada'&&can('vac')?`<button class="btn btn-pri" type="button" onclick="App.vacForm()" data-h="5">${ic('plus')} Nueva vacante</button>`:''}</div>`;
  if(e&&!isTit(u)&&e.estado!=='aprobada')return hdr+`<div class="alert warn">${ic('alert')}<span>La empresa no está habilitada en este momento. Comunícate con ${esc(uname(titOf(e.id)))}.</span></div>`;
  if(!e||e.estado!=='aprobada')return hdr+empStatus(e);
  const nuevos=ps.filter(p=>p.estado==='recibida').map(p=>[p,aff(vacOf(p.vacanteId),p.userId).s]).sort((a,b)=>b[1]-a[1]);
  const up=ps.filter(p=>p.ent&&p.estado==='entrevista'&&['pendiente','confirmada','reprog'].includes(p.ent.estado)&&daysTo(p.ent.fecha)>=0).sort((a,b)=>(a.ent.fecha+a.ent.hora).localeCompare(b.ent.fecha+b.ent.hora));
  const pubs=vs.filter(v=>v.estado==='publicada');const tit=isTit(u);
  const pa=vs.filter(v=>v.estado==='aprobacion'),pt=teamOf(e.id).filter(x=>['pendiente','porActivar','rechazado'].includes(x.estado));
  const teamAl=tit&&pa.length?`<div class="sec" style="margin-bottom:16px">${pa.length?`<div class="alert warn" data-h="1">${ic('brief')}<div><b>${pa.length} ${pa.length===1?'vacante espera':'vacantes esperan'} tu aprobación</b><p class="small">${pa.map(v=>esc(v.titulo)+' · '+esc(uname(userOf(v.creadaPor)))).join('<br>')}</p><button class="btn btn-sec btn-sm" style="margin-top:8px" type="button" onclick="App.nav('evacantes');V.tab='aprobacion';App.render()">Revisar</button></div></div>`:''}
</div>`:'';
  return `${hdr}${teamAl}
  <section class="ehero">${logo(e,72)}<div class="eh-who"><b>${esc(e.comercial)}</b><span class="muted small">${esc(e.razon)}</span><div class="eh-tags"><span class="jpill ver">${ic('shield')}Empresa verificada</span><span class="eh-t">${esc(e.sector)} · ${esc(e.ciudad)}</span>${tit?'':`<span class="eh-t">${esc(u.cargo||'Colaborador')}</span>`}</div><button class="lnk" type="button" style="padding:0;min-height:28px;align-self:flex-start" onclick="App.nav('empresa')">Ver perfil de empresa ${ic('chevR')}</button></div>
    <div class="eh-k">${[['brief',pubs.length,'Vacantes activas','#005588'],['users',ps.length,'Postulantes totales','#374696'],['plus',nuevos.length,'Nuevos candidatos','#D83B16'],['cal',up.filter(p=>p.ent.fecha===iso(t0())).length,'Entrevistas hoy','#643053']].map(([i2,n,l,c])=>`<div class="eh-kp" style="--kc:${c}">${ic(i2)}<b>${n}</b><span>${l}</span></div>`).join('')}</div></section>
  <div class="dash">
   <div class="dash-m dash-col">
    ${can('ats')?`<section class="card hcard"><div class="hcard-h"><h2>Postulantes por revisar</h2><button class="lnk" type="button" style="min-height:32px;margin-left:auto" onclick="App.nav('epost')">Ver todos ${ic('chevR')}</button></div>
     ${(()=>{const pt=V.ptab||'todos';const L=ps.filter(p=>pt==='todos'?['recibida','revision'].includes(p.estado):pt==='nuevos'?p.estado==='recibida':p.estado==='revision').map(p=>[p,aff(vacOf(p.vacanteId),p.userId).s]).sort((a,b)=>b[1]-a[1]);const cR=ps.filter(p=>p.estado==='recibida').length,cV=ps.filter(p=>p.estado==='revision').length;
      return `<div class="ptabs" role="tablist">${[['todos','Todos',cR+cV],['nuevos','Nuevos',cR],['rev','En revisión',cV]].map(([k,l,n])=>`<button type="button" role="tab" aria-selected="${pt===k}" onclick="V.ptab='${k}';App.render()">${l} (${n})</button>`).join('')}</div>
      ${L.length?`<div class="plist">${L.slice(0,5).map(([p,s2])=>{const c=userOf(p.userId),pf2=D.perfiles[c.id]||{},v=vacOf(p.vacanteId),vc=(v.competencias||[]).map(norm),sk=(pf2.competencias||[]).filter(x=>vc.includes(norm(x.n))).slice(0,3);return `<div class="pitem2">${avatar(c)}<div class="pi-b"><b>${esc(c.nombres+' '+c.apellidos)}</b><span class="muted small">${esc(pf2.carrera||'Sin carrera')} · ${c.tipo==='graduado'?'Graduado/a':'Estudiante'}</span><span class="small">${esc(v.titulo)}</span><span class="pi-sk">${sk.map(x=>`<span>${esc(x.n)}</span>`).join('')}<span class="muted small">${ago(p.fecha)}</span></span></div><div class="pi-r">${iaOn()?affBadge({s:s2},'Coincidencia del perfil con la vacante: competencias (70 %), carrera (20 %) y ubicación (10 %). Es una ayuda: la decisión es de tu equipo.'):''}<button class="btn btn-sec btn-sm" type="button" onclick="App.openCand('${p.id}')">Revisar candidato</button></div></div>`}).join('')}</div>`:`<div class="hcard-b"><p class="small muted">${ic('check','i ent-i')}No hay postulantes en esta lista.</p></div>`}`})()}</section>
    <section class="card hcard"><div class="hcard-h"><h2>Próximas <b>entrevistas</b></h2><span class="muted small">${up.length} ${up.length===1?'agendada':'agendadas'}</span></div>
      <div class="hcard-b" style="padding-bottom:0"><div class="week">${Array.from({length:7},(_,k)=>{const d=addD(t0(),k),di=iso(d),n=up.filter(p=>p.ent.fecha===di).length;return `<div class="wk ${k===0?'hoy':''} ${n?'has':''}" title="${n} ${n===1?'entrevista':'entrevistas'}">${['dom','lun','mar','mié','jue','vie','sáb'][d.getDay()]}<b>${d.getDate()}</b><span class="dots">${'<i></i>'.repeat(Math.min(n,3))}</span></div>`}).join('')}</div></div>
     ${up.length?`<div class="plist">${up.map(p=>{const c=userOf(p.userId),st=ENT_ST[p.ent.estado],d=pISO(p.ent.fecha);return `<button type="button" class="pitem" onclick="App.openCand('${p.id}')"><span class="ent-d"><b>${d.getDate()}</b>${MESES_L[d.getMonth()].slice(0,3)}</span><span class="pi-b"><b>${esc(c.nombres+' '+c.apellidos)}</b><span class="muted small">${esc(vacOf(p.vacanteId).titulo)}</span><span class="small">${fmtEC(p.ent.fecha)} · ${p.ent.hora} · ${p.ent.mod==='virtual'?'Virtual':'Presencial'}</span></span><span class="tag ${st[1]}">${st[0]}</span></button>`}).join('')}</div>`:`<div class="hcard-b"><p class="small muted">Cuando invites a un postulante, la entrevista aparecerá aquí.</p></div>`}</section>
`:`<section class="card hcard"><div class="hcard-h"><h2>Tu <b>acceso</b></h2></div><div class="hcard-b"><p class="small muted">Con tus permisos actuales puedes ${can('vac')?'crear vacantes; el representante las aprueba antes de enviarlas a la ULEAM':'consultar la información de la empresa'}. Si necesitas revisar postulantes, pídeselo a ${esc(uname(titOf(e.id)))}.</p></div></section>`}
   </div>
   <div class="dash-s">
    ${staffCard(e)}

    ${(()=>{const F=[['recibida','Recibidas'],['revision','En revisión'],['entrevista','Entrevista'],['oferta','Oferta'],['contratado','Contratados']].map(([k,l])=>[k,l,SC[k]]).map(([k,l,c])=>[l,c,ps.filter(p=>p.estado===k||FLOW.indexOf(p.estado)>FLOW.indexOf(k)).length]);const mx=Math.max(1,F[0][2]);
     return `<section class="card hcard"><div class="hcard-h"><h2>Proceso <b>de selección</b></h2><span class="muted small">Todas tus vacantes</span></div><div class="hcard-b funl">${F.map(([l,c,n])=>`<div class="funl-r"><span>${l}</span><span class="funl-b"><i style="width:${Math.round(n/mx*100)}%;background:${c}"></i></span><b>${n}</b></div>`).join('')}</div></section>`})()}
    <section class="card hcard"><div class="hcard-h"><h2>Tus vacantes</h2><button class="lnk" type="button" style="min-height:32px" onclick="App.nav('evacantes')">Ver todas ${ic('chevR')}</button></div><div class="hcard-b">
     ${vs.length?[...vs].sort((a,b)=>b.creada.localeCompare(a.creada)).slice(0,5).map(v=>{const n=ps.filter(p=>p.vacanteId===v.id),nw=n.filter(p=>p.estado==='recibida').length,stv={publicada:['st ok','Publicada'],aprobacion:['st warn','Por aprobar'],revision:['st warn','En revisión ULEAM'],rechazada:['st red',v.rechPor==='empresa'?'Devuelta':'Rechazada'],cerrada:['st','Cerrada']}[v.estado];return `<button type="button" class="prow" onclick="App.go('ats','${v.id}')"><span style="flex:1;min-width:0"><b>${esc(v.titulo)}</b><span class="small"><span class="${stv[0]}" style="font-size:12.5px">${stv[1]}</span> <span class="muted">· ${n.length} ${n.length===1?'postulante':'postulantes'}</span>${nw?` · <b class="nw">${nw} ${nw===1?'nuevo':'nuevos'}</b>`:''}</span></span><span class="btn btn-sec btn-sm" aria-hidden="true">Gestionar</span></button>`}).join(''):`<p class="small muted">Publica tu primera vacante; la revisamos antes de mostrarla.</p>`}
    </div></section>
    ${tit?(()=>{const T=teamOf(e.id).filter(x=>x.id!==u.id);return T.length?`<section class="card hcard"><div class="hcard-h"><h2>Equipo</h2><button class="lnk" type="button" style="min-height:32px" onclick="App.nav('eequipo')">Ver equipo ${ic('chevR')}</button></div><div class="hcard-b eq-l">${T.slice(0,4).map(x=>`<div class="eq-r">${avatar(x)}<span><b>${esc(uname(x))}</b><span class="small muted">${x.estado==='activo'?esc(x.cargo||'Colaborador'):MST[x.estado][1]}</span></span></div>`).join('')}</div></section>`:''})():''}
   </div>
  </div>`};
function eVac(v){const n=D.postulaciones.filter(p=>p.vacanteId===v.id&&p.estado!=='retirada');const nw=n.filter(p=>p.estado==='recibida').length;
  const st=VST[v.estado],cr=userOf(v.creadaPor),u=me();
  return `<article class="card pad"><div class="row" style="justify-content:space-between"><span class="tag ${st[0]}" data-h="1">${st[1]}</span><span class="muted small">Cierra el ${dmy(v.cierre)}</span></div><h3 style="margin-top:8px">${esc(v.titulo)}</h3><p class="muted small">${TIPOS[v.tipo]} · ${MODS[v.modalidad]} · ${esc(v.ciudad)}</p>${cr?`<p class="muted small">Creada por ${cr.id===D.session?'ti':esc(uname(cr))}${v.aprobadaPor&&v.aprobadaPor!==cr.id&&userOf(v.aprobadaPor)?' · aprobada por '+(v.aprobadaPor===D.session?'ti':esc(uname(userOf(v.aprobadaPor)))):''}</p>`:''}
  ${v.estado==='aprobacion'?`<div class="alert warn" style="margin-top:8px;padding:8px 10px" data-h="1">${ic('clock')}<span class="small">${isTit(u)?'Revisa la vacante y apruébala para enviarla a la ULEAM.':'Esperando la aprobación de '+esc(uname(titOf(v.empresaId)))+'.'}</span></div>`:''}
  ${v.estado==='rechazada'&&v.motivo?`<div class="alert err" style="margin-top:8px;padding:8px 10px" data-h="9">${ic('alert')}<span class="small">${v.rechPor==='empresa'?'Observaciones del representante':'Motivo de la ULEAM'}: ${esc(v.motivo)}</span></div>`:''}
  <div class="row" style="margin-top:10px">${can('ats')&&v.estado!=='aprobacion'?`<button class="btn btn-sec btn-sm" type="button" onclick="App.go('ats','${v.id}')">${ic('users')} ${n.length} ${n.length===1?"postulante":"postulantes"}${nw?` · <b style="color:var(--rojo-osc)">${nw} ${nw===1?'nuevo':'nuevos'}</b>`:''}</button>`:''}${v.estado==='rechazada'&&can('vac')?`<button class="btn btn-pri btn-sm" type="button" onclick="App.vacForm('${v.id}')">${ic('edit')} Corregir</button>`:''}${v.estado==='publicada'&&can('vac')?`<button class="btn btn-sec btn-sm" type="button" onclick="App.closeVac('${v.id}')">Cerrar vacante</button>`:''}${v.estado==='aprobacion'&&isTit(u)?`<button class="btn btn-ok btn-sm" type="button" onclick="App.vacApprove('${v.id}')">${ic('check')} Aprobar</button><button class="btn btn-sec btn-sm" type="button" onclick="App.vacReturn('${v.id}')">Devolver</button><button class="btn btn-sec btn-sm" type="button" onclick="App.go('vdetalle','${v.id}')">${ic('eye')} Ver</button>`:''}</div></article>`}
const VST={publicada:['t-ok','Publicada'],aprobacion:['t-warn','Por aprobar'],revision:['t-warn','En revisión ULEAM'],rechazada:['t-red','Rechazada'],cerrada:['t-grey','Cerrada']};
Vw.evacantes=()=>{const e=myEmp();const ok=e&&e.estado==='aprobada';const all=e?D.vacantes.filter(v=>v.empresaId===e.id):[];const t=V.tab||'all';V.vf=V.vf||VF0();const l=FL.vf.list();
  const side=flSel('vf-p','post','vf','Postulantes',[['all','Cualquiera'],['new','Con nuevos sin revisar'],['some','Con postulantes'],['none','Sin postulantes']])
   +flSel('vf-c','cie','vf','Fecha de cierre',[['all','Cualquier fecha'],['7','Cierran en 7 días o menos'],['30','Cierran en 30 días o menos'],['past','Fecha de cierre vencida']])
   +flSel('vf-t','tipo','vf','Tipo',[['all','Todos los tipos'],...Object.entries(TIPOS)])
   +flSel('vf-m','mod','vf','Modalidad',[['all','Cualquier modalidad'],...Object.entries(MODS)])
   +flSel('vf-o','ord','vf','Ordenar',[['rec','Más recientes'],['cierre','Cierran pronto'],['post','Más postulantes'],['az','Título (A-Z)']]);
  return `<div class="page-h"><div><h1>Vacantes</h1><p class="muted">${isTit(me())?'Gestiona las publicaciones de tu empresa y aprueba las que crea tu equipo.':'Crea vacantes y síguelas. Tu representante las aprueba antes de enviarlas a la ULEAM.'}</p></div><button class="btn btn-pri" type="button" ${ok?'':'aria-disabled="true"'} onclick="App.vacForm()" data-h="5">${ic('plus')} Nueva vacante</button></div>
   ${ok?'':`<div class="alert warn sec" style="margin-top:14px" data-h="1,5">${ic('info')}<span>Podrás publicar vacantes cuando tu empresa esté <b>Aprobada</b>. Estado actual: <b>${e?{pendiente:'Pendiente',rechazada:'Rechazada'}[e.estado]:'Sin registrar'}</b>.</span></div>`}
   ${all.length?`<div class="tabs" role="tablist">${[['all','Todas'],['aprobacion','Por aprobar'],['publicada','Publicadas'],['revision','En revisión'],['rechazada','Rechazadas'],['cerrada','Cerradas']].filter(([k])=>k!=='aprobacion'||all.some(v=>v.estado==='aprobacion')||V.tab==='aprobacion').map(([k,lb])=>`<button role="tab" type="button" aria-selected="${t===k}" onclick="V.tab='${k}';App.render()">${lb}<span class="c">${all.filter(v=>k==='all'||v.estado===k).length}</span></button>`).join('')}</div>
   ${flWrap('vf','Filtros de mis vacantes',side,flSearch('vf','Cargo o competencia','Buscar en mis vacantes'),flCount('vf',l.length),FL.vf.body(l))}`
   :`<div class="sec" style="margin-top:16px">${empty('brief','No tienes vacantes',ok?'Crea una vacante con el botón “Nueva vacante”.':'Cuando tu empresa sea aprobada podrás crear vacantes aquí.')}</div>`}`};
Vw.empresa=()=>{const e=myEmp(),u=me(),tit=isTit(u);if(!e)return `<h1>Mi empresa</h1><div class="sec">${empStatus(null)}</div>`;
  return `<div class="row" style="justify-content:space-between"><h1>Mi empresa</h1>${tit&&e.estado!=='pendiente'?`<button class="btn btn-sec" type="button" onclick="App.empForm()">${ic('edit')} Editar datos</button>`:''}</div><div class="sec" style="margin-top:14px">${tit?empStatus(e):`<div class="alert" data-h="1">${ic('user')}<div><b>Eres colaborador/a de ${esc(e.comercial)}</b><p class="small">Cargo: ${esc(u.cargo||'—')} · Representante: ${esc(uname(titOf(e.id)))}. Solo el representante puede editar estos datos, la agenda y el equipo.</p><ul class="permls" style="margin-top:6px">${Object.entries(EPERM).map(([k,[t]])=>`<li class="${can(k)?'ok':''}">${ic(can(k)?'check':'x')}${t}</li>`).join('')}</ul></div></div>`}</div>
  ${(()=>{const T=[['datos','Datos y documentos'],['agenda','Agenda de entrevistas'],...(tit?[['hist','Historial de actividad']]:[])];const t=T.some(x=>x[0]===V.etab)?V.etab:'datos';
   return `<div class="tabs sec" role="tablist" aria-label="Secciones de Mi empresa" style="margin-top:18px">${T.map(([k,l])=>`<button role="tab" type="button" aria-selected="${t===k}" onclick="V.etab='${k}';App.render()">${l}</button>`).join('')}</div>`
   +(t==='agenda'?agendaCard(e):t==='hist'?logCard(e):`<div class="grid g2 sec"><div class="card pad"><div class="row" style="flex-wrap:nowrap">${logo(e,56)}<div style="flex:1"><h2>${esc(e.razon)}</h2><p class="muted small">${esc(e.comercial)}</p></div>${tit?`<button class="btn btn-sec btn-sm" type="button" onclick="App.photo('emp')">${ic('up')} ${e.foto?'Cambiar logo':'Subir logo'}</button>`:''}</div>
   <dl style="margin:14px 0 0;display:grid;grid-template-columns:auto 1fr;gap:6px 14px;font-size:14px"><dt class="muted">RUC</dt><dd style="margin:0">${esc(e.ruc)}</dd><dt class="muted">Sector</dt><dd style="margin:0">${esc(e.sector)}</dd><dt class="muted">Tamaño</dt><dd style="margin:0">${esc(e.tamano)}</dd><dt class="muted">Dirección</dt><dd style="margin:0">${esc(e.direccion)}, ${esc(e.ciudad)}</dd><dt class="muted">Teléfono</dt><dd style="margin:0">${esc(e.telefono)}</dd><dt class="muted">Web</dt><dd style="margin:0">${e.web?esc(e.web):'—'}</dd></dl></div>
   <div class="card pad"><h2>Documentos</h2>${Object.entries({ruc:'Certificado de RUC',nombramiento:'Nombramiento del representante legal',logo:'Logotipo'}).map(([k,l])=>e.docs[k]?`<div class="meta" style="padding:8px 0;border-bottom:1px solid var(--line)">${ic('file')}<span><b style="color:var(--ink)">${l}</b><br>${esc(e.docs[k].name)} · ${kb(e.docs[k].size)}</span></div>`:'').join('')}</div></div>`)})()}`};

/* =================== ATS =================== */
const AF0=()=>({q:'',vac:'all',car:'all',tipo:'all',min:'0',comp:'all',disp:'all',ord:'aff'});
function atsFilter(ps){
  const f=V.af||(V.af=AF0());const q=norm(f.q);
  let r=ps.map(p=>{const v=vacOf(p.vacanteId),c=userOf(p.userId),pf=D.perfiles[c.id]||{};return {p,v,c,pf,a:aff(v,c.id)}}).filter(x=>{
    if(f.vac!=='all'&&x.v.id!==f.vac)return false;if(f.car!=='all'&&x.pf.carrera!==f.car)return false;if(f.tipo!=='all'&&x.c.tipo!==f.tipo)return false;
    if(+f.min&&x.a.s<+f.min)return false;if(f.comp!=='all'&&!(x.pf.competencias||[]).some(k=>norm(k.n)===norm(f.comp)))return false;
    if(f.disp!=='all'&&x.pf.disponibilidad!==f.disp)return false;
    if(q){const h=norm([x.c.nombres,x.c.apellidos,x.pf.carrera,(x.pf.competencias||[]).map(k=>k.n).join(' '),x.pf.resumen,x.v.titulo].join(' '));if(!q.split(/\s+/).every(w=>h.includes(w)))return false}
    return true});
  r.sort(f.ord==='fecha'?(a,b)=>b.p.fecha.localeCompare(a.p.fecha):f.ord==='nombre'?(a,b)=>(a.c.nombres+a.c.apellidos).localeCompare(b.c.nombres+b.c.apellidos):(a,b)=>b.a.s-a.a.s);
  return r;
}
function atsRow(x,showVac){const {p,c,pf,a,v}=x;const ok=['recibida','revision','entrevista','oferta','contratado','descartada'];
  return `<tr class="clk" onclick="App.openCand('${p.id}')"><td><span class="who">${avatar(c)}<span><b class="at-n">${esc(c.nombres)} ${esc(c.apellidos)}</b><span class="muted small" style="display:block">${esc(pf.carrera||'')} · ${c.tipo==='graduado'?'Graduado/a':'Estudiante'} · postuló ${ago(p.fecha)}</span></span></span></td>
   ${showVac?`<td data-l="Vacante"><b class="at-v">${esc(v.titulo)}</b></td>`:''}
   <td data-l="Etapa"><span class="stp" style="--sc:${SC[p.estado]||'#8A97A6'}">${p.estado==='contratado'?ic('check'):''}${EST[p.estado][0]}</span></td>
   <td data-l="Coincidencia"><span class="at-c" data-tip="${a.hit.length} de ${v.competencias.length} competencias${a.miss.length?' · le falta: '+esc(a.miss.join(', ')):''}"><b>${a.s} %</b><span class="at-bar"><i style="width:${a.s}%"></i></span></span></td>
   <td onclick="event.stopPropagation()"><button class="btn btn-sec btn-sm" type="button" onclick="App.openCand('${p.id}')">Ver perfil</button></td></tr>`}

function atsBody(ps,single){
  const f=V.af||(V.af=AF0());const t=V.tab||'all';
  const vs=single?[vacOf(single)]:[...new Set(ps.map(p=>p.vacanteId))].map(vacOf);
  const base=atsFilter(ps);const list=t==='all'?base:base.filter(x=>x.p.estado===t);
  const tabs=[['all','Todas'],['recibida','Recibidas'],['revision','En revisión'],['entrevista','Entrevista'],['oferta','Oferta'],['contratado','Contratados'],['descartada','No seleccionados'],['declinada','Declinaron']];
  const pfs=ps.map(p=>D.perfiles[p.userId]||{});
  const cars=[...new Set(pfs.map(x=>x.carrera).filter(Boolean))].sort();
  const comps=[...new Set(vs.flatMap(v=>v.competencias))].sort((a,b)=>a.localeCompare(b));
  const disps=[...new Set(pfs.map(x=>x.disponibilidad).filter(Boolean))];
  const act=['q','vac','car','tipo','comp','disp'].filter(k=>f[k]&&f[k]!=='all').length+(+f.min?1:0);
  const sel=(id,k,lab,opts)=>`<div class="af-g"><label for="${id}">${lab}</label><select id="${id}" onchange="App.setAF('${k}',this.value)">${opts.map(([v,l])=>`<option value="${esc(v)}" ${String(f[k])===String(v)?'selected':''}>${esc(l)}</option>`).join('')}</select></div>`;
  const actF=act-(f.q?1:0);
  return `<div class="ats-lay"><aside class="ats-f ${V.afOpen?'open':''}" data-h="7" aria-label="Filtros de postulantes"><div class="af-h"><b>Filtros</b>${act?`<button type="button" class="lnk" onclick="App.clearAF()">Limpiar (${act})</button>`:''}</div><div class="row af-top" style="flex-wrap:nowrap;gap:8px"><div class="search" style="flex:1">${ic('search')}<label class="sr" for="aq">Buscar postulantes</label><input id="aq" type="search" value="${esc(f.q)}" placeholder="Nombre o competencia" title="Busca por nombre, carrera o competencia" oninput="App.afQ(this.value)" autocomplete="off"></div>
    <button type="button" class="btn btn-sec f-tog" aria-expanded="${!!V.afOpen}" aria-controls="afl" onclick="V.afOpen=!V.afOpen;App.render()">${ic('list')} Filtros${actF?` <span class="tag" style="padding:0 7px">${actF}</span>`:''}</button></div>
    <div class="filters" id="afl">${single?'':sel('fv','vac','Vacante',[['all','Todas las vacantes'],...vs.map(v=>[v.id,v.titulo])])}
    ${sel('fca','car','Carrera',[['all','Todas las carreras'],...cars.map(c=>[c,c])])}
    ${sel('fti','tipo','Perfil',[['all','Estudiantes y graduados'],['estudiante','Solo estudiantes'],['graduado','Solo graduados']])}
    ${sel('fmi','min','Coincidencia mínima',[['0','Cualquier coincidencia'],['50','Coincidencia de 50 % o más'],['75','Coincidencia de 75 % o más']])}
    ${sel('fco','comp','Competencia',[['all','Cualquier competencia'],...comps.map(c=>[c,'Tiene: '+c])])}
    ${sel('fdi','disp','Disponibilidad',[['all','Cualquier disponibilidad'],...disps.map(d=>[d,d])])}
    ${sel('for','ord','Ordenar',[['aff','Mayor coincidencia'],['fecha','Más recientes'],['nombre','Nombre (A-Z)']])}</div></aside>
  <div class="ats-m"><div class="tabs" role="tablist" aria-label="Filtrar por estado" data-h="1,7">${tabs.map(([k,l])=>`<button role="tab" type="button" aria-selected="${t===k}" onclick="V.tab='${k}';App.render()">${l}<span class="c">${k==='all'?base.length:base.filter(x=>x.p.estado===k).length}</span></button>`).join('')}</div>
  <div class="resbar" role="status" style="margin-top:-6px"><span id="arc"><b>${list.length}</b> de ${ps.length} ${ps.length===1?'postulante':'postulantes'}</span>${act?`<button type="button" class="lnk" onclick="App.clearAF()" data-h="3">Limpiar filtros (${act})</button>`:''}</div>
  <div id="atsres">${atsList(list,!single)}</div></div></div>`;
}
const atsList=(list,showVac)=>list.length?`<div class="card tblw ats-t"><table class="tbl"><thead><tr><th>Postulante</th>${showVac?'<th>Vacante</th>':''}<th>Etapa</th><th>Coincidencia</th><th><span class="sr">Acciones</span></th></tr></thead><tbody>${list.map(x=>atsRow(x,showVac)).join('')}</tbody></table></div>`:empty('users','Ningún postulante coincide','Prueba quitando algún filtro o cambia de pestaña.','<button class="btn btn-pri" type="button" onclick="App.clearAF()">Limpiar filtros</button>');
Vw.ats=id=>{const v=vacOf(id);
  const ps=D.postulaciones.filter(p=>p.vacanteId===id&&p.estado!=='retirada');
  return `<button type="button" class="back" onclick="App.back()">${ic('chevL')} Volver</button>
  <div class="row" style="justify-content:space-between"><div><h1>${esc(v.titulo)}</h1><p class="muted">${ps.length} ${ps.length===1?'postulante':'postulantes'} · cierra el ${dmy(v.cierre)}</p></div><button class="btn btn-sec btn-sm" type="button" onclick="App.go('vdetalle','${v.id}')">${ic('eye')} Ver vacante</button></div>
  <p class="muted small sec" style="margin-top:12px" data-h="10">${ic('spark')} La coincidencia ayuda a ordenar (competencias 70 %, carrera 20 %, ubicación 10 %). <b>No decide</b>: revisa cada perfil. No usa edad, sexo, etnia ni fotografía.</p>
  ${atsBody(ps,id)}`};
Vw.epost=()=>{const e=myEmp();if(!e||e.estado!=='aprobada')return `<h1>Postulantes</h1><div class="sec">${empStatus(e)}</div>`;
  const ps=D.postulaciones.filter(p=>vacOf(p.vacanteId)?.empresaId===e.id&&p.estado!=='retirada');
  return `<div class="page-h"><div><h1>Postulantes</h1><p class="muted">Todas las personas que postularon a las vacantes de ${esc(e.comercial)}.</p></div><button class="btn btn-sec" type="button" onclick="App.go('banco')">${ic('team')} Banco de talento <span class="tag" style="padding:0 7px">${poolOf(e.id).length}</span></button></div>
  <p class="muted small" style="margin-top:10px" data-h="10">${ic('spark')} La coincidencia ayuda a ordenar, <b>no decide</b>. No usa edad, sexo, etnia ni fotografía.</p>
  ${ps.length?atsBody(ps,null):empty('users','Aún no recibes postulaciones','Cuando alguien postule a tus vacantes, aparecerá aquí.','<button class="btn btn-pri" type="button" onclick="App.nav(\'evacantes\')">Ver mis vacantes</button>')}`};

Vw.cand=pid=>{const p=D.postulaciones.find(x=>x.id===pid);if(!p)return empty('alert','Postulación no encontrada','Puede haber sido retirada.');
  const c=userOf(p.userId),pf=D.perfiles[c.id]||{},v=vacOf(p.vacanteId),a=aff(v,c.id);const s2=EST[p.estado];
  const lvl=a.s>=75?['Buen match con la vacante','Cumple con la mayoría de los requisitos de la vacante.','#258639']:a.s>=50?['Match moderado','Cumple parte de los requisitos; revisa su experiencia y proyectos.','#0059A8']:['Match bajo','Le faltan varias competencias solicitadas; puede tener otras fortalezas.','#B11719'];
  const ps=D.postulaciones.filter(x=>x.vacanteId===v.id&&x.estado!=='retirada');const avg=Math.round(ps.reduce((t,x)=>t+aff(v,x.userId).s,0)/ps.length);const diff=a.s-avg;
  const req=v.competencias.map(norm);
  const nxt={recibida:['revision','Pasar a revisión'],revision:['entrevista','Invitar a entrevista'],entrevista:['oferta','Hacer oferta'],oferta:['contratado','Registrar contratación']}[p.estado];const job=jobOfP(p.id);
  const exp=pf.experiencia||[];
  return `<button type="button" class="back" onclick="App.back()">${ic('chevL')} Postulantes</button>
  <div class="card pad cand-h"><div><span class="eyebrow-c" style="font-size:11.5px">Postuló a</span><h1 style="font-size:22px;margin-top:4px">${esc(v.titulo)}</h1><p class="muted small">${TIPOS[v.tipo]} · ${esc(v.ciudad)} · Publicada ${ago(v.creada)}</p></div>
    <div class="row"><span class="tag t-grey">${ic('clock')}Postuló ${ago(p.fecha)}</span><span class="tag ${s2[1]}" data-h="1">${s2[0]}</span><button class="btn btn-pri btn-sm" type="button" onclick="App.viewHV('${c.id}')">${ic('file')} Ver hoja de vida</button></div></div>
  <div class="cand">
   <aside class="card cand-p"><div style="text-align:center">${avatarBig(c,104)}<h2 style="margin-top:12px;font-size:20px">${esc(c.nombres+' '+c.apellidos)}</h2>${jobNow(c.id)?`<div style="margin-top:8px">${jobNow(c.id)}</div>`:''}<p style="color:var(--az-600);font-weight:600;margin-top:2px">${esc(pf.carrera||'')}</p><p class="meta" style="justify-content:center;margin-top:6px">${ic('pin')}${esc(pf.ciudad||'Sin ciudad')}</p><span class="tag" style="margin-top:8px">${c.tipo==='graduado'?'Graduado/a ULEAM':'Estudiante ULEAM · '+esc(pf.nivel||'')}</span></div>
    <div class="cand-sec"><h3 class="lbl">Contacto</h3><p class="meta">${ic('mail')}<a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p><p class="meta">${ic('phone')}<span>${esc(c.celular)}</span></p>${pf.linkedin?`<p class="meta">${ic('ext')}<a href="${esc(pf.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></p>`:''}${pf.portafolio?`<p class="meta">${ic('ext')}<a href="${esc(pf.portafolio)}" target="_blank" rel="noopener">${esc(pf.portafolio.replace('https://',''))}</a></p>`:''}</div>
    ${pf.resumen?`<div class="cand-sec"><h3 class="lbl">Resumen</h3><p class="small" style="color:var(--ink2);line-height:1.6">${esc(pf.resumen)}</p></div>`:''}
    <div class="cand-sec"><h3 class="lbl">Preferencias</h3><p class="small muted">Disponibilidad: <b style="color:var(--ink)">${esc(pf.disponibilidad||'—')}</b></p><p class="small muted">Aspiración: <b style="color:var(--ink)">${pf.pretension?money(pf.pretension):'No indicada'}</b></p></div></aside>
   <div class="cand-c">
    <section class="card pad match" data-h="10"><div class="match-r">${ring(a.s,128,lvl[2],12)}<div class="match-v"><b>${a.s}<small>%</small></b><span>coincidencia</span></div></div>
     <div><h2 style="color:${lvl[2]}">${lvl[0]}</h2><p class="small muted" style="margin:4px 0 10px">${lvl[1]}</p>
      ${ps.length>1?`<span class="tag ${diff>=0?'t-ok':'t-grey'}">${diff>=0?'↑':'↓'} ${Math.abs(diff)} puntos vs. el promedio de ${ps.length} postulantes</span>`:''}
      <div class="bars" style="margin-top:14px">${[['Competencias',a.hit.length/v.competencias.length*100,`${a.hit.length}/${v.competencias.length}`],['Carrera',a.carr?100:0,a.carr?'Sí':'No'],['Ubicación',a.ub?100:0,a.ub?'Sí':'No']].map(r=>`<div class="brow" style="grid-template-columns:7.8em minmax(0,1fr) 2.6em"><span>${r[0]}</span><span class="b"><i style="width:${r[1]}%"></i></span><b>${r[2]}</b></div>`).join('')}</div>
      <p class="small muted" style="margin-top:10px">${ic('info')} Es una ayuda para ordenar, <b>no decide</b>. No usa edad, sexo, etnia, estado civil ni fotografía.</p></div></section>
    <section class="card pad"><h3 class="lbl">Competencias</h3>${(()=>{const ks=pf.competencias||[];if(!ks.length)return '<p class="small muted">No registra competencias.</p>';const m=ks.filter(k=>req.includes(norm(k.n))),o=ks.filter(k=>!req.includes(norm(k.n)));const falt=v.competencias.filter(c=>!ks.some(k=>norm(k.n)===norm(c)));
      return `${m.length?`<p class="sk-h">Coinciden con la vacante</p><div class="sk-c">${m.map(k=>skChip(k,true)).join('')}</div>`:''}${o.length?`<p class="sk-h">Otras competencias</p><div class="sk-c">${o.map(k=>skChip(k,false)).join('')}</div>`:''}${falt.length?`<p class="sk-h">Pide la vacante y no registra</p><div class="sk-c">${falt.map(n=>`<span class="skc no">${esc(n)}</span>`).join('')}</div>`:''}`})()}
     ${a.miss.length?`<p class="small" style="margin-top:12px;color:var(--ink2)"><span class="muted">Solicitadas que no registra:</span> ${a.miss.map(esc).join(', ')}</p>`:''}
     <p class="small muted" style="margin-top:6px"><span class="sk-legend"></span> Marcadas en verde: las pide esta vacante.</p></section>
    ${p.carta?`<section class="card pad"><h3 class="lbl">Mensaje del candidato</h3><p style="font-size:15px;color:var(--ink2)">“${esc(p.carta)}”</p></section>`:''}
   </div>
   <div class="cand-r">
    <div class="cand-act" data-h="3,5">${p.estado==='contratado'?`<p class="small muted" style="grid-column:1/-1">${ic('check','i ent-i')}Contratado/a. Gestiona su período en <b>Registro laboral</b>.</p>`:['descartada','declinada'].includes(p.estado)?`<p class="small muted" style="grid-column:1/-1">Proceso finalizado: <b>${s2[0]}</b>.</p><button class="btn btn-sec" style="grid-column:1/-1" type="button" onclick="App.setState('${p.id}','revision',null)">Reabrir en revisión</button>`
      :`<button class="btn btn-sec" type="button" onclick="App.setState('${p.id}','descartada',null)">${ic('x')} No seleccionar</button><button class="btn btn-pri" type="button" onclick="App.setState('${p.id}','${nxt[0]}',null)">${nxt[1]} ${ic('chevR')}</button>`}</div>
    ${(()=>{const T=[['res','Resumen'],['ent','Entrevista'],...(job?[['job','Registro laboral']]:[]),['notas','Notas'+((p.obs||[]).length?' ('+p.obs.length+')':'')]];let t=V.ct&&V.ct[0]===p.id?V.ct[1]:(job?'job':p.ent?'ent':'res');if(!T.some(x=>x[0]===t))t='res';
     const P={res:()=>`<section class="card pad"><h3 class="lbl">Acerca del candidato</h3>
     <div class="about-i"><span class="ai">${ic('grad')}</span><div><b>${esc(pf.carrera||'—')}</b><p class="small muted">Universidad Laica Eloy Alfaro de Manabí · ${pf.fin?'graduado en '+pISO(pf.fin).getFullYear():esc(pf.nivel||'en curso')}</p></div></div>
     <div class="about-i"><span class="ai">${ic('brief')}</span><div><b>${exp.length?exp.length+(exp.length===1?' experiencia o proyecto':' experiencias o proyectos'):'Sin experiencia registrada'}</b>${exp.slice(0,2).map(x=>`<p class="small muted">${esc(x.cargo)} · ${esc(x.empresa)}</p>`).join('')}</div></div>
     <div class="about-i"><span class="ai">${ic('star')}</span><div><b>Certificados</b><p class="small muted">${(pf.certificados||[]).map(x=>esc(x.nombre)).join(', ')||'No registra'}</p></div></div>
     <div class="about-i"><span class="ai">${ic('lang')}</span><div><b>Idiomas</b><p class="small muted">${(pf.idiomas||[]).map(i=>esc(i.idioma)+' '+esc(i.nivel)).join(' · ')||'No registra'}</p></div></div></section><section class="card pad"><h3 class="lbl">Historial del proceso</h3><ol class="timeline">${p.hist.map(h=>`<li class="${h.e==='descartada'||h.e==='declinada'?'red':h.e==='oferta'?'ok':''}"><b style="font-weight:600">${EST[h.e][0]}</b><br><span class="muted small">${dmy(h.f)}</span></li>`).join('')}</ol></section>`,ent:()=>p.ent?`<section class="card pad" style="padding:0">${entBox(p,'emp')}</section>`:`<section class="card pad">${empty('cal','Sin entrevista todavía','Cuando invites a esta persona, aquí verás la cita, el entrevistador y el resultado.')}</section>`,job:()=>`<section class="card pad"><h3 class="lbl">Registro laboral</h3>${jobCard(job,'emp')}</section>`,notas:()=>`<section class="card pad" data-h="1"><h3 class="lbl">Observaciones internas</h3><p class="small muted" style="margin-bottom:8px">Solo las ve tu equipo, nunca el candidato.</p>${(p.obs||[]).map(o=>`<div style="padding:6px 0;border-bottom:1px solid var(--line)"><p class="small">${esc(o.t)}</p><p class="small muted">${esc(uname(userOf(o.by)))} · ${dmy(o.f)}</p></div>`).join('')}
     <div class="field" style="margin:10px 0 0"><label class="sr" for="obs">Nueva observación</label><textarea id="obs" rows="2" maxlength="300" placeholder="Ej.: Validó su portafolio; pedir referencias."></textarea></div><button class="btn btn-sec btn-sm" style="margin-top:8px" type="button" onclick="App.note2('${p.id}')">${ic('plus')} Agregar observación</button></section>`};
     return `<div class="tabs ctabs" role="tablist" aria-label="Secciones de la postulación">${T.map(([k,l])=>`<button role="tab" type="button" aria-selected="${t===k}" onclick="V.ct=['${p.id}','${k}'];App.render()">${l}</button>`).join('')}</div>`+P[t]()})()}
   </div></div>`};

function entBox(p,role){const n=p.ent;if(!n)return '';const st=ENT_ST[n.estado];const past=daysTo(n.fecha)<0;const cc=n.cc||0,ce=n.ce||0,cOk=cc<MAXCAMB,eOk=ce<MAXCAMB;
  let acts='';
  if(role==='cand'){
    if(n.estado==='pendiente')acts=`<button class="btn btn-pri btn-sm" type="button" onclick="App.entAccept('${p.id}')">Aceptar</button>${cOk?`<button class="btn btn-sec btn-sm" type="button" onclick="App.entPropose('${p.id}')">Proponer otro horario</button>`:''}<button class="lnk dan" type="button" onclick="App.entDecline('${p.id}')">Rechazar</button>`;
    else if(n.estado==='confirmada'&&!past)acts=`<button class="btn btn-sec btn-sm" type="button" onclick="App.entIcs('${p.id}')">${ic('down')} Añadir a mi calendario</button>${cOk?`<button class="lnk" type="button" onclick="App.entPropose('${p.id}')">Necesito cambiar el horario</button>`:''}<button class="lnk" style="color:var(--c-vino)" type="button" onclick="App.entDecline('${p.id}')">Ya no podré asistir</button>`;
    else if(n.estado==='reprog')acts=`<p class="small muted">${ic('clock')} Esperando que la empresa responda a tu propuesta.</p>`;
  }else if(can('ent')){
    if(n.estado==='reprog')acts=`<button class="btn btn-pri btn-sm" type="button" onclick="App.entTake('${p.id}')">Aceptar nuevo horario</button>${eOk?`<button class="btn btn-sec btn-sm" type="button" onclick="App.invite('${p.id}')">Proponer otro</button>`:''}<button class="lnk" style="color:var(--c-vino)" type="button" onclick="App.entCancel('${p.id}')">Cancelar entrevista</button>`;
    else if(n.estado==='pendiente'||n.estado==='confirmada')acts=`${eOk?`<button class="btn btn-sec btn-sm" type="button" onclick="App.invite('${p.id}')">${ic('cal')} Reprogramar</button>`:''}<button class="lnk" style="color:var(--c-vino)" type="button" onclick="App.entCancel('${p.id}')">Cancelar entrevista</button>`;
  }
  return `<section class="ent ent-${n.estado}" data-h="1,3"><div class="row" style="justify-content:space-between;gap:8px"><b class="ent-t">${role==='cand'&&n.estado==='pendiente'?'Te invitaron a una entrevista':'Entrevista'}</b><span class="ent-st ${st[1]}">${st[0]}</span></div>
    <div class="ent-when"><span class="ent-d"><b>${pISO(n.fecha).getDate()}</b>${MESES_L[pISO(n.fecha).getMonth()].slice(0,3)}</span><div><b style="font-weight:600">${fmtEC(n.fecha)}</b><p class="small muted">${n.hora} · ${n.dur} minutos · ${n.mod==='virtual'?'Virtual':'Presencial'}</p>
      ${n.por&&userOf(n.por)?`<p class="small"><span class="muted">${role==='cand'?'Te entrevista':'Entrevistador'}:</span> ${esc(uname(userOf(n.por)))}${userOf(n.por).cargo?` <span class="muted">· ${esc(userOf(n.por).cargo)}</span>`:''}</p>`:''}
      <p class="small" style="margin-top:2px">${n.mod==='virtual'?`${ic('video','i ent-i')}<a href="${esc(n.link)}" target="_blank" rel="noopener">${esc(n.link.replace('https://',''))}</a>`:`${ic('pin','i ent-i')}${esc(n.lugar)}`}</p></div></div>
    ${n.msg?`<div class="ent-note"><span>Indicaciones de la empresa</span><p>${esc(n.msg)}</p></div>`:''}
    ${n.estado==='reprog'&&n.prop?`<div class="alert" style="margin-top:10px;padding:10px 12px">${ic('info')}<span class="small"><b>${role==='cand'?'Propusiste':'El candidato propone'}:</b> ${fmtE(n.prop.fecha)} a las ${n.prop.hora}. ${n.prop.motivo?'Motivo: '+esc(n.prop.motivo):''}</span></div>`:''}
    ${n.estado==='rechazada'?`<p class="small" style="margin-top:8px;color:var(--c-vino)">Motivo: ${esc(n.motivo||'')}${n.coment?' · '+esc(n.coment):''}</p>`:''}
    ${n.estado==='cancelada'&&n.motivo?`<p class="small muted" style="margin-top:8px">Motivo: ${esc(n.motivo)}</p>`:''}
    ${['pendiente','confirmada','reprog'].includes(n.estado)&&(cc||ce)?`<p class="small muted" style="margin-top:8px">Cambios de horario usados: ${role==='cand'?`tú ${cc} de ${MAXCAMB} · empresa ${ce} de ${MAXCAMB}`:`empresa ${ce} de ${MAXCAMB} · candidato ${cc} de ${MAXCAMB}`}.${(role==='cand'?!cOk:!eOk)?' Ya no puedes pedir más cambios.':''}</p>`:''}
    ${role!=='cand'&&n.eval?`<p class="small" style="margin-top:8px"><span class="tag ${EVR[n.eval.res][0]}">${EVR[n.eval.res][1]}</span> · ${n.eval.pts}/5 · <span class="muted">${esc(uname(userOf(n.eval.por)))}</span><br>“${esc(n.eval.com)}”</p>`:''}
    ${role!=='cand'&&can('ent')&&['confirmada','pendiente'].includes(n.estado)&&daysTo(n.fecha)<=0?`<div class="row ent-a"><button class="btn btn-pri btn-sm" type="button" onclick="App.entEval('${p.id}')">${n.eval?'Editar evaluación':'Registrar resultado'}</button></div>`:''}
    ${acts?`<div class="row ent-a">${acts}</div>`:''}
    ${(n.log||[]).length?`<details class="ent-log"><summary>Ver historial (${n.log.length})</summary><ul>${n.log.map(l=>`<li>${esc(l.t)} <span class="muted">· ${dmy(l.f)}</span></li>`).join('')}</ul></details>`:''}</section>`;
}

Vw.eform=()=>{const st=V.step||1;const steps=['Datos de la empresa','Documentos'];
  let b='';
  if(st===1)b=`${fld({id:'ruc',label:'RUC',v:'ruc',req:true,lab:'el RUC',mode:'numeric',fmt:'num',max:13,hint:'13 dígitos, tal como aparece en tu certificado del SRI'})}
   <div class="r2">${fld({id:'razon',label:'Razón social',req:true,lab:'la razón social',max:120})}${fld({id:'comercial',label:'Nombre comercial',req:true,lab:'el nombre comercial',max:60})}</div>
   <div class="r2">${fld({id:'sector',label:'Sector',req:true,lab:'el sector',opts:SECTORES})}${fld({id:'tamano',label:'Tamaño',req:true,lab:'el tamaño',opts:['Micro (1–9)','Pequeña (10–49)','Mediana (50–199)','Grande (200 o más)']})}</div>
   <div class="r2">${fld({id:'ciudad',label:'Ciudad',req:true,lab:'la ciudad',opts:CIUDADES})}${fld({id:'telefono',label:'Celular de contacto',v:'cel',req:true,lab:'el celular',mode:'numeric',fmt:'num',max:10,hint:'10 dígitos, empieza con 09'})}</div>
   ${fld({id:'direccion',label:'Dirección',req:true,lab:'la dirección',max:150,ds:'data-min="8"'})}
   ${fld({id:'web',label:'Sitio web',v:'url',lab:'el sitio web',type:'url',max:200,ph:'https://',hint:'Debe empezar con https://'})}`;
  else b=`<div class="alert" style="margin-bottom:16px">${ic('info')}<span>Usamos estos documentos solo para verificar la empresa. PDF de máximo 5 MB; logotipo JPG o PNG de máximo 2 MB.</span></div>
   ${fld({id:'druc',label:'Certificado de RUC',v:'pdf',req:true,lab:'el certificado de RUC en PDF',hint:'PDF, máximo 5 MB'})}
   ${fld({id:'dnom',label:'Nombramiento del representante legal',v:'pdf',req:true,lab:'el nombramiento en PDF',hint:'PDF, máximo 5 MB'})}
   ${fld({id:'dlogo',label:'Logotipo',v:'img',lab:'el logotipo',hint:'JPG o PNG, máximo 2 MB'})}
   ${chk('cver','Declaro que la información y los documentos son verídicos y pertenecen a la empresa.','Confirma que la información es verídica para enviar la solicitud.')}`;
  return `<div class="form" style="margin:0 auto"><button type="button" class="back" onclick="${st>1?'App.eStep(1)':'App.nav(\'einicio\')'}">${ic('chevL')} ${st>1?'Atrás':'Cancelar'}</button>
   <div class="card pad" style="padding:22px"><h1>${myEmp()?'Actualizar datos de la empresa':'Registrar empresa'}</h1><p class="muted small">Verificación en máximo 48 horas laborables (fase 4 del SOP).</p>
   <ol class="stepper" data-h="1">${steps.map((s,i)=>`<li class="${i+1<st?'done':i+1===st?'cur':''}" ${i+1===st?'aria-current="step"':''}><span>Paso ${i+1}</span><span style="font-weight:600">${s}</span></li>`).join('')}</ol>
   <form onsubmit="event.preventDefault();App.eNext()" novalidate data-h="5,9">${b}<div class="factions"><span></span><button type="submit" class="btn btn-pri">${st===1?'Continuar '+ic('chevR'):'Enviar a verificación'}</button></div></form></div></div>`};
const VSTEPS=['El puesto','Perfil buscado','Revisar y enviar'];
Vw.vform=()=>{{const e=myEmp();if(!e||e.estado!=='aprobada')return `<h1>Nueva vacante</h1><div class="sec">${e?empStatus(e):''}<div class="alert warn">${ic('alert')}<span>Tu empresa debe estar Aprobada por la ULEAM para publicar vacantes.</span></div></div>`}const ed=Fm.data.__edit,st=V.vstep||1,d=Fm.data;
  const prog=`<div class="vf-prog" data-h="1"><div class="vf-prog-t"><span>Paso ${st} de 3 · <b>${VSTEPS[st-1]}</b></span><span>${Math.round((st-1)/3*100)} % completado</span></div>
   <ol class="stepper" style="margin:10px 0 22px">${VSTEPS.map((s,i)=>`<li class="${i+1<st?'done':i+1===st?'cur':''}" ${i+1===st?'aria-current="step"':''}><span>${i+1<st?ic('check')+' ':''}Paso ${i+1}</span><span style="font-weight:600">${s}</span></li>`).join('')}</ol></div>`;
  let body='';
  if(st===1)body=`<h2 class="vf-h">Datos del puesto</h2><p class="muted small vf-sub">Lo esencial que verá el candidato en la tarjeta de la vacante.</p>
   ${fld({id:'titulo',label:'Título del puesto',req:true,lab:'el título',max:80,ds:'data-min="5"',ph:'Ej.: Asistente contable'})}
   <div class="r2">${fld({id:'tipo',label:'Tipo',req:true,lab:'el tipo',opts:Object.entries(TIPOS)})}${fld({id:'modalidad',label:'Modalidad',req:true,lab:'la modalidad',opts:Object.entries(MODS)})}</div>
   <div class="r2">${fld({id:'ciudad',label:'Ciudad',req:true,lab:'la ciudad',opts:CIUDADES})}${fld({id:'plazas',label:'Número de plazas',v:'int',req:true,lab:'el número de plazas',mode:'numeric',fmt:'num',max:2,ds:'data-min="1" data-max="50"'})}</div>
   <div class="r2">${fld({id:'salMin',label:'Remuneración mínima (USD)',v:'monto',req:true,lab:'la remuneración mínima',mode:'decimal',fmt:'monto',max:10,ph:'Ej.: 650.00',hint:`Empleo: desde el SBU (USD ${SBU}.00). Pasantías y prácticas: usa 0.00 si no es remunerada`,ds:'data-zero="1" data-sbu="1"'})}${fld({id:'salMax',label:'Remuneración máxima (USD)',v:'monto',req:true,lab:'la remuneración máxima',mode:'decimal',fmt:'monto',max:10,ph:'Ej.: 800.00',hint:'Igual o mayor que la mínima',ds:'data-zero="1" data-ref="salMin"'})}</div>
   ${fld({id:'cierre',label:'Fecha de cierre',v:'fecha',req:true,lab:'la fecha de cierre',fmt:'date',mode:'numeric',max:10,ph:'dd/mm/aaaa',hint:'Posterior a hoy y como máximo en 90 días',ds:'data-future="1" data-max="90"'})}`;
  else if(st===2)body=`<h2 class="vf-h">¿A quién buscas?</h2><p class="muted small vf-sub">Las carreras y competencias se usan para calcular la coincidencia con cada candidato.</p>
   <div class="field" id="w-carreras"><span class="flabel" id="lcar">Carreras a las que va dirigida</span><span class="hint">Selecciona las carreras relacionadas con el perfil de tu vacante.</span>
   <div id="carsel" class="carsel" aria-live="polite"></div>
   <div class="search sm" style="margin:10px 0 14px">${ic('search')}<label class="sr" for="carq">Buscar una carrera</label><input id="carq" placeholder="Buscar una carrera… (ej.: Software, Enfermería)" value="${esc(Fm.data.__cq||'')}" oninput="Fm.data.__cq=this.value;drawVF()" autocomplete="off"></div>
   <div class="fac-h"><b>Facultades</b><span class="muted small">${Object.keys(CARRERAS).length} carreras en total</span></div>
   <div role="group" aria-labelledby="lcar" id="carbox"></div><p class="fac-f small muted" id="carcount"></p><span class="err-msg" id="e-carreras" role="alert"></span></div>
   <div class="field" id="w-vcomp"><label for="vcn">Competencias requeridas</label><span class="hint">Agrega entre 2 y 8. Toca una sugerencia o escribe la tuya.</span><div class="addrow"><input id="vcn" list="sugv" maxlength="40" placeholder="Ej.: Excel" onkeydown="if(event.key==='Enter'){event.preventDefault();App.vcAdd()}" style="border:1.5px solid #B9C7D8;padding:11px 12px;min-height:48px;font-size:16px"><button type="button" class="btn btn-sec" onclick="App.vcAdd()">Añadir</button></div><datalist id="sugv"></datalist><div class="chipset" id="vcbox" style="margin-top:6px"></div><div id="vcsug" class="vcsug"></div><span class="err-msg" id="e-vcomp" role="alert"></span></div>
   ${fld({id:'desc',label:'Descripción del puesto',req:true,lab:'la descripción',rows:4,max:600,ds:'data-min="50"',hint:'Qué hará la persona y con quién trabajará (mínimo 50 caracteres)'})}
   ${fld({id:'requisitos',label:'Requisitos',req:true,lab:'los requisitos',rows:3,max:400,ds:'data-min="20"'})}
   <div class="alert" style="margin-bottom:14px" data-h="5">${ic('info')}<span>No incluyas requisitos discriminatorios (edad, sexo, estado civil, apariencia) ni cobros a los candidatos.</span></div>`;
  else{const sal=+d.salMin===0&&+d.salMax===0?'Sin remuneración':`${money(d.salMin)} – ${money(d.salMax)}`;
   const row=(k,v)=>`<div class="vf-r"><dt>${k}</dt><dd>${v}</dd></div>`;
   const sec=(t,n,rows)=>`<section class="vf-sum"><div class="vf-sum-h"><h3>${t}</h3><button type="button" class="lnk" onclick="App.vStep(${n})">${ic('edit')} Editar</button></div><dl>${rows}</dl></section>`;
   body=`<h2 class="vf-h">Revisa antes de enviar</h2><p class="muted small vf-sub">Así verá el equipo administrador tu vacante. Puedes volver a cualquier paso.</p>
   ${sec('El puesto',1,row('Título',esc(d.titulo))+row('Tipo y modalidad',`${TIPOS[d.tipo]} · ${MODS[d.modalidad]}`)+row('Ciudad',esc(d.ciudad))+row('Plazas',esc(d.plazas))+row('Remuneración',sal)+row('Cierre',esc(d.cierre)))}
   ${sec('Perfil buscado',2,row('Carreras',d.carreras.map(esc).join(', '))+row('Competencias',`<span class="chipset">${d.comps.map(c=>`<span class="tag">${esc(c)}</span>`).join('')}</span>`)+row('Descripción',esc(d.desc))+row('Requisitos',esc(d.requisitos)))}
   <div class="alert" style="margin:4px 0 14px" data-h="1">${ic('info')}<span>Después de enviarla quedará <b>En revisión</b>. Te avisaremos cuando se publique.</span></div>`}
  const nextBtn=st<3?`<button class="btn btn-pri" type="submit">Continuar ${ic('chevR')}</button>`:`<button class="btn btn-pri" type="submit">${ed?'Reenviar a revisión':'Enviar a revisión'}</button>`;
  const backBtn=st>1?`<button class="btn btn-sec" type="button" onclick="App.vStep(${st-1})">${ic('chevL')} Atrás</button>`:'<span></span>';
  return `<div class="form" style="margin:0 auto"><button type="button" class="back" onclick="App.nav('evacantes')">${ic('chevL')} Cancelar</button><div class="card pad" style="padding:22px"><h1>${ed?'Corregir vacante':'Nueva vacante'}</h1><p class="muted small">La revisaremos antes de publicarla.</p>
  ${prog}<form onsubmit="event.preventDefault();App.vNext()" novalidate data-h="5,9">${body}
   <div class="factions">${backBtn}${nextBtn}</div></form></div></div>`};
function drawVF(){const cb=document.getElementById('carbox');if(!cb)return;const sel=Fm.data.carreras,q=norm(Fm.data.__cq||'');
  const op=Fm.data.__open||(Fm.data.__open={});const all=Object.keys(CARRERAS);
  document.getElementById('carsel').innerHTML=sel.length?`<p class="carsel-t">Carreras seleccionadas (${sel.length})</p><div class="chipset">${sel.map(c=>`<span class="chip x">${esc(c)}<button type="button" aria-label="Quitar ${esc(c)}" onclick="App.vcCar('${c}')">${ic('x')}</button></span>`).join('')}</div>`:'';
  const hl=c=>{if(!q)return esc(c);const i=norm(c).indexOf(q);return i<0?esc(c):esc(c.slice(0,i))+'<mark>'+esc(c.slice(i,i+q.length))+'</mark>'+esc(c.slice(i+q.length))};
  cb.innerHTML=Object.entries(FACULTADES).map(([f,cs])=>{const vis=cs.filter(c=>!q||norm(c).includes(q));if(!vis.length)return '';const n=cs.filter(c=>sel.includes(c)).length;const open=q?true:!!op[f];
    return `<details class="fac${n?' has':''}" ${open?'open':''} ontoggle="if(!Fm.data.__cq)Fm.data.__open['${f}']=this.open"><summary><span class="fac-t">${esc(f)}</span><span class="fac-b">${n?`${n} de ${cs.length}`:`${cs.length} carreras`}</span></summary>
     <div class="fac-in"><p class="small muted">Selecciona las carreras correspondientes:</p><div class="fac-g">${vis.map(c=>{const id='car-'+all.indexOf(c);return `<label class="fac-o${sel.includes(c)?' on':''}" for="${id}"><input type="checkbox" id="${id}" ${sel.includes(c)?'checked':''} onchange="App.vcCar('${c}');const e=document.getElementById('${id}');if(e)e.focus()"><span>${hl(c)}</span></label>`}).join('')}</div></div></details>`}).join('')||'<p class="hint" style="padding:12px 0">No hay carreras con ese nombre. Prueba con otra palabra.</p>';
  document.getElementById('carcount').textContent=sel.length?`${sel.length} carrera${sel.length>1?'s':''} seleccionada${sel.length>1?'s':''}`:'Ninguna carrera seleccionada';
  document.getElementById('vcbox').innerHTML=Fm.data.comps.map((c,i)=>`<span class="chip x">${esc(c)}<button type="button" aria-label="Quitar ${esc(c)}" onclick="Fm.data.comps.splice(${i},1);drawVF()">${ic('x')}</button></span>`).join('')||'<span class="hint">Sin competencias aún.</span>';
  const sug=sugFor(sel),have=Fm.data.comps.map(norm),tec=sug.filter(s=>!COMP_TRANSV.includes(s)&&!have.includes(norm(s))),tr=COMP_TRANSV.filter(s=>!have.includes(norm(s)));
  const dl=document.getElementById('sugv');if(dl)dl.innerHTML=sug.map(s=>`<option value="${esc(s)}">`).join('');
  const btn=s=>`<button type="button" class="chip sug" data-c="${esc(s)}" onclick="App.vcAddName(this.dataset.c)">${ic('plus')}${esc(s)}</button>`;
  document.getElementById('vcsug').innerHTML=(sel.length?(tec.length?`<p class="flabel">Sugeridas para ${sel.length===1?esc(sel[0]):'las carreras elegidas'}</p><div class="chipset">${tec.slice(0,12).map(btn).join('')}</div>`:''):'<p class="hint">Elige una carrera para ver competencias sugeridas.</p>')
   +(tr.length?`<p class="flabel">Transversales</p><div class="chipset">${tr.map(btn).join('')}</div>`:'')}

/* ---------- Selector de horarios según la agenda de la empresa ----------
   Se usa al invitar/reprogramar (empresa) y al proponer otro horario (candidato).
   Guarda la elección en Fm.data[k+'fecha'] (dd/mm/aaaa) y Fm.data[k+'hora']. */
const DIAS_C=['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'],MES_C=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
function slotPick(k,empId,dur,exclPid,who,cur){const days=agendaDays(empId,10),d=Fm.data,selF=d[k+'fecha']?iso(fromDmy(d[k+'fecha'])):null;
  let day=d['__'+k+'day']||selF||days.find(f=>slotsDay(empId,f,dur,exclPid).some(s=>s.libre))||days[0];d['__'+k+'day']=day;
  const sl=slotsDay(empId,day,dur,exclPid),A=agendaOf(empOf(empId));
  const tabs=days.map(f=>{const x=pISO(f),n=slotsDay(empId,f,dur,exclPid).filter(s=>s.libre).length;
    return `<button type="button" class="sp-d${f===day?' on':''}" ${n?'':'disabled'} aria-pressed="${f===day}" onclick="Fm.data['__${k}day']='${f}';SP.draw('${k}')"><span>${DIAS_C[x.getDay()]}</span><b>${x.getDate()}</b><span>${MES_C[x.getMonth()]}</span><i>${n?n+' libres':'Lleno'}</i></button>`}).join('');
  const times=sl.length?sl.map(s=>{const on=selF===day&&d[k+'hora']===s.hora;const t=s.choca.length?s.choca.map(c=>`${c.quien} · ${mh(c.ini)}–${mh(c.fin)}`).join('; '):'';
    if(cur&&cur.fecha===day&&cur.hora===s.hora)return `<button type="button" class="sp-t cur" disabled title="Es tu horario actual">${s.hora}<small>actual</small></button>`;
    return s.libre?`<button type="button" class="sp-t${on?' on':''}" aria-pressed="${on}" ${t&&who==='empresa'?`title="También a esa hora: ${esc(t)}"`:''} onclick="SP.set('${k}','${day}','${s.hora}')">${s.hora}</button>`
     :`<button type="button" class="sp-t busy" disabled title="${who==='empresa'?'Ocupado: '+esc(t):'No disponible'}"><s>${s.hora}</s></button>`}).join(''):'<p class="hint">La empresa no entrevista este día.</p>';
  const bl=A.bloques.map(b=>b.join('–')).join(' y ');
  return `<div class="sp-days" role="group" aria-label="Día de la entrevista">${tabs}</div>
   <p class="sp-cap">${fmtEC(day)} · entrevistas de ${dur} min</p><div class="sp-times" role="group" aria-label="Hora de inicio">${times}</div>
   <div class="sp-leg small muted"><span class="sp-li"><span class="sp-k"></span>Disponible</span><span class="sp-li"><span class="sp-k busy"></span>${who==='empresa'?'Ocupado por otra entrevista':'No disponible'}</span>${cur?'<span class="sp-li"><span class="sp-k cur"></span>Tu horario actual</span>':''}</div>
   <p class="small muted" style="margin-top:4px">Agenda de la empresa: ${A.dias.map(x=>DIAS_C[x]).join(', ')} · ${bl}${who==='empresa'?` · ${A.paralelo} ${A.paralelo>1?'entrevistadores':'entrevistador'} a la vez · ${A.margen} min entre entrevistas`:''}</p>`}
const SP={ctx:{},
  mount(k,empId,dur,exclPid,who,cur){this.ctx[k]={empId,dur,exclPid,who,cur};this.draw(k)},
  draw(k){const c=this.ctx[k],el=document.getElementById('sp-'+k);if(!c||!el)return;el.innerHTML=slotPick(k,c.empId,c.dur,c.exclPid,c.who,c.cur)},
  set(k,f,h){Fm.data[k+'fecha']=dmy(f);Fm.data[k+'hora']=h;Fm.data['__'+k+'day']=f;Fm.show(k+'slot','');this.draw(k)},
  dur(k,v){const c=this.ctx[k];if(!c)return;c.dur=+v;const d=Fm.data;if(d[k+'fecha']&&!slotFree(c.empId,iso(fromDmy(d[k+'fecha'])),d[k+'hora'],c.dur,c.exclPid)){d[k+'fecha']='';d[k+'hora']=''}this.draw(k)},
  check(k){const c=this.ctx[k],d=Fm.data;if(!d[k+'fecha']||!d[k+'hora']){Fm.show(k+'slot','Elige un día y una hora disponibles.');return false}
    if(c.cur&&iso(fromDmy(d[k+'fecha']))===c.cur.fecha&&d[k+'hora']===c.cur.hora){Fm.show(k+'slot','Elige un horario distinto al actual.');return false}
    if(!slotFree(c.empId,iso(fromDmy(d[k+'fecha'])),d[k+'hora'],c.dur,c.exclPid)){Fm.show(k+'slot','Ese horario ya no está disponible. Elige otro.');this.draw(k);return false}return true}};
function spField(k,label){return `<div class="field" id="w-${k}slot"><span class="flabel">${label}</span><div id="sp-${k}" class="sp"></div><span class="err-msg" id="e-${k}slot" role="alert"></span></div>`}

/* Agenda de entrevistas (Mi empresa) */
function agendaCard(e){const A=agendaOf(e);return `<div class="card pad sec" data-h="7"><div class="row" style="justify-content:space-between"><div><h2>Agenda de entrevistas</h2><p class="muted small">Los candidatos solo podrán elegir estos horarios y nunca se cruzarán dos entrevistas.</p></div>${isTit(me())?`<button class="btn btn-sec" type="button" onclick="App.agendaEdit()">${ic('edit')} Configurar</button>`:''}</div>
  <dl class="ag-dl"><dt>Días</dt><dd>${[1,2,3,4,5,6].map(x=>`<span class="tag ${A.dias.includes(x)?'':'off'}">${DIAS_C[x]}</span>`).join(' ')}</dd><dt>Horario</dt><dd>${A.bloques.map(b=>b.join(' – ')).join(' y ')}</dd><dt>Entrevistadores a la vez</dt><dd>${A.paralelo}</dd><dt>Margen entre entrevistas</dt><dd>${A.margen} min</dd></dl></div>`}

/* =================== EQUIPO (representante y colaboradores) =================== */
/* Equipo: lista de personas con su responsabilidad, lo que pueden hacer y su última actividad. */
function lastAct(x){const l=(D.log||[]).find(a=>a.by===x.id);if(l)return [l.txt,l.f];const h=(x.hist||[]).slice(-1)[0];return h?[h.t,h.f]:null}
const agoT=f=>{const d=new Date(f);if(isNaN(d))return dmy(f);const m=Math.round((Date.now()-d)/6e4);return m<60?`hace ${Math.max(1,m)} min`:m<1440?`hace ${Math.round(m/60)} h`:ago(iso(d))};
function memRow(x,kind){const P=kind==='emp'?EPERM:APERM,boss=kind==='emp'?isTit(x):isPrin(x),pm=x.perms||x.aperms||{},st=boss?'activo':(x.estado||'activo'),la=lastAct(x);
  const lim=x.estado==='pendiente'&&x.solicitud?addBiz(pISO(x.solicitud),2):null;
  const b=(l,f,c)=>`<button type="button" class="${c||'lnk'}" onclick="${f}">${l}</button>`;
  const acts=x.id===D.session?b('Editar mis datos','App.meEdit()','btn btn-sec btn-sm')+b(x.foto?'Cambiar mi foto':'Agregar mi foto',`App.photo('me')`)+(kind==='emp'&&boss?b('Transferir representación','App.transfer()'):''):boss?'':{pendiente:b('Corregir',`App.memForm('${kind}','${x.id}')`)+b('Retirar',`App.memDel('${x.id}')`,'lnk dan'),porActivar:b('Reenviar invitación',`App.sendAct(userOf('${x.id}'),true)`)+b('Eliminar',`App.memDel('${x.id}')`,'lnk dan'),activo:b('Permisos',`App.memForm('${kind}','${x.id}')`)+b('Suspender',`App.memToggle('${x.id}')`,'lnk dan'),suspendido:b('Reactivar',`App.memToggle('${x.id}')`)+b('Permisos',`App.memForm('${kind}','${x.id}')`),rechazado:b('Corregir y reenviar',`App.memForm('${kind}','${x.id}')`)+b('Eliminar',`App.memDel('${x.id}')`,'lnk dan')}[st];
  const can_=boss?(kind==='emp'?'Todo: datos de la empresa, equipo, agenda y aprobación de vacantes':'Todo, incluida la gestión del equipo administrador'):Object.entries(P).filter(([k])=>pm[k]).map(([,[t]])=>t.toLowerCase()).join(' · ')||'Sin permisos';
  const stx={activo:['ok','Activo'],pendiente:['warn','En verificación ULEAM'+(lim?' · responde antes del '+dmy(iso(lim)):'')],porActivar:['info','Invitación enviada · falta crear contraseña'],suspendido:['off','Acceso suspendido'],rechazado:['red','No verificado'+(x.motivo?': '+x.motivo:'')]}[st];
  return `<li class="mem ${st}">${avatar(x,48)}<div class="mem-b"><div class="mem-n"><b>${esc(uname(x))}</b>${x.id===D.session?'<span class="mem-you">Tú</span>':''}<span class="mem-r">${boss?(kind==='emp'?'Representante':'Administrador principal'):esc(x.cargo||'')}</span></div>
    <p class="mem-c"><span class="muted">Puede:</span> ${esc(can_)}${boss?'':''}</p>
    <p class="mem-m"><span class="dot ${stx[0]}"></span>${esc(stx[1])}${la&&st==='activo'?` <span class="muted">· ${esc(la[0])} · ${agoT(la[1])}</span>`:''}</p></div>
    <div class="mem-a">${acts||''}</div></li>`}
const memTbl=(l,kind)=>`<ul class="mems">${l.map(x=>memRow(x,kind)).join('')}</ul>`;
const mflow=(st)=>`<ol class="mguide">${st.map(([t,d],i)=>`<li><span class="mg-n">${i+1}</span><span><b>${t}</b> <span class="muted">${d}</span></span></li>`).join('')}</ol>`;
/* Columna lateral del equipo: cobertura de responsabilidades y actividad reciente */
function teamSide(L,kind,empId){const P=kind==='emp'?EPERM:APERM,act_=L.filter(x=>mActive(x)||isTit(x)||isPrin(x));
  const cov=Object.entries(P).map(([k,[t]])=>[t,act_.filter(x=>(kind==='emp'?isTit(x):isPrin(x))||((x.perms||x.aperms||{})[k]))]);
  const logs=empId?(D.log||[]).filter(a=>a.empId===empId).slice(0,6):[];
  return `<aside class="tside"><h3 class="lbl">Quién puede hacer qué</h3>${cov.map(([t,us])=>`<div class="cov"><span>${esc(t)}</span><span class="cov-a">${us.map(u=>`<span title="${esc(uname(u))}">${avatar(u,26)}</span>`).join('')}</span></div>`).join('')}
   ${empId?`<h3 class="lbl" style="margin-top:22px">Actividad reciente</h3>${logs.length?`<ol class="tfeed">${logs.map(l=>`<li><b>${esc((userOf(l.by)||{nombres:'—'}).nombres.split(' ')[0])}</b> ${esc(l.txt.charAt(0).toLowerCase()+l.txt.slice(1))}<span class="muted small">${agoT(l.f)}</span></li>`).join('')}</ol>`:'<p class="small muted">Cuando tu equipo trabaje en la plataforma, aquí verás lo último que hizo cada persona.</p>'}`:''}</aside>`}
Vw.eequipo=()=>{const e=myEmp();if(!e||e.estado!=='aprobada')return `<div class="page-h"><div><h1>Equipo</h1></div></div><div class="sec">${empty('team','Primero verificamos tu empresa','Cuando tu empresa esté Aprobada podrás agregar a las personas de tu equipo.')}</div>`;
  const L=teamOf(e.id).sort((a,b)=>(isTit(b)?1:0)-(isTit(a)?1:0)),pend=L.filter(x=>['pendiente','porActivar','rechazado'].includes(x.estado)).length;
  return `<div class="page-h"><div><h1>Equipo de ${esc(e.comercial)}</h1><p class="muted">${L.length} ${L.length===1?'persona':'personas'}${pend?` · <b style="color:var(--ink)">${pend} por completar su ingreso</b>`:''} · cada una entra con su propia cuenta</p></div><button class="btn btn-pri" type="button" onclick="App.memForm('emp')">${ic('plus')} Agregar colaborador</button></div>
  ${mflow([['Tú creas la cuenta','con cargo y permisos'],['La ULEAM la verifica','máx. 48 h laborables'],['La persona la activa','con su correo y su contraseña']])}
  ${e.transf&&e.transf.estado==='pendiente'?`<div class="alert warn" style="margin-bottom:14px">${ic('clock')}<span><b>Cambio de representante en verificación.</b> ${esc(uname(userOf(e.transf.a)))} asumirá cuando la ULEAM apruebe el nuevo nombramiento.</span></div>`:e.transf&&e.transf.estado==='rechazada'&&e.transf.de===D.session?`<div class="alert err" style="margin-bottom:14px">${ic('alert')}<span><b>La ULEAM no aprobó el cambio de representante:</b> ${esc(e.transf.motivo||'')}</span></div>`:''}
  <div class="tlay">${memTbl(L,'emp')}${teamSide(L,'emp',e.id)}</div>
  <p class="small muted" style="margin-top:14px">${ic('shield','i ent-i')}Sigues a cargo: las vacantes de tu equipo pasan por tu aprobación y puedes suspender un acceso en cualquier momento.</p>`};
