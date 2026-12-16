/* ==================================================================
   Empleo ULEAM · Interfaz común: avisos, ventanas, navegación y encabezado
   Responsable: Integrante 1
   Componentes compartidos por todas las pantallas.
   ================================================================== */

/* =================== UI =================== */
const UI={
  toast(msg,type='ok',act){const z=document.getElementById('toasts');const t=document.createElement('div');t.className='toast '+type;t.setAttribute('role','status');
    t.innerHTML=`<span class="ti">${ic(type==='err'?'alert':type==='info'?'info':'check')}</span><span>${esc(msg)}</span>`;
    if(act){const b=document.createElement('button');b.type='button';b.textContent=act.label;b.onclick=()=>{act.fn();t.remove()};t.appendChild(b)}
    z.appendChild(t);while(z.children.length>3)z.firstChild.remove();setTimeout(()=>t.remove(),act?7000:4200)},
  modal({title,body,ok='Confirmar',cancel='Cancelar',danger=false,onOk,wide=false,noOk=false}){
    const L=document.getElementById('layer');const last=document.activeElement;
    L.innerHTML=`<div class="ov" data-c><div class="modal ${wide?'wide':''}" role="dialog" aria-modal="true" aria-labelledby="mt">
      <button type="button" class="mx" aria-label="Cerrar" data-x>${ic('x')}</button><h2 id="mt">${title}</h2><div id="mb">${body}</div>
      <div class="macts"><button type="button" class="btn btn-sec" data-x>${noOk?'Cerrar':cancel}</button>${noOk?'':`<button type="button" class="btn ${danger?'btn-dans':'btn-pri'}" data-ok>${ok}</button>`}</div></div></div>`;
    const close=()=>{L.innerHTML='';last&&last.focus&&last.focus()};UI._close=close;
    L.querySelectorAll('[data-x]').forEach(b=>b.onclick=close);
    L.querySelector('.ov').addEventListener('mousedown',e=>{if(e.target.hasAttribute('data-c'))close()});
    const okb=L.querySelector('[data-ok]');if(okb)okb.onclick=()=>{if(onOk&&onOk(L.querySelector('.modal'))===false)return;close()};
    setTimeout(()=>{const f=L.querySelector('#mb input:not([type=file]),#mb select,#mb textarea');(f||okb||L.querySelector('[data-x]')).focus()},40);
  },
  drawer(title,html){const L=document.getElementById('layer');const last=document.activeElement;
    L.innerHTML=`<div class="ov" data-c style="justify-content:flex-end;align-items:stretch;padding:0"></div><aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="dt"><div class="dh"><h2 id="dt">${title}</h2><button type="button" class="mx" style="float:none;margin:0" aria-label="Cerrar" data-x>${ic('x')}</button></div><div class="db">${html}</div></aside>`;
    const close=()=>{L.innerHTML='';last&&last.focus&&last.focus()};UI._close=close;
    L.querySelector('[data-x]').onclick=close;L.querySelector('.ov').onclick=close;setTimeout(()=>L.querySelector('[data-x]').focus(),40)},
  close(){document.getElementById('layer').innerHTML=''},
  peek(id,b){const i=document.getElementById(id);const s=i.type==='password';i.type=s?'text':'password';b.innerHTML=ic(s?'eyeoff':'eye');b.setAttribute('aria-label',s?'Ocultar contraseña':'Mostrar contraseña');b.setAttribute('aria-pressed',s)},
  toggleH(){document.body.classList.toggle('show-h');if(document.body.classList.contains('show-h'))UI.drawer('Criterios de evaluación','<p class="muted small" style="margin-bottom:6px">Cierra este panel para ver las etiquetas H# sobre la interfaz.</p>'+HEUR.map((h,i)=>`<div class="hi"><b class="n">H${i+1}</b><div><b>${h[0]}</b><p>${h[1]}</p></div></div>`).join(''));renderTop()},
  legal(k){
    const priv=`<div class="legal"><p class="small"><b>Versión ${LEGAL_V}</b> · Conforme a la Ley Orgánica de Protección de Datos Personales (LOPDP) del Ecuador.</p>
      <h3>¿Quién trata tus datos?</h3><p>La Universidad Laica Eloy Alfaro de Manabí, a través de su unidad responsable de la plataforma de empleo.</p>
      <h3>¿Para qué?</h3><p>Para crear tu cuenta, mostrar tu perfil y hoja de vida a las empresas a las que postulas, gestionar procesos de selección y generar estadísticas anónimas por carrera.</p>
      <h3>Base legal</h3><p>Tu consentimiento libre, específico, informado e inequívoco, que puedes retirar en cualquier momento.</p>
      <h3>Tus derechos</h3><ul><li>Acceso, rectificación y actualización.</li><li>Eliminación y oposición.</li><li>Portabilidad y suspensión del tratamiento.</li></ul>
      <h3>Coincidencia asistida</h3><p>La coincidencia es solo una ayuda: compara competencias, carrera y ubicación. No usa edad, sexo, género, etnia, estado civil, discapacidad, religión ni fotografía, y nunca decide por la empresa.</p>
      <h3>Tu foto de perfil</h3><p>Es opcional. Solo la ven las empresas a las que postulas (no pueden buscar perfiles por su cuenta) y aparece en tu hoja de vida. La coincidencia asistida no la usa para ordenar ni decidir.</p>
      <h3>Banco de talento</h3><p>Al postular puedes permitir, de forma opcional, que esa empresa te contacte para futuras vacantes. Lo retiras cuando quieras desde Mi perfil › Mis consentimientos.</p>
      <h3>Registro laboral</h3><p>Si una empresa te contrata por la plataforma, registra el tipo de vínculo y las fechas. Tú confirmas que son correctos antes de que aparezcan en tu hoja de vida y en tus constancias.</p>
      <h3>Conservación</h3><p>Mientras tu cuenta esté activa o hasta que solicites su eliminación.</p></div>`;
    const ter=`<div class="legal"><p class="small"><b>Versión ${LEGAL_V}</b> · Términos y condiciones de uso de Empleo ULEAM.</p>
      <h3>Fotos y logotipos</h3><p>Las imágenes que subas deben ser tuyas o de tu empresa, sin contenido ofensivo. Tu foto se muestra a las empresas a las que postulas.</p>
      <h3>Constancias</h3><p>Las constancias se generan con los datos que registra la empresa y confirma la persona. La empresa responde por la veracidad de lo registrado.</p>
      <h3>Uso de la plataforma</h3><p>Los servicios básicos son gratuitos para estudiantes y graduados de la ULEAM. Te comprometes a registrar información veraz.</p>
      <h3>Empresas</h3><p>Las empresas solo pueden publicar vacantes después de que la universidad verifique sus datos y documentos (máximo 48 horas laborables).</p>
      <h3>Conducta</h3><p>Se prohíben ofertas discriminatorias, engañosas o que soliciten pagos a los candidatos. La administración puede moderar y retirar contenido.</p></div>`;
    UI.modal({title:k==='priv'?'Política de privacidad':'Términos y condiciones',body:k==='priv'?priv:ter,noOk:true,wide:true});
  },
  help(){
    const r=me()?.rol;
    const F={candidato:[['¿Cómo postulo?','Abre una vacante y toca “Postular”. Se envía tu hoja de vida estandarizada. Necesitas tener tu perfil completo al menos en 60 %.'],['¿Dónde veo cómo va mi proceso?','En “Postulaciones” verás las etapas: Recibida, En revisión, Entrevista y Oferta. También te llegará una notificación con cada cambio.'],['¿Qué es la coincidencia?','Una ayuda que compara tus competencias, carrera y ubicación con la vacante. No decide nada: la empresa revisa cada postulación. Puedes desactivarla en tu perfil.'],['¿Cómo descargo mi hoja de vida?','En “Mi perfil” toca “Ver hoja de vida” y luego “Descargar PDF”.']],
      empresa:[['¿Cómo agrego a alguien de mi equipo?','Solo el representante puede hacerlo, en Equipo › Agregar colaborador. Eliges qué puede hacer (crear vacantes, revisar postulantes, agendar entrevistas); la ULEAM verifica a la persona y ella activa su cuenta con su propia contraseña.'],['¿Quién aprueba las vacantes de mi equipo?','Las vacantes que crea un colaborador llegan primero al representante. Si las aprueba, pasan a la ULEAM para su revisión y publicación.'],['¿Por qué no puedo publicar vacantes?','Primero verificamos tu empresa. El estado pasa de Pendiente a Aprobada en máximo 48 horas laborables.'],['Me rechazaron, ¿qué hago?','Verás el motivo en tu inicio. Corrige los datos o documentos y vuelve a enviar.'],['¿Cómo cambio el estado de un candidato?','Entra a la vacante y usa el selector de estado de cada postulante. Puedes deshacer el cambio.']],
      admin:[['¿Puedo tener un equipo?','Sí. El administrador principal agrega moderadores en Equipo y elige qué pueden hacer: verificar empresas y colaboradores, moderar vacantes o consultar usuarios. Cada decisión queda registrada con su nombre.'],['¿Qué reviso de una empresa?','Que el RUC sea válido, que los documentos correspondan a la empresa y que la actividad sea lícita.'],['¿Por qué debo escribir un motivo al rechazar?','Para que la empresa sepa qué corregir; es obligatorio.']]}[r]||
      [['¿Quién puede usar la plataforma?','Estudiantes y graduados de la ULEAM (gratis) y empresas verificadas.'],['¿Hay cuentas de prueba?','Sí, en la pantalla “Entrar” puedes usar una cuenta de prueba por rol.']];
    UI.drawer('Ayuda',F.map(f=>`<details class="faq"><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')+
      `<h3 style="margin:18px 0 6px">Atajos</h3><p class="muted small"><b>/</b> buscar vacantes · <b>Esc</b> cerrar ventanas</p>
       <h3 style="margin:18px 0 6px">Documentos</h3><div class="row"><button class="btn btn-sec btn-sm" type="button" onclick="UI.legal('priv')">Privacidad</button><button class="btn btn-sec btn-sm" type="button" onclick="UI.legal('ter')">Términos</button></div>
       ${document.body.classList.contains('sustentacion')?`<h3 style="margin:18px 0 6px">Evaluación</h3><button class="btn btn-sec btn-block" type="button" onclick="UI.close();UI.toggleH()">${ic('layers')} ${document.body.classList.contains('show-h')?'Ocultar':'Mostrar'} criterios de evaluación</button>`:''}
       ${document.body.classList.contains('sustentacion')?`<h3 style="margin:18px 0 6px">Datos de demostración</h3><p class="muted small" style="margin-bottom:8px">Todos los datos son ficticios. Puedes volver al estado inicial.</p><button class="btn btn-dan btn-block" type="button" onclick="App.reset()">Restaurar datos iniciales</button>`:''}`)
  },
  notifs(){const u=me();const list=D.notifs.filter(n=>n.userId===u.id);
    UI.drawer('Notificaciones',list.length?list.map(n=>`<div class="notif ${n.leido?'':'new'}"><span style="color:var(--az-600)">${ic('bell')}</span><div style="flex:1"><p style="font-size:14px">${esc(n.txt)}</p><p class="muted small">${ago(n.f)}</p>${n.go?`<button type="button" class="lnk" onclick="UI.close();App.nav('${n.go}')">Ver ${ic('chevR')}</button>`:''}</div></div>`).join(''):empty('bell','Sin notificaciones','Aquí verás los cambios en tus procesos.'));
    list.forEach(n=>n.leido=true);save();renderTop()},
  inbox(addr){const l=D.correos.filter(c=>c.to===addr);
    UI.drawer('Bandeja de correo',`<p class="muted small" style="margin-bottom:10px">Simulación de la bandeja de <b>${esc(addr)}</b>. En producción llegaría a tu correo real.</p>`+(l.length?l.map(c=>`<div class="mail"><p class="small muted">${esc(c.f)}</p><b>${esc(c.asunto)}</b><div style="margin-top:6px;font-size:14px">${c.cuerpo}</div></div>`).join(''):'<p class="muted">No hay correos.</p>'))}
};
function empty(icon,t,txt,btn){return `<div class="empty" data-h="9"><div class="big">${ic(icon)}</div><h3>${t}</h3><p>${txt}</p>${btn||''}</div>`}
const logo=(e,s)=>e.foto?`<img class="logo" src="${e.foto}" alt="" ${s?`style="width:${s}px;height:${s}px"`:''}>`:`<span class="logo logo-n" style="--lc:${e.color||'#005588'};${s?`width:${s}px;height:${s}px;font-size:${s/3}px`:''}" aria-hidden="true">${ic({'Tecnología':'code','Salud':'med','Pesca y alimentos':'fish','Construcción':'build'}[e.sector]||'build')}</span>`;

/* ---------- Perfil: avance y coincidencia ---------- */
function prog(uid_){
  const p=D.perfiles[uid_]||{},u=userOf(uid_);
  const it=[['Datos de contacto',!!(u.celular&&p.ciudad),'datos'],['Formación',!!(p.carrera&&p.inicio),'form'],['Resumen profesional',(p.resumen||'').length>=60,'res'],['3 competencias o más',(p.competencias||[]).length>=3,'comp'],['Experiencia o proyecto',(p.experiencia||[]).length>=1,'exp'],['Idiomas',(p.idiomas||[]).length>=1,'idi'],['Un certificado',(p.certificados||[]).length>=1,'cert']];
  const done=it.filter(x=>x[1]).length;return {pct:Math.round(done/it.length*100),items:it,next:it.find(x=>!x[1])};
}
function aff(v,uid_){
  const p=D.perfiles[uid_];if(!p)return null;
  const mine=(p.competencias||[]).map(c=>norm(c.n));
  const hit=v.competencias.filter(c=>mine.includes(norm(c))),miss=v.competencias.filter(c=>!mine.includes(norm(c)));
  const carr=!v.carreras.length||v.carreras.includes(p.carrera);const ub=v.modalidad==='remota'||norm(v.ciudad)===norm(p.ciudad);
  const s=(v.competencias.length?hit.length/v.competencias.length*70:0)+(carr?20:0)+(ub?10:0);
  return {s:Math.round(s),hit,miss,carr,ub};
}
const AFF_TIP='Coincidencia con tu perfil: competencias (70 %), carrera (20 %) y ubicación (10 %). Solo orienta; una persona revisa cada postulación.';
const affBadge=(a,tip)=>a?`<span class="aff" data-tip="${tip||AFF_TIP}"><span class="r" style="--p:${a.s}"></span>${a.s} %<span class="aff-l"> coincidencia</span></span>`:'';
function affWhy(a,v){return `<div class="alert" data-h="10"><span>${ic('spark')}</span><div><b>¿Por qué ${a.s}% de coincidencia?</b>
  <ul style="margin:6px 0;padding-left:18px;font-size:13.5px"><li>Competencias: coinciden ${a.hit.length} de ${v.competencias.length} (aporta hasta 70 %).</li><li>Carrera ${a.carr?'entre las solicitadas':'no está entre las solicitadas'} (20 %).</li><li>Ubicación o modalidad ${a.ub?'compatible':'no compatible'} (10 %).</li></ul>
  <p class="small">Es una sugerencia para orientarte, <b>no decide</b>: una persona de la empresa revisa cada postulación. No usamos edad, sexo, etnia, estado civil, discapacidad ni fotografía.</p></div></div>`}
const myPost=vid=>D.postulaciones.find(p=>p.vacanteId===vid&&p.userId===D.session&&p.estado!=='retirada');

/* =================== NAVEGACIÓN =================== */
function navItems(){
  const r=me()?.rol;
  if(r==='candidato')return [['cinicio','Inicio','home'],['vacantes','Vacantes','search'],['empresas','Empresas','build'],['postulaciones','Postulaciones','list'],['perfil','Mi perfil','user']];
  if(r==='empresa')return [['einicio','Inicio','home'],['evacantes','Vacantes','brief','vac'],['epost','Postulantes','users','ats'],['empresa','Mi empresa','build'],['eequipo','Equipo','team','tit']].filter(x=>!x[3]||can(x[3]));
  if(r==='admin')return [['tablero','Tablero','chart'],['aempresas','Empresas','build','emp'],['avacantes','Vacantes','brief','vac'],['usuarios','Usuarios','users','usr'],['aequipo','Equipo','team','prin']].filter(x=>!x[3]||(x[3]==='prin'?isPrin(me()):can(x[3])));
  return [['landing','Inicio','home'],['vacantes','Vacantes','search'],['login','Entrar','user']];
}
/* Pantallas que exigen un permiso del equipo (tit = solo representante; prin = solo admin principal). */
const NEED={empresa:{evacantes:'vac',vform:'vac',epost:'ats',ats:'ats',cand:'ats',banco:'ats',eequipo:'tit',eform:'tit'},admin:{aempresas:'emp',aempdet:'emp',avacantes:'vac',usuarios:'usr',aequipo:'prin'}};
function allowed(view){const u=me();if(!u)return true;const k=(NEED[u.rol]||{})[view];if(!k)return true;return k==='prin'?isPrin(u):k==='tit'?isTit(u):can(k)}
const DETAIL={banco:'Banco de talento',cand:'Postulante',vdetalle:'Detalle de vacante',ats:'Postulantes',vform:'Vacante',hv:'Hoja de vida',eform:'Registro de empresa',aempdet:'Ficha de empresa'};
const ROLE={candidato:'Candidato',empresa:'Empresa',admin:'Administración'};
const brandHTML=()=>`<button class="brand" type="button" onclick="App.home()" aria-label="Empleo ULEAM, ir al inicio" data-h="4"><span class="mark" role="img" aria-label="Logo ULEAM"></span><span><b>Empleo ULEAM</b><small>Plataforma Integral de Empleo</small></span></button>`;
function renderTop(){
  const u=me(),items=navItems();const cur=DETAIL[V.view]?(V.prev[0]?.view||''):V.view;
  document.body.classList.toggle('authed',!!u);
  const pe=D.empresas.filter(e=>e.estado==='pendiente').length+pendColabs().length,pv=D.vacantes.filter(v=>v.estado==='revision').length;
  const myE=u&&u.empresaId,newP=myE?D.postulaciones.filter(p=>p.estado==='recibida'&&vacOf(p.vacanteId)?.empresaId===myE).length:0;
  const pa=myE&&isTit(u)?D.vacantes.filter(v=>v.empresaId===myE&&v.estado==='aprobacion').length:0;
  const cnt=v=>v==='aempresas'?pe:v==='avacantes'?pv:v==='epost'?newP:v==='evacantes'?pa:0;
  const nn=u?D.notifs.filter(n=>n.userId===u.id&&!n.leido).length:0;const hOn=document.body.classList.contains('show-h');
  const ini=u?esc((u.nombres[0]+(u.apellidos||' ')[0]).toUpperCase()):'';
  const page=DETAIL[V.view]||(items.find(i=>i[0]===V.view)||[])[1]||'';
  const bell=u?`<button type="button" class="ibtn" onclick="UI.notifs()" aria-label="Notificaciones${nn?', '+nn+' nuevas':''}" data-h="1">${ic('bell')}${nn?`<span class="dotn">${nn}</span>`:''}</button>`:'';
  if(u){
    const sc=document.body.classList.contains('side-c');
    document.getElementById('side').innerHTML=`<div class="side-brand">${brandHTML()}<button type="button" class="ibtn side-tg" onclick="App.toggleSide()" aria-expanded="${!sc}" aria-controls="side" aria-label="${sc?'Expandir menú lateral':'Contraer menú lateral'}" title="${sc?'Expandir menú':'Contraer menú'}" data-h="3,7">${ic(sc?'sideOpen':'sideClose')}</button></div><p class="side-role">${roleLbl(u)}</p>
      <nav class="side-nav" aria-label="Navegación principal">${items.map(([v,l,i],k)=>`<button type="button" class="side-item" title="${l}" onclick="App.nav('${v}')" ${cur===v?'aria-current="page"':''} ${k===0?'data-h="4"':''}>${ic(i)}<span class="sl">${l}</span>${cnt(v)?`<span class="cnt" aria-label="${cnt(v)} pendientes">${cnt(v)}</span>`:''}</button>`).join('')}</nav>
      <div class="side-foot"><button type="button" class="side-item" title="Ayuda" onclick="UI.help()" data-h="10">${ic('help')}<span class="sl">Ayuda</span></button>
      <div class="side-user" id="su"><button type="button" class="su-btn" id="su-btn" onclick="UI.userMenu()" aria-haspopup="menu" aria-expanded="false" aria-controls="su-menu" aria-label="Menú de la cuenta de ${esc(uname(u))}">${u.foto?`<img class="avatar av-img" src="${u.foto}" alt="">`:`<span class="avatar">${ini}</span>`}<div><b>${esc(uname(u))}</b><span>${esc(u.email)}</span></div>${ic('chevD','i su-chev')}</button>
        ${UI.suMenu('su')}</div></div>`;
    document.getElementById('top').innerHTML=`<div class="top-in"><span class="m-only">${brandHTML()}</span>
      <div class="crumb"><span>${roleLbl(u)}</span><span aria-hidden="true">/</span>${(typeof A11Y!=='undefined'&&A11Y.crumbs('top'))||`<b>${esc(page)}</b>`}</div>
      <div class="top-actions">${typeof HS!=='undefined'?HS.html():''}
      <button type="button" class="ibtn m-only" onclick="UI.help()" aria-label="Ayuda">${ic('help')}</button>${bell}
      <span class="side-user su-m m-only" id="sum"><button type="button" class="ibtn" id="sum-btn" onclick="UI.userMenu(undefined,'sum')" aria-haspopup="menu" aria-expanded="false" aria-controls="sum-menu" aria-label="Menú de la cuenta de ${esc(u.nombres)}" style="padding:0 4px">${u.foto?`<img class="avatar av-img" src="${u.foto}" alt="" style="width:32px;height:32px">`:`<span class="avatar" style="width:32px;height:32px">${ini}</span>`}</button>${UI.suMenu('sum')}</span></div></div>`;
    const BN_CORTO={'Postulaciones':'Procesos','Mi perfil':'Perfil','Mi empresa':'Empresa','Postulantes':'Candidatos'};
    document.getElementById('bnav').innerHTML=items.map(([v,l,i],k)=>`<button type="button" onclick="App.nav('${v}')" aria-label="${l}${cnt(v)?', '+cnt(v)+' pendientes':''}" ${cur===v?'aria-current="page"':''}>${ic(i)}${cnt(v)?`<span class="dotn" aria-hidden="true">${cnt(v)}</span>`:''}<span class="bn-l" aria-hidden="true">${l}</span><span class="bn-s" aria-hidden="true">${BN_CORTO[l]||l}</span></button>`).join('');
  } else {
    document.getElementById('side').innerHTML='';document.getElementById('bnav').innerHTML='';
    const pv=V.view;const pn=[['landing','Inicio','home'],['vacantes','Vacantes','brief'],['empresas','Empresas','build']];
    document.getElementById('top').innerHTML=`<div class="top-in pub">${brandHTML()}<span class="pub-sep" aria-hidden="true"></span>
      <nav class="pub-nav" aria-label="Navegación principal">${pn.map(([v,l,i])=>`<button type="button" class="pn ${v==='landing'?'pn-home':''}" onclick="App.nav('${v}')" ${pv===v?'aria-current="page"':''} aria-label="${l}">${ic(i)}<span>${l}</span></button>`).join('')}
      <button type="button" class="pn" onclick="UI.help()" aria-label="Ayuda" data-h="10">${ic('help')}<span>Ayuda</span></button></nav>
      <button type="button" class="btn-acc" onclick="App.nav('login')">${ic('user')}<span>Acceder</span></button></div>`;
  }
  document.getElementById('foot').innerHTML=(!me()&&V.view==='landing'?`<div class="fbar"><div class="fbrand"><span class="mark" aria-hidden="true"></span><div><b>Empleo ULEAM</b><small>Plataforma Integral de Empleo y Centro de Negocios</small></div></div>
    <nav class="flinks" aria-label="Enlaces del sitio"><button type="button" onclick="App.nav('vacantes')">Buscar vacantes</button><button type="button" onclick="App.register('candidato')">Crear cuenta</button><button type="button" onclick="App.register('empresa')">Registrar mi empresa</button><button type="button" onclick="App.nav('empresas')">Empresas verificadas</button><button type="button" onclick="UI.help()">Centro de ayuda</button></nav></div>`:'')+`<div class="fcopy"><span>© 2026 Universidad Laica Eloy Alfaro de Manabí</span><span class="fcopy-l"><button type="button" onclick="UI.legal('priv')">Privacidad (LOPDP)</button><button type="button" onclick="UI.legal('ter')">Términos</button></span></div>`;
}

const Vw={};

/* ---------- Menú de la cuenta (tarjeta de usuario del menú lateral) ---------- */
UI.suMenu=r=>`<div class="su-menu" id="${r}-menu" role="menu" aria-label="Cuenta" hidden><button type="button" role="menuitem" onclick="UI.userMenu(false,'${r}');UI.myAccount()">${ic('user')}<span>Mi cuenta</span></button><button type="button" role="menuitem" onclick="UI.userMenu(false,'${r}');UI.help()">${ic('gear')}<span>Configuración</span></button><hr><button type="button" role="menuitem" class="su-out" onclick="UI.userMenu(false,'${r}');App.account()">${ic('logout')}<span>Cerrar sesión</span></button></div>`;
UI.userMenu=function(open,r='su'){const m=document.getElementById(r+'-menu'),b=document.getElementById(r+'-btn');if(!m||!b)return;
  if(open===undefined)open=m.hidden;m.hidden=!open;b.setAttribute('aria-expanded',String(open));document.getElementById(r).classList.toggle('open',open);
  if(r==='su'&&open&&document.body.classList.contains('side-c')){const q=b.getBoundingClientRect();m.style.left=(q.right+8)+'px';m.style.bottom=Math.max(8,innerHeight-q.bottom)+'px'}else{m.style.left='';m.style.bottom=''}
  if(r==='sum'&&open){m.style.top=(b.getBoundingClientRect().bottom+10)+'px'}
  if(open)m.querySelector('[role=menuitem]').focus()};
UI.myAccount=function(){const u=me();if(!u)return;
  if(u.rol==='candidato')return App.nav('perfil');
  if(u.rol==='empresa')return App.nav('empresa');
  UI.modal({title:'Mi cuenta',noOk:true,body:`<dl class="su-dl"><dt>Nombre</dt><dd>${esc(uname(u))}</dd><dt>Correo</dt><dd>${esc(u.email)}</dd><dt>Rol</dt><dd>${esc(roleLbl(u))}</dd></dl>`})};
document.addEventListener('click',e=>{['su','sum'].forEach(r=>{const su=document.getElementById(r);if(su&&su.classList.contains('open')&&!su.contains(e.target))UI.userMenu(false,r)})});
document.addEventListener('keydown',e=>{const su=document.querySelector('.side-user.open');if(!su)return;const r=su.id;
  if(e.key==='Escape'){UI.userMenu(false,r);document.getElementById(r+'-btn').focus();return}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){const it=[...su.querySelectorAll('[role=menuitem]')],i=it.indexOf(document.activeElement);e.preventDefault();it[(i+(e.key==='ArrowDown'?1:-1)+it.length)%it.length].focus()}});
