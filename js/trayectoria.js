/* ==================================================================
   Empleo ULEAM · Trayectoria: contratación y registro laboral, constancias, banco de talento,
   fotos de perfil y archivos de certificados (IndexedDB) para unirlos al PDF de la hoja de vida.
   Se carga antes de app.js; sus acciones se añaden a App con Object.assign al final de app.js.
   ================================================================== */

/* ---------- Archivos reales de certificados (IndexedDB: más espacio que localStorage) ---------- */
const FS={_db:null,
  db(){return this._db||(this._db=new Promise((ok,ko)=>{try{const r=indexedDB.open('empleo-uleam-files',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)}catch(e){ko(e)}}))},
  async put(k,v){const db=await this.db();return new Promise((ok,ko)=>{const t=db.transaction('f','readwrite');t.objectStore('f').put(v,k);t.oncomplete=()=>ok(true);t.onerror=()=>ko(t.error)})},
  async get(k){try{const db=await this.db();return await new Promise(ok=>{const r=db.transaction('f').objectStore('f').get(k);r.onsuccess=()=>ok(r.result||null);r.onerror=()=>ok(null)})}catch(e){return null}},
  async del(k){try{const db=await this.db();db.transaction('f','readwrite').objectStore('f').delete(k)}catch(e){}}
};
const readBuf=f=>new Promise((ok,ko)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>ko(r.error);r.readAsArrayBuffer(f)});
const readURL=f=>new Promise((ok,ko)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>ko(r.error);r.readAsDataURL(f)});
const loadImg=src=>new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=ko;i.src=src});
/* Recorta al centro en cuadrado y reduce a 320 px (foto de perfil o logo). */
async function squarePhoto(file){const img=await loadImg(await readURL(file));const s=Math.min(img.width,img.height),c=document.createElement('canvas');c.width=c.height=320;
  const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,320,320);g.drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,320,320);return c.toDataURL('image/jpeg',.86)}
/* Miniatura para la vista previa de un certificado en imagen. */
async function thumbOf(file){const img=await loadImg(await readURL(file));const k=Math.min(1,240/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.8)}

/* ---------- Registro de actividad: quién hizo qué, cuándo y sobre qué ---------- */
function act(empId,txt){if(!empId)return;(D.log=D.log||[]).unshift({id:uid('a'),empId,by:D.session,txt,f:new Date().toISOString()});if(D.log.length>400)D.log.length=400}
function logCard(e){const L=(D.log||[]).filter(x=>x.empId===e.id).slice(0,15);return `<div class="card pad sec" data-h="1"><h2>Historial de actividad</h2><p class="muted small" style="margin:2px 0 10px">Acciones importantes de tu equipo. Solo lo ve el representante.</p>${L.length?`<ol class="timeline">${L.map(x=>`<li><b style="font-weight:600">${esc(x.txt)}</b><br><span class="muted small">${esc(uname(userOf(x.by))||'—')} · ${new Date(x.f).toLocaleString('es-EC',{dateStyle:'short',timeStyle:'short'})}</span></li>`).join('')}</ol>`:'<p class="small muted">Aún no hay actividad registrada.</p>'}</div>`}
const EVR={aprobado:['t-ok','Aprobado'],no:['t-red','No aprobado'],segunda:['t-indigo','Requiere segunda entrevista'],pendiente:['t-warn','Pendiente de evaluación']};
/* ---------- Fotos de perfil ---------- */
const iniOf=u=>esc((u.nombres[0]+((u.apellidos||' ')[0]||'')).toUpperCase());
const avatar=(u,sz)=>!u?'':u.foto?`<img class="avatar av-img" src="${u.foto}" alt="" ${sz?`style="width:${sz}px;height:${sz}px"`:''}>`:`<span class="avatar" style="background:${colOf(u.id)};color:#fff;${sz?`width:${sz}px;height:${sz}px;font-size:${Math.round(sz/2.6)}px`:''}" aria-hidden="true">${iniOf(u)}</span>`;

/* ---------- Registro laboral ---------- */
const jobsOf=uid=>(D.empleos||[]).filter(w=>w.userId===uid);
const jobOfP=pid=>(D.empleos||[]).filter(w=>w.pid===pid).sort((a,b)=>b.creado.localeCompare(a.creado))[0];
const fLong=s=>{const d=pISO(s);return d?`${d.getDate()} de ${MESES_L[d.getMonth()]} de ${d.getFullYear()}`:''};
const addM=(s,n)=>{const d=pISO(s);d.setMonth(d.getMonth()+n);d.setDate(d.getDate()-1);return iso(d)};
function durTxt(a,b){const d1=pISO(a),d2=b?pISO(b):t0();const days=Math.round((d2-d1)/864e5)+1;if(days<=0)return 'por iniciar';if(days<45)return days+(days===1?' día':' días');const m=Math.round(days/30.44);return m<12?m+' meses':(Math.floor(m/12)+(Math.floor(m/12)===1?' año':' años')+(m%12?' y '+m%12+(m%12===1?' mes':' meses'):''))}
function jobPct(w){if(w.estado!=='activo'||!w.finPrev)return null;const a=pISO(w.inicio),b=pISO(w.finPrev),n=t0();return Math.max(0,Math.min(100,Math.round((n-a)/(b-a)*100)))}
const jobDates=w=>`${dmy(w.inicio)} – ${w.estado==='finalizado'?dmy(w.fin):w.finPrev?dmy(w.finPrev)+' (previsto)':'actualidad'}`;
const CONF={null:['t-warn','Por confirmar del candidato'],true:['t-ok','Confirmado por el candidato'],false:['t-red','El candidato pidió corregir']};
const CONFC={null:['t-warn','Revisa y confirma estos datos'],true:['t-ok','Confirmado por ti'],false:['t-red','Pediste una corrección']};
const jobVerified=uid=>jobsOf(uid).filter(w=>w.conf===true);
function jobCard(w,role){const e=empOf(w.empresaId),u=userOf(w.userId),pc=jobPct(w),over=w.estado==='activo'&&w.finPrev&&daysTo(w.finPrev)<0,cf=(role==='cand'?CONFC:CONF)[String(w.conf)];
  let acts='';
  if(role==='cand'){if(w.conf===null)acts=`<button class="btn btn-ok btn-sm" type="button" onclick="App.jobConf('${w.id}',true)">${ic('check')} Los datos son correctos</button><button class="btn btn-sec btn-sm" type="button" onclick="App.jobConf('${w.id}',false)">Algo no coincide</button>`;
    else if(w.conf&&w.estado==='finalizado')acts=`<button class="btn btn-sec btn-sm" type="button" onclick="App.verConst('${w.id}')">Ver certificado</button>`}
  else{if(w.estado==='activo'&&can('ats'))acts+=`<button class="btn ${over?'btn-pri':'btn-sec'} btn-sm" type="button" onclick="App.jobEnd('${w.id}')">${ic('check')} Registrar fin</button>`;
    if(w.conf!==true&&can('ats'))acts+=`<button class="btn btn-sec btn-sm" type="button" onclick="App.hire('${w.pid}','${w.id}')">${ic('edit')} Corregir datos</button>`;
    if(w.estado==='finalizado')acts+=`<button class="btn btn-sec btn-sm" type="button" onclick="App.verConst('${w.id}')" ${w.conf?'':'disabled title="Disponible cuando el candidato confirme los datos"'}>Ver certificado</button>`}
  return `<section class="job ${w.estado}" id="job-${w.id}" data-h="1">
   <div class="row" style="justify-content:space-between;gap:8px;align-items:flex-start"><div class="row" style="flex-wrap:nowrap;gap:10px;align-items:flex-start">${role==='cand'?logo(e,44):avatar(u,44)}<div><b>${esc(w.cargo)}</b><p class="small muted">${role==='cand'?esc(e.comercial)+' · ':''}${TIPOV[w.tipo]}${w.horas?' · '+w.horas+' horas':''}</p></div></div>
    <span class="jpill ${w.estado==='activo'?(daysTo(w.inicio)>0?'prog':'on'):'off'}">${w.estado==='activo'?(daysTo(w.inicio)>0?'Inicia el '+dmy(w.inicio):'En curso'):'Finalizado'}</span></div>
   <p class="small" style="margin-top:10px">${ic('cal','i ent-i')}<b>${jobDates(w)}</b> <span class="muted">· ${w.estado==='finalizado'?'Duración: '+durTxt(w.inicio,w.fin):daysTo(w.inicio)>0?(w.finPrev?'Duración: '+durTxt(w.inicio,w.finPrev):''):durTxt(w.inicio,'')+' completados'+(w.finPrev?' ('+durTxt(w.inicio,w.finPrev)+' en total)':'')}</span></p>
 ${w.ing&&w.estado==='activo'&&daysTo(w.inicio)>=-3?`<div class="ing"><b>${ic('cal','i ent-i')}${daysTo(w.inicio)>0?'Tu primer día':'Inicio oficial'}: ${fmtEC(w.inicio)} · ${w.ing.hora}</b><p class="small">${ic('user','i ent-i')}${role==='cand'?'Te recibe':'Lo recibe'}: <b>${esc(uname(userOf(w.ing.por)))}</b>${userOf(w.ing.por)?.cargo?' · '+esc(userOf(w.ing.por).cargo):''}</p><p class="small">${ic('pin','i ent-i')}${esc(w.ing.lugar)}</p>${w.ing.msg?`<p class="small muted">“${esc(w.ing.msg)}”</p>`:''}
   ${role==='cand'&&daysTo(w.inicio)>=0?`<div class="row" style="margin-top:8px;gap:8px">${w.ing.ok?`<span class="tag t-ok">${ic('check')}Confirmaste tu asistencia</span>`:`<button class="btn btn-ok btn-sm" type="button" onclick="App.ingOk('${w.id}')">Confirmar asistencia</button>`}<button class="btn btn-sec btn-sm" type="button" onclick="App.ingIcs('${w.id}')">${ic('down')} Añadir a mi calendario</button></div>`:role!=='cand'?`<p class="small" style="margin-top:4px">${w.ing.ok?'<span class="tag t-ok">Confirmó su asistencia</span>':'<span class="tag t-warn">Sin confirmar asistencia</span>'}</p>`:''}</div>`:''}
   ${pc!==null?(daysTo(w.inicio)>0?`<p class="small muted" style="margin-top:8px">Próximo paso: primer día en ${daysTo(w.inicio)} ${daysTo(w.inicio)===1?'día':'días'}</p>`:`<div class="bar" style="margin:8px 0 2px" role="progressbar" aria-valuenow="${pc}" aria-valuemin="0" aria-valuemax="100" aria-label="Avance del período"><i style="width:${pc}%"></i></div><p class="small muted">${w.horas?`${Math.round(w.horas*pc/100)} / ${w.horas} horas completadas (${pc} % del período)`:`${pc} % del período`}</p>`):''}
   ${over?`<div class="alert warn" style="margin-top:8px;padding:8px 10px">${ic('clock')}<span class="small">El período previsto terminó el ${dmy(w.finPrev)}. ${role==='cand'?'La empresa registrará el cierre.':'Registra el fin o si fue contratado/a.'}</span></div>`:''}
   ${w.estado==='finalizado'?`<p class="small" style="margin-top:6px"><span class="muted">Resultado:</span> ${RESV[w.resultado]||'—'}${w.coment?` · “${esc(w.coment)}”`:''}</p>`:''}
   ${role==='cand'&&w.conf===true?'':`<p class="small" style="margin-top:6px"><span class="tag ${cf[0]}">${cf[1]}</span>${w.conf===false&&w.obs?` <span class="small">“${esc(w.obs)}”</span>`:''}</p>`}
   ${acts?`<div class="row" style="margin-top:10px;gap:8px">${acts}</div>`:''}</section>`}
/* Resumen de la situación laboral actual de un candidato (lo ven las empresas a las que postula). */
function jobNow(uid){const a=jobsOf(uid).filter(w=>w.estado==='activo'&&w.conf!==false);if(!a.length)return '';
  return a.map(w=>`<span class="tag t-indigo" title="Registrado por la empresa en la plataforma">${ic('brief')}${TIPOV[w.tipo]} en ${esc(empOf(w.empresaId).comercial)} desde ${dmy(w.inicio)}${w.finPrev?' hasta '+dmy(w.finPrev):''}</span>`).join(' ')}
function jobsHV(uid){return jobVerified(uid).sort((a,b)=>b.inicio.localeCompare(a.inicio)).map(w=>`<p><b>${esc(w.cargo)}</b> · ${esc(empOf(w.empresaId).razon)} <span class="muted">(${TIPOV[w.tipo]} · ${jobDates(w).replace(' (previsto)','')}${w.horas?' · '+w.horas+' h':''})</span> <span class="hv-ver">✓ Verificado por la empresa</span></p>`).join('')}

/* Personal vinculado (inicio de la empresa) */
function staffCard(e){const L=(D.empleos||[]).filter(w=>w.empresaId===e.id&&w.estado==='activo').sort((a,b)=>(a.finPrev||'9').localeCompare(b.finPrev||'9'));if(!L.length||!can('ats'))return '';
  return `<section class="card hcard"><div class="hcard-h"><h2>Personal <b>vinculado</b></h2><span class="muted small">${L.length} ${L.length===1?'persona':'personas'}</span></div><div class="plist">${L.map(w=>{const u=userOf(w.userId),pc=jobPct(w),over=w.finPrev&&daysTo(w.finPrev)<0;
    return `<button type="button" class="pitem" onclick="App.openCand('${w.pid}')">${avatar(u)}<span class="pi-b"><b>${esc(uname(u))}</b><span class="muted small">${esc(w.cargo)} · ${TIPOV[w.tipo]}</span><span class="small">${jobDates(w)}${pc!==null?' · '+pc+' %':''}</span></span>${over?`<span class="tag t-warn">Cerrar período</span>`:w.conf===null?`<span class="tag t-warn">Por confirmar</span>`:`<span class="tag t-ok">En curso</span>`}</button>`}).join('')}</div></section>`}

/* Indicadores de empleabilidad (tablero del administrador) */
function empleabHTML(){const W=D.empleos||[],ps=D.postulaciones.filter(p=>p.estado!=='retirada');if(!W.length)return '';
  const byT=Object.keys(TIPOV).map(k=>[TIPOV[k],W.filter(w=>w.tipo===k).length]);const car={};
  ps.forEach(p=>{const c=(D.perfiles[p.userId]||{}).carrera||'Sin carrera';car[c]=car[c]||{p:new Set(),w:new Set()};car[c].p.add(p.userId)});
  W.forEach(w=>{const c=(D.perfiles[w.userId]||{}).carrera||'Sin carrera';(car[c]=car[c]||{p:new Set(),w:new Set()}).w.add(w.userId)});
  const dias=W.map(w=>{const p=D.postulaciones.find(x=>x.id===w.pid);return p?Math.round((pISO(w.inicio)-pISO(p.fecha))/864e5):null}).filter(x=>x!==null&&x>=0);
  const rows=Object.entries(car).filter(([k,v])=>v.w.size).sort((a,b)=>b[1].w.size-a[1].w.size);
  return `<section class="card hcard sec"><div class="hcard-h"><h2>Empleabilidad <b>de estudiantes y graduados</b></h2><span class="muted small">Según los registros laborales que cargan las empresas</span></div><div class="hcard-b">
   <div class="minis">${[['Vinculados',new Set(W.map(w=>w.userId)).size,'#258639'],['En curso',W.filter(w=>w.estado==='activo').length,'#005588'],['Días promedio hasta el ingreso',dias.length?Math.round(dias.reduce((a,b)=>a+b,0)/dias.length):'—','#374696']].map(([l,n,c])=>`<div style="border-top:3px solid ${c}"><b style="color:${c}">${n}</b><span>${l}</span></div>`).join('')}</div>
   <p class="flabel" style="margin:14px 0 6px">Por tipo de vínculo</p><div class="chipset">${byT.map(([l,n])=>`<span class="tag ${n?'':'t-grey'}">${l}: ${n}</span>`).join('')}</div>
   <p class="flabel" style="margin:14px 0 6px">Vinculados por carrera (sobre quienes postularon)</p><div class="bars">${rows.map(([k,v])=>`<div class="brow"><span title="${esc(k)}">${esc(k)}</span><span class="b"><i style="width:${Math.round(v.w.size/Math.max(1,v.p.size)*100)}%;background:#258639"></i></span><b>${v.w.size}/${v.p.size}</b></div>`).join('')}</div></div></section>`}

/* Constancia laboral (jsPDF): la descarga el candidato o la empresa y se anexa a la hoja de vida. */
function constDoc(w){const u=userOf(w.userId),e=empOf(w.empresaId),pf=D.perfiles[u.id]||{},T=userOf(w.por)||titOf(e.id),act=w.estado==='activo';
    const {jsPDF}=window.jspdf,doc=new jsPDF({unit:'pt',format:'a4'}),W=595,M=64;let y;
    doc.setFillColor(0,68,153);doc.rect(0,0,W,100,'F');doc.setFillColor(219,29,31);doc.rect(0,94,150,6,'F');
    doc.setTextColor(255,255,255);doc.setFont('helvetica','normal');doc.setFontSize(8);doc.text('PLATAFORMA INTEGRAL DE EMPLEO ULEAM · DOCUMENTO GENERADO DESDE EL SISTEMA',M,36);
    doc.setFont('helvetica','bold');doc.setFontSize(18);doc.text(w.tipo==='practicas'?'CERTIFICADO DE PRÁCTICAS PREPROFESIONALES':w.tipo==='pasantia'?'CERTIFICADO DE PASANTÍA':'CONSTANCIA DE TRABAJO',M,68);
    if(e.foto)try{doc.addImage(e.foto,'JPEG',W-M-56,22,56,56)}catch(_){}
    doc.setTextColor(14,27,44);doc.setFontSize(11);doc.text(e.razon,M,140);doc.setFont('helvetica','normal');doc.setFontSize(9.5);doc.setTextColor(79,95,115);doc.text(`RUC ${e.ruc} · ${e.direccion}, ${e.ciudad} · ${e.telefono}`,M,155);
    y=200;doc.setTextColor(14,27,44);doc.setFontSize(11.5);
    const par=t=>{doc.splitTextToSize(t,W-2*M).forEach(l=>{doc.text(l,M,y);y+=18});y+=10};
    par('A quien interese:');
    par(`${e.razon}, con RUC ${e.ruc}, certifica que ${uname(u)}, con cédula de identidad ${u.cedula}, ${u.tipo==='graduado'?'graduado/a':'estudiante'} de la carrera de ${pf.carrera||'—'} de la Universidad Laica Eloy Alfaro de Manabí, ${act?'presta':'prestó'} sus servicios en esta empresa en el cargo de ${w.cargo}, bajo la modalidad de ${TIPOV[w.tipo].toLowerCase()}, desde el ${fLong(w.inicio)} ${act?'hasta la presente fecha':'hasta el '+fLong(w.fin)} (${durTxt(w.inicio,act?'':w.fin)})${w.horas?(act?', con un total previsto de ':', cumpliendo un total de ')+w.horas+' horas':''}.`);
    if(!act)par(`Resultado del período: ${RESV[w.resultado]||'—'}.${w.coment?' '+w.coment:''}`);
    par('Se extiende la presente a petición de la persona interesada, para los fines que estime convenientes.');
    y+=6;doc.text(`${e.ciudad}, ${fLong(iso(t0()))}`,M,y);y+=90;
    doc.setDrawColor(14,27,44);doc.setLineWidth(.8);doc.line(M,y,M+220,y);y+=16;doc.setFont('helvetica','bold');doc.text(uname(T),M,y);y+=15;doc.setFont('helvetica','normal');doc.setFontSize(10);doc.text(`${T.cargo||'Representante'} · ${e.comercial}`,M,y);
    const code=`ULEAM-${w.id.toUpperCase()}-${[...(w.id+u.cedula)].reduce((a,ch)=>(a*31+ch.charCodeAt(0))%46656,7).toString(36).toUpperCase().padStart(3,'0')}`;
    doc.setFillColor(238,244,252);doc.rect(M,718,W-2*M,54,'F');doc.setFontSize(9);doc.setTextColor(0,86,137);doc.setFont('helvetica','bold');doc.text(`Código de verificación: ${code}`,M+12,738);
    doc.setFont('helvetica','normal');doc.setTextColor(79,95,115);doc.text(`Registrado por ${uname(userOf(w.por)||T)} el ${dmy(w.creado)} y confirmado por ${uname(u)}${w.confF?' el '+dmy(w.confF):''} en la plataforma.`,M+12,754);
    doc.setFontSize(8);doc.text('Documento emitido por Empleo ULEAM · Universidad Laica Eloy Alfaro de Manabí',M,806);return doc}
const constName=w=>(w.tipo==='practicas'?'Certificado de prácticas preprofesionales':w.tipo==='pasantia'?'Certificado de pasantía':'Constancia de trabajo')+' · '+empOf(w.empresaId).comercial;
/* Certificado de curso de demostración (datos de ejemplo): diploma horizontal. */
function cursoDoc(c,u){const {jsPDF}=window.jspdf,doc=new jsPDF({unit:'pt',format:'a4',orientation:'landscape'}),W=842,H=595;
  doc.setDrawColor(0,68,153);doc.setLineWidth(10);doc.rect(18,18,W-36,H-36);doc.setDrawColor(219,29,31);doc.setLineWidth(2);doc.rect(36,36,W-72,H-72);
  doc.setFillColor(0,68,153);doc.rect(36,36,W-72,70,'F');doc.setTextColor(255,255,255);doc.setFont('helvetica','bold');doc.setFontSize(14);doc.text((c.inst||'Centro de Educación Continua').toUpperCase(),W/2,78,{align:'center'});
  doc.setTextColor(0,68,153);doc.setFontSize(40);doc.text('CERTIFICADO',W/2,175,{align:'center'});
  doc.setTextColor(79,95,115);doc.setFont('helvetica','normal');doc.setFontSize(13);doc.text('Se otorga el presente certificado a',W/2,215,{align:'center'});
  doc.setTextColor(14,27,44);doc.setFont('helvetica','bold');doc.setFontSize(28);doc.text(uname(u),W/2,262,{align:'center'});doc.setDrawColor(214,232,255);doc.setLineWidth(1.5);doc.line(W/2-220,276,W/2+220,276);
  doc.setFont('helvetica','normal');doc.setFontSize(13);doc.setTextColor(79,95,115);doc.text('por haber aprobado satisfactoriamente el curso',W/2,308,{align:'center'});
  doc.setTextColor(0,86,137);doc.setFont('helvetica','bold');doc.setFontSize(20);doc.text(c.nombre,W/2,342,{align:'center'});
  doc.setTextColor(79,95,115);doc.setFont('helvetica','normal');doc.setFontSize(12);doc.text(`con una duración de ${c.horas||20} horas académicas${c.fecha?', culminado el '+fLong(c.fecha):''}.`,W/2,370,{align:'center'});
  doc.setDrawColor(14,27,44);doc.setLineWidth(.8);[[W/2-250,'Director/a académico/a'],[W/2+50,'Coordinador/a del curso']].forEach(([x,t])=>{doc.line(x,470,x+200,470);doc.setFontSize(10);doc.text(t,x+100,486,{align:'center'})});
  doc.setFontSize(8);doc.text(`Código: CUR-${c.id.toUpperCase()}-${(u.cedula||'0000').slice(-4)} · Verifica este documento en Empleo ULEAM`,W/2,535,{align:'center'});return doc}
/* Vistas previas en HTML (funcionan en cualquier navegador, también en el celular) */
function cursoHTML(c,u){return `<div class="dip"><div class="dip-in"><div class="dip-h">${esc((c.inst||'Centro de Educación Continua').toUpperCase())}</div><b class="dip-t">CERTIFICADO</b><p class="muted">Se otorga el presente certificado a</p><b class="dip-n">${esc(uname(u))}</b><p class="muted">por haber aprobado satisfactoriamente el curso</p><b class="dip-c">${esc(c.nombre)}</b><p class="muted small">con una duración de ${c.horas||20} horas académicas${c.fecha?', culminado el '+fLong(c.fecha):''}.</p><div class="dip-f"><span>Director/a académico/a</span><span>Coordinador/a del curso</span></div><p class="dip-code">Código: CUR-${esc(c.id.toUpperCase())}-${esc((u.cedula||'0000').slice(-4))} · Verifica este documento en Empleo ULEAM</p></div></div>`}
function constHTML(w){const u=userOf(w.userId),e=empOf(w.empresaId),pf=D.perfiles[u.id]||{},T=userOf(w.por)||titOf(e.id),act=w.estado==='activo';
  return `<div class="cst"><div class="cst-h"><span class="small">PLATAFORMA INTEGRAL DE EMPLEO ULEAM · DOCUMENTO GENERADO DESDE EL SISTEMA</span><b>${w.tipo==='practicas'?'CERTIFICADO DE PRÁCTICAS PREPROFESIONALES':w.tipo==='pasantia'?'CERTIFICADO DE PASANTÍA':'CONSTANCIA DE TRABAJO'}</b>${e.foto?`<img src="${e.foto}" alt="">`:''}</div>
   <div class="cst-b"><b>${esc(e.razon)}</b><p class="muted small">RUC ${esc(e.ruc)} · ${esc(e.direccion)}, ${esc(e.ciudad)}</p><p style="margin-top:14px">A quien interese:</p>
   <p>${esc(e.razon)}, con RUC ${esc(e.ruc)}, certifica que <b>${esc(uname(u))}</b>, con cédula de identidad ${esc(u.cedula)}, ${u.tipo==='graduado'?'graduado/a':'estudiante'} de la carrera de ${esc(pf.carrera||'—')} de la Universidad Laica Eloy Alfaro de Manabí, ${act?'presta':'prestó'} sus servicios en esta empresa en el cargo de ${esc(w.cargo)}, bajo la modalidad de ${TIPOV[w.tipo].toLowerCase()}, desde el ${fLong(w.inicio)} ${act?'hasta la presente fecha':'hasta el '+fLong(w.fin)} (${durTxt(w.inicio,act?'':w.fin)})${w.horas?(act?', con un total previsto de ':', cumpliendo un total de ')+w.horas+' horas':''}.</p>
   ${act?'':`<p>Resultado del período: ${RESV[w.resultado]||'—'}.${w.coment?' '+esc(w.coment):''}</p>`}<p>Se extiende la presente a petición de la persona interesada, para los fines que estime convenientes.</p><p>${esc(e.ciudad)}, ${fLong(iso(t0()))}</p>
   <div class="cst-s"><b>${esc(uname(T))}</b><span class="small muted">${esc(T.cargo||'Representante')} · ${esc(e.comercial)}</span></div>
   <p class="cst-v small"><b>Verificable en la plataforma</b> · Registrado por ${esc(uname(userOf(w.por)||T))} el ${dmy(w.creado)} y confirmado por ${esc(uname(u))}${w.confF?' el '+dmy(w.confF):''}.</p></div></div>`}
/* Bytes de un certificado: el archivo que subió la persona o, en los datos de ejemplo, uno generado. */
async function certBytes(c,u){if(c.file&&c.file.key){const f=await FS.get(c.file.key);if(f)return f}
  if(c.file&&c.file.gen&&window.jspdf)return {type:'application/pdf',buf:cursoDoc(c,u).output('arraybuffer')};return null}

/* ---------- Banco de talento ---------- */
function poolOf(empId){const own=D.postulaciones.filter(p=>p.pool&&vacOf(p.vacanteId)?.empresaId===empId);const by={};
  own.forEach(p=>{(by[p.userId]=by[p.userId]||[]).push(p)});
  return Object.entries(by).map(([uid,l])=>{l.sort((a,b)=>b.fecha.localeCompare(a.fecha));const open=D.postulaciones.some(p=>p.userId===uid&&vacOf(p.vacanteId)?.empresaId===empId&&['recibida','revision','entrevista','oferta'].includes(p.estado)&&vacOf(p.vacanteId).estado==='publicada');
    const worked=(D.empleos||[]).filter(w=>w.userId===uid&&w.empresaId===empId);return {u:userOf(uid),l,open,worked,best:l.reduce((m,p)=>{const i=Math.max(...p.hist.map(h=>FLOW.indexOf(h.e)));return i>m.i?{i,p}:m},{i:-1,p:l[0]})}}).filter(x=>x.u)}
const BF0=()=>({q:'',car:'all',tipo:'all',disp:'all',etapa:'all',comp:'all',rel:'all',inv:'all',ord:'rec'});
const invOf=(uid_,empId)=>(D.invs||[]).filter(i=>i.userId===uid_&&i.empresaId===empId).sort((a,b)=>b.f.localeCompare(a.f))[0];
FL.bf={lab:'persona',labs:'personas',list(){const e=myEmp(),f=V.bf,q=norm(f.q);const R=poolOf(e.id).filter(x=>{const pf=D.perfiles[x.u.id]||{},inv=invOf(x.u.id,e.id);
    if(f.car!=='all'&&pf.carrera!==f.car)return false;if(f.tipo!=='all'&&x.u.tipo!==f.tipo)return false;if(f.disp!=='all'&&pf.disponibilidad!==f.disp)return false;
    if(f.etapa!=='all'&&x.best.i<+f.etapa)return false;if(f.comp!=='all'&&!(pf.competencias||[]).some(c=>norm(c.n)===norm(f.comp)))return false;
    if(f.rel==='worked'&&!x.worked.length)return false;if(f.rel==='free'&&x.open)return false;if(f.rel==='open'&&!x.open)return false;
    if(f.inv!=='all'&&(f.inv==='none'?!!inv:!inv||inv.estado!==f.inv))return false;
    if(q&&!q.split(/\s+/).every(w=>norm([uname(x.u),pf.carrera,(pf.competencias||[]).map(c=>c.n).join(' '),pf.resumen].join(' ')).includes(w)))return false;return true});
  R.sort(f.ord==='etapa'?(a,b)=>b.best.i-a.best.i:f.ord==='az'?(a,b)=>uname(a.u).localeCompare(uname(b.u)):(a,b)=>b.l[0].fecha.localeCompare(a.l[0].fecha));return R},
  body:l=>l.length?`<div class="card tblw bk-t"><table class="tbl"><thead><tr><th>Persona</th><th>Último proceso</th><th>Con ustedes</th><th>Invitación</th><th><span class="sr">Acciones</span></th></tr></thead><tbody>${l.map(poolRow).join('')}</tbody></table></div><div class="grid g2 bk-c">${l.map(poolCard).join('')}</div>`:empty('search','Nadie coincide','Prueba con otra palabra o quita algún filtro.')};
function poolRow(x){const e=myEmp(),pf=D.perfiles[x.u.id]||{},v=vacOf(x.best.p.vacanteId),st=FLOW[x.best.i]||'recibida',inv=invOf(x.u.id,e.id);
  return `<tr><td><span class="who">${avatar(x.u)}<span><b style="font-weight:600">${esc(uname(x.u))}</b><span class="muted small" style="display:block">${esc(pf.carrera||'')} · ${x.u.tipo==='graduado'?'Graduado/a':'Estudiante'}</span></span></span></td>
   <td><span class="small">${esc(v.titulo)}</span><br><span class="tag ${EST[st][1]}">Llegó a ${EST[st][0]}</span></td>
   <td class="small">${x.worked.length?`${ic('check','i ent-i')}Trabajó (${x.worked.map(w=>TIPOV[w.tipo].toLowerCase()).join(', ')})`:''}${x.open?`${x.worked.length?'<br>':''}<span class="muted">Proceso abierto</span>`:''}${!x.worked.length&&!x.open?'<span class="muted">—</span>':''}</td>
   <td>${inv?`<span class="tag ${inv.estado==='si'?'t-ok':inv.estado==='no'?'t-grey':'t-warn'}">${inv.estado==='si'?'Aceptó':inv.estado==='no'?'No disponible':'Sin responder'}</span><br><span class="muted small">${dmy(inv.f)}</span>`:'<span class="muted small">Sin invitar</span>'}</td>
   <td><div class="row" style="gap:6px;flex-wrap:nowrap"><button class="btn btn-sec btn-sm" type="button" onclick="App.poolInv('${x.u.id}')">${ic('mail')} ¿Disponible?</button><button class="btn btn-sec btn-sm" type="button" aria-label="Hoja de vida de ${esc(uname(x.u))}" onclick="App.viewHV('${x.u.id}')">${ic('file')}</button></div></td></tr>`}
function poolCard(x){const e=myEmp(),pf=D.perfiles[x.u.id]||{},v=vacOf(x.best.p.vacanteId),st=FLOW[x.best.i]||'recibida',inv=invOf(x.u.id,e.id);
  return `<article class="card pad"><div class="row" style="flex-wrap:nowrap;align-items:flex-start;gap:12px">${avatar(x.u,48)}<div style="flex:1;min-width:0"><h3>${esc(uname(x.u))}</h3><p class="muted small">${esc(pf.carrera||'')} · ${x.u.tipo==='graduado'?'Graduado/a':'Estudiante'} · ${esc(pf.disponibilidad||'')}</p></div></div>
   <p class="small" style="margin-top:10px"><span class="muted">Último proceso:</span> ${esc(v.titulo)} · llegó a <b>${EST[st][0]}</b> · ${dmy(x.best.p.fecha)}</p>
   ${x.open?`<p class="small" style="margin-top:4px"><span class="tag t-indigo">Tiene un proceso abierto con ustedes</span></p>`:''}
   ${x.worked.length?`<p class="small" style="margin-top:4px">${ic('check','i ent-i')}Trabajó con ustedes: ${x.worked.map(w=>TIPOV[w.tipo].toLowerCase()+' ('+jobDates(w).replace(' (previsto)','')+')').join(', ')}</p>`:''}
   <div class="chipset" style="margin-top:8px">${(pf.competencias||[]).slice(0,5).map(c=>`<span class="chip" style="cursor:default">${esc(c.n)}</span>`).join('')}</div>
   ${inv?`<p class="small" style="margin-top:8px"><span class="tag ${inv.estado==='si'?'t-ok':inv.estado==='no'?'t-grey':'t-warn'}">${inv.estado==='si'?'Aceptó y postuló':inv.estado==='no'?'No disponible por ahora':'Invitación enviada'}</span> <span class="muted">· ${esc(vacOf(inv.vacanteId).titulo)} · ${dmy(inv.f)}</span></p>`:''}
   <div class="row" style="margin-top:12px"><button class="btn btn-pri btn-sm" type="button" onclick="App.poolInv('${x.u.id}')">${ic('mail')} ¿Sigues disponible?</button><button class="btn btn-sec btn-sm" type="button" onclick="App.viewHV('${x.u.id}')">${ic('file')} Hoja de vida</button></div></article>`}
Vw.banco=()=>{const e=myEmp();if(!e||e.estado!=='aprobada')return `<h1>Banco de talento</h1><div class="sec">${empStatus(e)}</div>`;
  V.bf=V.bf||BF0();const all=poolOf(e.id),l=FL.bf.list(),pfs=all.map(x=>D.perfiles[x.u.id]||{});
  const uq=a=>[...new Set(a.filter(Boolean))].sort((x,y)=>x.localeCompare(y));
  const side=flSel('bf-c','car','bf','Carrera',[['all','Todas las carreras'],...uq(pfs.map(p=>p.carrera)).map(c=>[c,c])])
   +flSel('bf-e','etapa','bf','Etapa alcanzada',[['all','Cualquier etapa'],['1','En revisión o más'],['2','Entrevista o más'],['3','Oferta o más'],['4','Contratado/a']])
   +flSel('bf-i','inv','bf','Invitación',[['all','Cualquiera'],['none','Sin invitar'],['pendiente','Invitación sin responder'],['si','Aceptó'],['no','No disponible']])
   +flSel('bf-t','tipo','bf','Perfil académico',[['all','Estudiantes y graduados'],['estudiante','Estudiantes'],['graduado','Graduados']])
   +flSel('bf-d','disp','bf','Disponibilidad',[['all','Cualquier disponibilidad'],...uq(pfs.map(p=>p.disponibilidad)).map(d=>[d,d])])
   +flSel('bf-k','comp','bf','Competencia',[['all','Cualquier competencia'],...uq(pfs.flatMap(p=>(p.competencias||[]).map(c=>c.n))).map(c=>[c,'Tiene: '+c])])
   +flSel('bf-r','rel','bf','Relación con la empresa',[['all','Todas'],['worked','Ya trabajó con nosotros'],['free','Sin procesos abiertos'],['open','Con un proceso abierto']])
   +flSel('bf-o','ord','bf','Ordenar',[['rec','Postulación más reciente'],['etapa','Llegó más lejos'],['az','Nombre (A-Z)']]);
  return `<button type="button" class="back" onclick="App.back()">${ic('chevL')} Postulantes</button><div class="page-h"><div><h1>Banco de talento</h1><p class="muted">Personas que postularon antes a ${esc(e.comercial)} y aceptaron que las contactes para futuras vacantes.</p></div></div>
  <div class="alert sec" data-h="10" style="margin-bottom:14px">${ic('shield')}<span class="small">Solo aparecen quienes dieron su permiso al postular. Pueden retirarlo cuando quieran desde su perfil y desaparecerán de esta lista.</span></div>
  ${all.length?flWrap('bf','Filtros del banco de talento',side,flSearch('bf','Nombre, carrera o competencia','Buscar en el banco'),flCount('bf',l.length),FL.bf.body(l))
   :empty('team','Tu banco de talento está vacío','Cuando cierres procesos, aquí quedarán quienes aceptaron que los contactes para futuras vacantes.')}`};
/* ---------- Acciones (se añaden a App) ---------- */
const AppT={
  /* Registrar contratación o corregirla (editId) o un nuevo vínculo tras una pasantía (from) */
  hire(pid,editId,from){const p=D.postulaciones.find(x=>x.id===pid),c=userOf(p.userId),v=vacOf(p.vacanteId),w=editId?D.empleos.find(x=>x.id===editId):null,f=from?D.empleos.find(x=>x.id===from):null;
    const tp=w?w.tipo:f?'completo':{empleo:'completo',pasantia:'pasantia',practicas:'practicas'}[v.tipo]||'completo';
    let dur=w?(w.finPrev?'otro':'indef'):tp==='pasantia'||tp==='practicas'?'6':'indef';
    Fm.init({wtipo:tp,wcargo:w?w.cargo:v.titulo.replace(/\/a\b/,''),winicio:w?dmy(w.inicio):f?dmy(iso(addD(pISO(f.fin),1))):dmy(bd(5)),wdur:dur,wfin:w&&w.finPrev?dmy(w.finPrev):'',whoras:w&&w.horas?String(w.horas):'',ihora:w&&w.ing?w.ing.hora:'08:30',ilugar:w&&w.ing?w.ing.lugar:`${empOf(v.empresaId).direccion}, ${empOf(v.empresaId).ciudad}`,ipor:w&&w.ing?w.ing.por:D.session,imsg:w&&w.ing?w.ing.msg:''});
    const tm=teamOf(v.empresaId).filter(x=>mActive(x)),HS=[];for(let t=7*60;t<=18*60;t+=30)HS.push(mh(t));
    UI.modal({title:w?'Corregir registro laboral':f?'Registrar la contratación':'Registrar contratación',ok:w?'Guardar y pedir confirmación':'Registrar',wide:true,
      body:`<p class="muted small" style="margin-bottom:12px">${esc(uname(c))} · ${esc(v.titulo)}. Quedará en su perfil y en su hoja de vida como experiencia <b>verificada por la empresa</b>, cuando confirme que los datos son correctos.</p>
       ${w&&w.conf===false&&w.obs?`<div class="alert err" style="margin-bottom:12px">${ic('alert')}<span><b>Observación del candidato:</b> ${esc(w.obs)}</span></div>`:''}
       <div class="r2">${fld({id:'wtipo',label:'Tipo de vínculo',req:true,lab:'el tipo de vínculo',opts:Object.entries(TIPOV),onch:'App.hireTipo(this.value)'})}${fld({id:'wcargo',label:'Cargo',req:true,lab:'el cargo',max:80})}</div>
       <div class="r2">${fld({id:'winicio',label:'Fecha de inicio',v:'fecha',req:true,lab:'la fecha de inicio',fmt:'date',mode:'numeric',max:10,ph:'dd/mm/aaaa'})}${fld({id:'wdur',label:'Duración',req:true,lab:'la duración',opts:[['3','3 meses'],['6','6 meses'],['12','1 año'],['indef','Indefinido'],['otro','Otra fecha de fin']],onch:'App.hireDur(this.value)'})}</div>
       <div class="r2"><div id="wg-fin">${fld({id:'wfin',label:'Fecha de fin prevista',v:'fecha',req:true,lab:'la fecha de fin',fmt:'date',mode:'numeric',max:10,ph:'dd/mm/aaaa',ds:'data-after="winicio"'})}</div><div id="wg-h">${fld({id:'whoras',label:'Horas a cumplir',v:'int',lab:'las horas',mode:'numeric',fmt:'num',max:4,ds:'data-min="1" data-max="2000"',hint:'Para prácticas o pasantías, por ejemplo 240.'})}</div></div>
       <p class="small muted" id="wsum"></p>
       <p class="flabel" style="margin:14px 0 2px">Primer día de trabajo</p><p class="small muted" style="margin-bottom:10px">Le llegará una notificación con la fecha, la hora y quién lo recibe, para que sepa a qué atenerse.</p>
       <div class="r2">${fld({id:'ihora',label:'Hora de llegada',req:true,lab:'la hora',opts:HS})}${fld({id:'ipor',label:'Lo recibe y acompaña',req:true,lab:'quién lo recibe',opts:tm.map(x=>[x.id,uname(x)+(x.cargo?' · '+x.cargo:'')]),hint:'Su jefe/a directo o tutor/a en la empresa.'})}</div>
       ${fld({id:'ilugar',label:'Lugar',req:true,lab:'el lugar',max:150})}${fld({id:'imsg',label:'Indicaciones',rows:2,max:250,ph:'Ej.: Trae tu cédula y el seguro estudiantil. Pregunta por recepción.'})}`,
      onOk:m=>{if(!Fm.all(m))return false;const d=Fm.data,ini=iso(fromDmy(d.winicio)),fp=d.wdur==='indef'?'':d.wdur==='otro'?iso(fromDmy(d.wfin)):addM(ini,+d.wdur);
        const data={tipo:d.wtipo,cargo:d.wcargo.trim(),inicio:ini,finPrev:fp,horas:['pasantia','practicas'].includes(d.wtipo)&&d.whoras?+d.whoras:'',conf:null,obs:'',ing:{hora:d.ihora,por:d.ipor,lugar:d.ilugar.trim(),msg:(d.imsg||'').trim(),ok:false}};
        if(w)Object.assign(w,data);else D.empleos.push({id:uid('w'),userId:c.id,empresaId:v.empresaId,vacanteId:v.id,pid,estado:'activo',fin:'',por:D.session,creado:iso(t0()),...(f?{prev:f.id}:{}),...data});
        if(p.estado!=='contratado'){p.estado='contratado';if(!p.hist.find(h=>h.e==='contratado'))p.hist.push({e:'contratado',f:iso(t0())})}
        const txt=`${empOf(v.empresaId).comercial} registró tu vinculación: ${TIPOV[data.tipo]} como ${data.cargo}, desde el ${dmy(ini)}${fp?' hasta el '+dmy(fp):''}. Tu primer día es el ${fmtE(ini)} a las ${d.ihora}; te recibe ${uname(userOf(d.ipor))} en ${d.ilugar.trim()}. Confirma que los datos son correctos.`;
        if(d.ipor!==D.session)notify(d.ipor,`Recibirás a ${uname(c)} en su primer día: ${fmtE(ini)} a las ${d.ihora} (${TIPOV[data.tipo]}).`,'einicio');
        act(v.empresaId,`${w?'Corrigió':'Registró'} la contratación de ${uname(c)} (${TIPOV[data.tipo]})`);notify(c.id,txt,'cinicio');mail(c.email,'Confirma tu registro laboral · Empleo ULEAM',esc(txt));save();App.render();UI.toast(w?'Datos corregidos. El candidato debe confirmarlos de nuevo.':'Contratación registrada. El candidato confirmará los datos.')}});
    setTimeout(()=>{App.hireDur(Fm.data.wdur);App.hireTipo(Fm.data.wtipo)},20)},
  hireDur(v){const g=document.getElementById('wg-fin');if(!g)return;g.style.visibility=v==='otro'?'':'hidden';document.getElementById('wfin').dataset.req=v==='otro'?'1':'0';Fm.show('wfin','');App.hireSum()},
  hireTipo(v){const g=document.getElementById('wg-h');if(!g)return;const on=v==='pasantia'||v==='practicas';g.style.visibility=on?'':'hidden';Fm.show('whoras','');if(!on){Fm.data.whoras='';document.getElementById('whoras').value=''}App.hireSum()},
  hireSum(){const s=document.getElementById('wsum'),d=Fm.data;if(!s)return;const ini=fromDmy(d.winicio||'');if(!ini||!d.wdur){s.textContent='';return}const i=iso(ini);
    s.innerHTML=d.wdur==='indef'?`Contrato indefinido desde el ${fLong(i)}.`:d.wdur==='otro'?'':`Termina el <b>${fLong(addM(i,+d.wdur))}</b> (${d.wdur} meses).`},
  jobConf(wid,ok){const w=D.empleos.find(x=>x.id===wid),e=empOf(w.empresaId),u=me();
    if(ok){w.conf=true;w.confF=iso(t0());empNotify(e.id,`${uname(u)} confirmó su registro laboral (${TIPOV[w.tipo]}).`,'einicio','ats');save();App.render();UI.toast('Confirmado. Ya aparece en tu perfil y en tu hoja de vida.');return}
    Fm.init({jobs:''});UI.modal({title:'¿Qué no coincide?',ok:'Enviar a la empresa',body:`<p class="muted small" style="margin-bottom:12px">${esc(e.comercial)} corregirá el registro y te pedirá confirmarlo otra vez.</p>${fld({id:'jobs',label:'Explica qué hay que corregir',req:true,lab:'qué hay que corregir',rows:3,max:250,ds:'data-min="10"',ph:'Ej.: Empecé el 8 de enero, no el 5.'})}`,
      onOk:m=>{if(!Fm.all(m))return false;w.conf=false;w.obs=Fm.data.jobs.trim();empNotify(e.id,`${uname(u)} pidió corregir su registro laboral: “${w.obs}”`,'einicio','ats');save();App.render();UI.toast('Enviado. La empresa corregirá los datos.','info')}})},
  jobEnd(wid){const w=D.empleos.find(x=>x.id===wid),u=userOf(w.userId),pr=['pasantia','practicas'].includes(w.tipo);
    Fm.init({jfin:dmy(w.finPrev&&daysTo(w.finPrev)<=0?w.finPrev:iso(t0())),jres:'',jh:w.horas?String(w.horas):'',jcom:''});
    UI.modal({title:'Registrar fin del período',ok:'Registrar',body:`<p class="muted small" style="margin-bottom:12px">${esc(uname(u))} · ${esc(w.cargo)} · ${TIPOV[w.tipo]} desde el ${dmy(w.inicio)}. Aunque no continúe, el tiempo trabajado queda en su hoja de vida.</p>
      ${fld({id:'jfin',label:'Último día de trabajo',v:'fecha',req:true,lab:'la fecha de fin',fmt:'date',mode:'numeric',max:10,ph:'dd/mm/aaaa'})}
      ${fld({id:'jres',label:'Resultado',req:true,lab:'el resultado',opts:Object.entries(RESV).filter(([k])=>pr||k!=='contratado')})}
      ${pr?fld({id:'jh',label:'Horas cumplidas',v:'int',lab:'las horas',mode:'numeric',fmt:'num',max:4,ds:'data-min="1" data-max="2000"'}):''}
      ${fld({id:'jcom',label:'Comentario para la constancia',rows:2,max:160,ph:'Ej.: Destacó por su responsabilidad.'})}`,
      onOk:m=>{if(!Fm.all(m))return false;const d=Fm.data,f=iso(fromDmy(d.jfin));if(f<w.inicio){Fm.show('jfin','Debe ser posterior al inicio ('+dmy(w.inicio)+').');return false}
        act(w.empresaId,`Registró el fin del período de ${uname(u)} (${RESV[d.jres]})`);Object.assign(w,{estado:'finalizado',fin:f,resultado:d.jres,coment:(d.jcom||'').trim(),...(pr&&d.jh?{horas:+d.jh}:{})});
        notify(u.id,`${empOf(w.empresaId).comercial} registró el fin de tu ${TIPOV[w.tipo].toLowerCase()} (${dmy(w.inicio)} – ${dmy(f)}). Ya puedes descargar tu constancia.`,'cinicio');save();App.render();
        if(d.jres==='contratado'){UI.toast('Período cerrado. Ahora registra la contratación.');setTimeout(()=>App.hire(w.pid,null,w.id),300)}else UI.toast('Período cerrado. Queda en su hoja de vida.')}})},
  constancia(wid){const w=D.empleos.find(x=>x.id===wid),u=userOf(w.userId),e=empOf(w.empresaId);
    if(!w.conf){UI.toast('La constancia se habilita cuando el candidato confirma los datos.','info');return}
    if(!window.jspdf){UI.toast('No se pudo cargar el generador de PDF.','err');return}
    act(w.empresaId,`Emitió ${constName(w).split(' · ')[0].toLowerCase()} de ${uname(u)}`);save();try{constDoc(w).save(`Constancia-${u.apellidos.split(' ')[0]}-${e.comercial.replace(/[^\wáéíóúñ]/gi,'')}.pdf`);UI.toast('Constancia descargada en PDF')}catch(_){UI.toast('Tu navegador bloqueó la descarga','err')}},
  /* Vista previa de un certificado del perfil o de una constancia de la plataforma */
  async verCert(cid,uid_){const u=userOf(uid_||D.session),c=(D.perfiles[u.id].certificados||[]).find(x=>x.id===cid);const f=await certBytes(c,u);
    if(!f){UI.toast('El archivo original no está en este navegador.','info');return}App._prev(c.nombre,f,c.file.name,c.file.gen?cursoHTML(c,u):null)},
  verConst(wid){const w=D.empleos.find(x=>x.id===wid);if(w.estado!=='finalizado'){UI.toast('El certificado se emite cuando termina el período.','info');return}if(!w.conf){UI.toast('Disponible cuando se confirmen los datos.','info');return}App._prev(constName(w),{type:'application/pdf',buf:constDoc(w).output('arraybuffer')},'constancia.pdf',constHTML(w))},
  _prev(t,f,name,html){const url=URL.createObjectURL(new Blob([f.buf],{type:f.type})),img=/^image\//.test(f.type);
    UI.modal({title:esc(t),wide:true,noOk:true,body:`${html?`<div class="prevw">${html}</div>`:img?`<img src="${url}" alt="${esc(t)}" style="max-width:100%;max-height:70vh;display:block;margin:auto;border:1px solid var(--line)">`:`<iframe class="pdfv" src="${url}#view=FitH" title="${esc(t)}"></iframe><p class="small muted" style="margin-top:6px">Si no ves la vista previa en tu navegador, descárgalo.</p>`}<div class="row" style="margin-top:10px;justify-content:flex-end"><a class="btn btn-sec btn-sm" href="${url}" download="${esc(name)}">${ic('down')} Descargar</a></div>`})},
  /* Observaciones internas de una postulación (no las ve el candidato) */
  note2(pid){const p=D.postulaciones.find(x=>x.id===pid),i=document.getElementById('obs'),t=i.value.trim();if(t.length<3){UI.toast('Escribe la observación.','err');return}
    (p.obs=p.obs||[]).push({by:D.session,t,f:iso(t0())});act(vacOf(p.vacanteId).empresaId,`Observación en la postulación de ${uname(userOf(p.userId))}`);save();App.render();UI.toast('Observación guardada')},
  /* Resultado y evaluación de la entrevista */
  entEval(pid){const p=D.postulaciones.find(x=>x.id===pid),n=p.ent,c=userOf(p.userId),ev=n.eval||{};Fm.init({eres:ev.res||'',epts:ev.pts?String(ev.pts):'',ecom:ev.com||''});
    UI.modal({title:'Resultado de la entrevista',ok:'Guardar evaluación',body:`<p class="muted small" style="margin-bottom:12px">${esc(uname(c))} · ${esc(vacOf(p.vacanteId).titulo)} · ${dmy(n.fecha)} ${n.hora}. Es interno: el candidato no lo ve.</p>
      ${fld({id:'eres',label:'Resultado',req:true,lab:'el resultado',opts:Object.entries(EVR).map(([k,v])=>[k,v[1]])})}${fld({id:'epts',label:'Valoración general',req:true,lab:'la valoración',opts:[['5','5 · Excelente'],['4','4 · Muy bueno'],['3','3 · Adecuado'],['2','2 · Insuficiente'],['1','1 · No cumple']]})}${fld({id:'ecom',label:'Observaciones de la entrevista',rows:3,max:400,req:true,lab:'las observaciones',ds:'data-min="10"'})}`,
      onOk:m=>{if(!Fm.all(m))return false;n.eval={res:Fm.data.eres,pts:+Fm.data.epts,com:Fm.data.ecom.trim(),por:D.session,f:iso(t0())};n.log.push({t:'Entrevista evaluada: '+EVR[n.eval.res][1],f:iso(t0())});
        act(vacOf(p.vacanteId).empresaId,`Evaluó la entrevista de ${uname(c)}: ${EVR[n.eval.res][1]}`);save();App.render();UI.toast('Evaluación guardada')}})},
  ingOk(wid){const w=D.empleos.find(x=>x.id===wid),u=me();w.ing.ok=true;notify(w.ing.por,`${uname(u)} confirmó que asistirá a su primer día (${dmy(w.inicio)} ${w.ing.hora}).`,'einicio');save();App.render();UI.toast('¡Listo! La empresa sabe que asistirás.','ok',{label:'Calendario',fn:()=>App.ingIcs(wid)})},
  ingIcs(wid){const w=D.empleos.find(x=>x.id===wid),e=empOf(w.empresaId),d=w.inicio.replace(/-/g,''),h=w.ing.hora.replace(':','');
    const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Empleo ULEAM//ES','BEGIN:VEVENT','UID:'+w.id+'-ingreso@empleo-uleam','DTSTART:'+d+'T'+h+'00','DTEND:'+d+'T'+String(+w.ing.hora.slice(0,2)+1).padStart(2,'0')+w.ing.hora.slice(3)+'00','SUMMARY:Primer día · '+w.cargo+' ('+e.comercial+')','LOCATION:'+w.ing.lugar,'DESCRIPTION:Te recibe '+uname(userOf(w.ing.por))+'. '+(w.ing.msg||''),'END:VEVENT','END:VCALENDAR'].join('\r\n');
    try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='primer-dia.ics';a.click();UI.toast('Evento descargado para tu calendario')}catch(_){UI.toast('No se pudo descargar','err')}},
  /* Banco de talento */
  poolInv(uid_){const e=myEmp(),u=userOf(uid_),vs=D.vacantes.filter(v=>v.empresaId===e.id&&v.estado==='publicada'&&daysTo(v.cierre)>=0&&!D.postulaciones.some(p=>p.vacanteId===v.id&&p.userId===uid_)&&!(D.invs||[]).some(i=>i.vacanteId===v.id&&i.userId===uid_));
    if(!vs.length){UI.toast('No tienes vacantes publicadas a las que esta persona no haya postulado o sido invitada.','info');return}
    Fm.init({ivac:vs.length===1?vs[0].id:'',imsg:`Hola ${u.nombres.split(' ')[0]}, en ${e.comercial} recordamos tu postulación anterior. ¿Sigues disponible para esta vacante?`});
    UI.modal({title:'¿Sigues disponible?',ok:'Enviar invitación',body:`<p class="muted small" style="margin-bottom:12px">${esc(uname(u))} recibirá la invitación y podrá responder con un clic. Si acepta, quedará postulado/a.</p>
      ${fld({id:'ivac',label:'Vacante',req:true,lab:'la vacante',opts:vs.map(v=>[v.id,v.titulo+' · cierra '+dmy(v.cierre)])})}${fld({id:'imsg',label:'Mensaje',req:true,lab:'el mensaje',rows:3,max:300})}`,
      onOk:m=>{if(!Fm.all(m))return false;const v=vacOf(Fm.data.ivac);(D.invs=D.invs||[]).push({id:uid('i'),userId:uid_,empresaId:e.id,vacanteId:v.id,msg:Fm.data.imsg.trim(),f:iso(t0()),por:D.session,estado:'pendiente'});
        notify(uid_,`${e.comercial} te pregunta si sigues disponible para “${v.titulo}”.`,'cinicio');mail(u.email,`¿Sigues disponible? · ${e.comercial}`,esc(Fm.data.imsg.trim()));save();App.render();UI.toast('Invitación enviada')}})},
  invResp(id,yes){const i=D.invs.find(x=>x.id===id),v=vacOf(i.vacanteId),e=empOf(i.empresaId),u=me();
    if(!yes){i.estado='no';i.rf=iso(t0());empNotify(e.id,`${uname(u)} no está disponible por ahora para “${v.titulo}”.`,'banco','ats');save();App.render();UI.toast('Respondimos a la empresa. Gracias.','info');return}
    if(v.estado!=='publicada'||daysTo(v.cierre)<0){UI.toast('Esta vacante ya cerró.','err');i.estado='no';save();App.render();return}
    const pr=prog(u.id);if(pr.pct<60){UI.toast(`Completa tu perfil al 60 % para postular (vas en ${pr.pct} %).`,'err',{label:'Completar',fn:()=>App.nav('perfil')});return}
    UI.modal({title:'¿Postular a esta vacante?',ok:'Sí, postular',body:`<b>${esc(v.titulo)}</b> · ${esc(e.comercial)}. Se enviará tu hoja de vida estandarizada.`,
      onOk:()=>{i.estado='si';i.rf=iso(t0());D.postulaciones.push({id:uid('p'),vacanteId:v.id,userId:u.id,estado:'recibida',fecha:iso(t0()),carta:'Respondí a la invitación de la empresa: sigo disponible.',pool:true,inv:i.id,hist:[{e:'recibida',f:iso(t0())}]});
        empNotify(e.id,`${uname(u)} aceptó tu invitación y postuló a “${v.titulo}”.`,'epost','ats');save();App.render();UI.toast('¡Listo! Postulaste a la vacante.')}})},
  poolOff(empId){const e=empOf(empId);UI.modal({title:'¿Retirar el permiso?',ok:'Retirar permiso',danger:true,body:`${esc(e.comercial)} ya no podrá contactarte para futuras vacantes. Tus postulaciones actuales no cambian.`,
    onOk:()=>{D.postulaciones.filter(p=>p.userId===D.session&&vacOf(p.vacanteId)?.empresaId===empId).forEach(p=>p.pool=false);save();App.render();UI.toast('Permiso retirado','info')}})},
  /* Fotos de perfil y logo */
  photo(kind){const u=me(),e=kind==='emp'?myEmp():null,cur=e?e.foto:u.foto;let nf=cur||null;
    const prev=()=>e?(nf?`<img class="logo" src="${nf}" alt="" style="width:120px;height:120px">`:logo(e,120)):(nf?`<img class="avatar av-img" src="${nf}" alt="" style="width:120px;height:120px">`:avatar(u,120));
    UI.modal({title:e?'Logo de la empresa':'Foto de perfil',ok:'Guardar',body:`<div class="ph-ed"><div id="phv">${prev()}</div><div>
      <p class="small muted" style="margin-bottom:10px">${e?'Se muestra en tus vacantes, en tu ficha y en las constancias que emitas.':u.rol==='candidato'?'La ven las empresas a las que postulas y aparece en tu hoja de vida. La coincidencia asistida no la usa.':'La ven las personas con las que gestionas procesos en la plataforma.'} JPG o PNG, máximo 2 MB. La recortamos en cuadrado.</p>
      <div class="row"><input type="file" id="phf" accept="image/jpeg,image/png" class="sr" onchange="App._ph(this)"><label for="phf" class="btn btn-sec btn-sm" tabindex="0" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click()}">${ic('up')} Elegir imagen</label><button type="button" class="lnk" style="color:var(--rojo-osc)" onclick="App._phx()">Quitar</button></div><span class="err-msg" id="e-phf" role="alert"></span></div></div>`,
      onOk:()=>{if(e)e.foto=nf;else u.foto=nf;save();App.render();UI.toast(nf?(e?'Logo actualizado':'Foto actualizada'):'Imagen quitada')}});
    App._ph=async el=>{const f=el.files[0];el.value='';if(!f)return;const er=document.getElementById('e-phf');er.innerHTML='';
      if(!/\.(jpe?g|png)$/i.test(f.name)){er.innerHTML=ic('alert')+`<span>“${esc(f.name)}” no es JPG ni PNG.</span>`;return}if(f.size>2*1048576){er.innerHTML=ic('alert')+'<span>La imagen pesa más de 2 MB. Comprímela e inténtalo de nuevo.</span>';return}
      try{nf=await squarePhoto(f);document.getElementById('phv').innerHTML=prev()}catch(_){er.innerHTML=ic('alert')+'<span>No pudimos leer la imagen. Prueba con otra.</span>'}};
    App._phx=()=>{nf=null;document.getElementById('phv').innerHTML=prev()}},
  /* Recordatorios de entrevistas: un día antes y el mismo día (una sola vez cada uno). */
  reminders(){let ch=false;D.postulaciones.forEach(p=>{const n=p.ent;if(!n||!['pendiente','confirmada'].includes(n.estado)||p.estado!=='entrevista')return;const d=daysTo(n.fecha),v=vacOf(p.vacanteId),c=userOf(p.userId);
    [[1,'r1','mañana'],[0,'r0','hoy']].forEach(([k,f,t])=>{if(d===k&&!n[f]){n[f]=1;ch=true;notify(c.id,`Recordatorio: tu entrevista para “${v.titulo}” es ${t} a las ${n.hora}${n.mod==='virtual'?' (virtual)':' en '+n.lugar}.`,'postulaciones');
      const iv=n.por||(titOf(v.empresaId)||{}).id;if(iv)notify(iv,`Recordatorio: entrevista con ${uname(c)} ${t} a las ${n.hora} (${v.titulo}).`,'epost')}})});if(ch)save()}
};
