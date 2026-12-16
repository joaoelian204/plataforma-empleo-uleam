/* ==================================================================
   Empleo ULEAM · Controlador: navegación entre pantallas y acciones de cada flujo
   Responsable: Integrante 1
   Se carga al final: arranca la aplicación.
   ================================================================== */

/* =================== CONTROLADOR =================== */
const SKV=['vacantes','postulaciones','evacantes','epost','tablero','aempresas','avacantes','usuarios','banco','cinicio','einicio'];
const App={
  render(){const u=me();
    const pub=['landing','login','registro','vacantes','vdetalle','empresas'];
    document.body.classList.toggle('sustentacion',new URLSearchParams(location.search).get('sustentacion')==='1');
    if(!u&&!pub.includes(V.view))V.view='landing';
    if(u&&V.view==='landing')V.view=navItems()[0][0];
    setTimeout(()=>{if(V.view!=='landing'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;document.querySelectorAll('[data-count]').forEach(el=>{const n=+el.dataset.count;if(el._c)return;el._c=1;const io=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;io.disconnect();const t0_=performance.now();const f=t=>{const k=Math.min(1,(t-t0_)/900);el.textContent=String(Math.round(n*(1-Math.pow(1-k,3))));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)});io.observe(el)})},60);document.getElementById('main').innerHTML=allowed(V.view)?(Vw[V.view]||Vw.landing)(V.param):empty('shield','No tienes permiso para esta sección','Pídele al representante de tu empresa o al administrador principal que te habilite el permiso.',`<button class="btn btn-pri" type="button" onclick="App.home()">Ir al inicio</button>`);document.body.dataset.rol=(me()||{}).rol||'';
    /* Menos iconos: un botón con texto suficiente no necesita icono (se conservan los de solo icono y la navegación) */
    document.querySelectorAll('main .btn,#layer .btn').forEach(b=>{if(b.classList.contains('keep-ic'))return;const t=b.textContent.replace(/\s+/g,'').length;if(t>2)b.querySelectorAll(':scope>svg.i').forEach(x=>x.remove())});
    document.querySelectorAll('main h2>svg.i,main h3>svg.i,main .lbl>svg.i').forEach(x=>x.remove());
    if(V.view==='vform')drawVF();
    document.body.classList.toggle('authpage',!u&&(V.view==='login'||V.view==='registro'));const L=V.view==='landing'&&!u;document.body.classList.toggle('landing',L);document.body.classList.toggle('solid',L&&window.scrollY>window.innerHeight-80);
    if(L)Car.init();else Car.stop();
    renderTop();
  },
  nav(v){if(v==='epost'&&V.view!=='epost')V.af=AF0();if(v!==V.view){V.uf=V.ef=V.mf=V.vf=V.bf=null;V.flOpen=false}const chg=v!==V.view;V.prev=[];V.tab='';V.view=v;V.param=null;this.render();window.scrollTo(0,0);if(chg&&SKV.includes(v)&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const m=document.getElementById('main');m.classList.add('ld');m.setAttribute('aria-busy','true');clearTimeout(this._ld);this._ld=setTimeout(()=>{m.classList.remove('ld');m.removeAttribute('aria-busy')},380)}document.getElementById('main').focus({preventScroll:true})},
  go(v,p){if((v==='ats'||v==='epost')&&(V.view!==v||V.param!==p))V.af=AF0();V.prev.push({view:V.view,param:V.param,tab:V.tab,y:window.scrollY});V.tab='';V.view=v;V.param=p;this.render();window.scrollTo(0,0);document.getElementById('main').focus({preventScroll:true})},
  back(){const p=V.prev.pop();if(!p)return this.home();V.view=p.view;V.param=p.param;V.tab=p.tab;this.render();window.scrollTo(0,p.y||0)},
  home(){this.nav(navItems()[0][0])},
  account(){const u=me();const P=u.rol==='empresa'?EPERM:u.rol==='admin'?APERM:null,full=isTit(u)||isPrin(u);
    UI.modal({title:'¿Cerrar sesión?',body:`Saldrás de tu cuenta <b>${esc(u.email)}</b>. Podrás volver a entrar cuando quieras.`,ok:ic('logout')+' Cerrar sesión',cancel:'Seguir aquí',danger:true,onOk:()=>{D.session=null;save();Fm.init({});App.nav('landing');UI.toast('Cerraste sesión. ¡Hasta pronto!','info')}})},
  forgot(){Fm.init({femail:Fm.data.lemail||''});UI.modal({title:'Recuperar contraseña',ok:'Enviar enlace',body:`<p class="muted" style="margin-bottom:14px">Escribe el correo de tu cuenta y te enviaremos un enlace para crear una contraseña nueva.</p>${fld({id:'femail',label:'Correo electrónico',v:'email',req:true,lab:'tu correo',type:'email',fmt:'email',max:120})}`,
    onOk:m=>{if(!Fm.all(m))return false;const e=Fm.data.femail.trim().toLowerCase();if(D.users.some(u=>u.email===e)){mail(e,'Recupera tu contraseña · Empleo ULEAM','Recibimos una solicitud para cambiar tu contraseña. Si no fuiste tú, ignora este mensaje.');save()}
      UI.toast('Si el correo está registrado, recibirás un enlace en unos minutos','info',{label:'Ver bandeja',fn:()=>UI.inbox(e)})}})},
  fillDemo(e,p){Fm.data.lemail=e;Fm.data.lpass=p;document.getElementById('lemail').value=e;document.getElementById('lpass').value=p;Fm.show('lemail','');Fm.show('lpass','');document.querySelector('form button[type=submit]').focus()},
  doLogin(){const box=document.getElementById('lerr');box.style.display='none';
    if(!Fm.all(document.querySelector('main form')))return;
    const u=D.users.find(x=>x.email===Fm.data.lemail.trim().toLowerCase());
    if(u&&!u.pass&&['pendiente','porActivar','rechazado'].includes(u.estado)){const org=u.empresaId?esc(empOf(u.empresaId).comercial):'la ULEAM';
      box.innerHTML=ic(u.estado==='rechazado'?'alert':'info')+`<span>${u.estado==='pendiente'?`Tu cuenta la creó ${org} y la ULEAM la está verificando (máximo 48 horas laborables). Te enviaremos un correo para activarla.`:u.estado==='porActivar'?`Tu cuenta ya fue verificada. Te enviamos un correo con el enlace para crear tu contraseña. <button type="button" class="lnk" style="padding:0;min-height:0;display:inline" onclick="UI.inbox('${esc(u.email)}')">Ver correo</button>`:'La ULEAM no pudo verificar tu cuenta. Comunícate con el representante de tu empresa.'}</span>`;box.className='alert '+(u.estado==='rechazado'?'err':'');box.style.display='flex';return}
    box.className='alert err';
    if(!u||u.pass!==Fm.data.lpass){box.innerHTML=ic('alert')+'<span>El correo o la contraseña no coinciden. Revisa que no tengas activadas las mayúsculas, o usa una cuenta de prueba.</span>';box.style.display='flex';document.getElementById('lpass').focus();return}
    if(!u.verificado){D.verify={userId:u.id,email:u.email,code:String(Math.floor(100000+Math.random()*900000))};mail(u.email,'Confirma tu correo · Empleo ULEAM','Confirma tu correo para activar tu cuenta.');save();V.reg={step:3,tipo:u.rol};Fm.init({});this.nav('registro');UI.toast('Verifica tu correo para continuar','info');return}
    if(u.estado==='suspendido'){box.innerHTML=ic('alert')+`<span>Tu acceso está suspendido. Lo desactivó ${u.empresaId?'el representante de '+esc(empOf(u.empresaId).comercial):'el administrador principal'}. Si crees que es un error, comunícate con esa persona.</span>`;box.style.display='flex';return}
    D.session=u.id;this.reminders();save();Fm.init({});this.home();UI.toast(`Bienvenido/a, ${u.nombres.split(' ')[0]}`)},
  /* Activación de cuentas creadas por un representante o por el admin principal: la persona crea su contraseña y da su propio consentimiento (LOPDP). */
  activar(em){Fm.init({aemail:em||Fm.data.lemail||''});
    UI.modal({title:'Activar mi cuenta',ok:'Enviar código',body:`<p class="muted" style="margin-bottom:14px">Si tu empresa o la ULEAM te creó una cuenta y ya fue verificada, escribe tu correo. Te enviaremos un código para que crees tu contraseña.</p>${fld({id:'aemail',label:'Correo electrónico',v:'email',req:true,lab:'tu correo',type:'email',fmt:'email',max:120})}`,
      onOk:m=>{if(!Fm.all(m))return false;const e=Fm.data.aemail.trim().toLowerCase(),u=D.users.find(x=>x.email===e);
        const msg=!u||!u.estado?'No hay una cuenta por activar con este correo. Revisa que esté bien escrito.':u.estado==='activo'?'Esta cuenta ya está activa. Inicia sesión con tu contraseña.':u.estado==='pendiente'?'Tu cuenta todavía está en verificación de la ULEAM. Te avisaremos por correo.':u.estado!=='porActivar'?'Esta cuenta no se puede activar. Comunícate con quien la creó.':'';
        if(msg){Fm.show('aemail',msg);return false}
        D.verify={userId:u.id,email:u.email,code:String(Math.floor(100000+Math.random()*900000))};mail(u.email,'Activa tu cuenta · Empleo ULEAM',`Tu código de activación es <span class="code">${D.verify.code}</span>`);save();setTimeout(()=>App.activar2(),30)}})},
  actLink(id){const u=userOf(id);if(!u||u.estado!=='porActivar'){UI.toast(u&&u.estado==='activo'?'Esta cuenta ya está activa. Inicia sesión con tu contraseña.':'Este enlace ya no es válido.','info');return}
    if(D.session){D.session=null;save();App.render()}D.verify={userId:u.id,email:u.email,code:null,link:true};save();setTimeout(()=>App.activar2(),30)},
  activar2(){const vf=D.verify,u=userOf(vf.userId),org=u.empresaId?empOf(u.empresaId).comercial:'la Unidad de Vinculación ULEAM';Fm.init({});
    UI.modal({title:'Crea tu contraseña',ok:'Activar y entrar',body:`${vf.link?`<p class="muted small" style="margin-bottom:12px">Cuenta: <b>${esc(vf.email)}</b></p>`:`<div class="alert ok" style="margin-bottom:12px">${ic('mail')}<span>Enviamos un código de 6 dígitos a <b>${esc(vf.email)}</b>.</span></div>
      <details class="demo" style="margin:0 0 14px"><summary>${ic('mail')} Ver el correo</summary><div class="mail" style="margin-top:8px"><b>Activa tu cuenta · Empleo ULEAM</b><p class="small">Tu código de activación es <span class="code">${vf.code}</span></p></div></details>
      ${fld({id:'code',label:'Código de activación',v:'code',req:true,lab:'el código de 6 dígitos',mode:'numeric',fmt:'num',max:6,ac:'one-time-code'})}`}
      ${pwdFld('pass','Contraseña','pass')}${pwdFld('pass2','Repite la contraseña','pass2')}
      <p class="small muted" style="margin:4px 0 10px">Te uniste a <b>${esc(org)}</b> como <b>${esc(u.cargo||'colaborador')}</b>. Tus datos personales son tuyos, por eso el consentimiento lo das tú.</p>
      ${chk('cter',`Acepto los <button type="button" class="lnk" style="padding:0;min-height:0;display:inline" onclick="event.preventDefault();UI.legal('ter')">términos y condiciones</button>`,'Debes aceptar los términos para activar tu cuenta.')}
      ${chk('cpriv',`Autorizo el tratamiento de mis datos personales según la política de privacidad (LOPDP)`,'Necesitamos tu autorización para activar la cuenta.')}`,
      onOk:m=>{if(!Fm.all(m))return false;if(!vf.link&&Fm.data.code!==vf.code){Fm.show('code','El código no coincide. Revísalo en el correo que te enviamos.');document.getElementById('code').focus();return false}
        u.pass=Fm.data.pass;u.estado='activo';u.verificado=true;u.consent={terminos:LEGAL_V,privacidad:LEGAL_V,fecha:iso(t0())};(u.hist=u.hist||[]).push({t:'Cuenta activada por '+(u.rol==='empresa'?'el colaborador':'el moderador'),f:iso(t0()),c:'ok'});
        const boss=u.empresaId?titOf(u.empresaId):D.users.find(x=>isPrin(x));if(boss)notify(boss.id,`${uname(u)} activó su cuenta y ya forma parte de tu equipo.`,u.empresaId?'eequipo':'aequipo');
        D.verify=null;D.session=u.id;save();Fm.init({});App.home();UI.toast(`Cuenta activada. Bienvenido/a, ${u.nombres.split(' ')[0]}`)}})},
  register(t){V.reg={step:t?1:0,tipo:t};Fm.init({});this.nav('registro')},
  regStep(n){V.reg.step=n;this.render();window.scrollTo(0,0)},
  regNext(){const R=V.reg,f=document.querySelector('main form');
    if(R.step===0){if(!R.tipo){Fm.show('rtipo','Elige si eres candidato o empresa.');return}return this.regStep(1)}
    if(R.step===1){let ok=Fm.all(f);if(R.tipo==='candidato'&&!Fm.data.tipo){Fm.show('tipo','Indica si eres estudiante o graduado.');ok=false}
      if(ok&&D.users.some(u=>u.email===Fm.data.email)){Fm.show('email','Ya existe una cuenta con este correo. Inicia sesión o usa otro correo.');document.getElementById('email').focus();return}
      if(ok&&R.tipo==='candidato'&&D.users.some(u=>u.cedula===Fm.data.cedula&&u.rol==='candidato')){Fm.show('cedula','Ya existe una cuenta de candidato con esta cédula.');return}
      if(ok)this.regStep(2);return}
    if(R.step===2){if(!Fm.all(f))return;const d=Fm.data;
      const u={id:uid('u'),rol:R.tipo,email:d.email,pass:d.pass,nombres:d.nombres.trim(),apellidos:d.apellidos.trim(),cedula:d.cedula,celular:d.celular,tipo:d.tipo,verificado:false,creado:iso(t0()),consent:{terminos:LEGAL_V,privacidad:LEGAL_V,avisos:!!d.cnot,fecha:iso(t0())}};
      D.users.push(u);if(u.rol==='candidato')D.perfiles[u.id]={competencias:[],experiencia:[],idiomas:[],certificados:[]};
      D.verify={userId:u.id,email:u.email,code:String(Math.floor(100000+Math.random()*900000))};
      mail(u.email,'Confirma tu correo · Empleo ULEAM',`Hola ${esc(u.nombres)}, confirma tu correo para activar tu cuenta en Empleo ULEAM.<br><span class="muted small">El enlace vence en 24 horas.</span>`);
      save();Fm.init({});this.regStep(3);UI.toast('Cuenta creada. Confirma tu correo para entrar','info');return}
    if(R.step===3){if(!D.verify){this.nav('login');return}
      const u=userOf(D.verify.userId);u.verificado=true;D.session=u.id;D.verify=null;save();
      if(u.rol==='empresa'){this.nav('einicio');UI.toast('Correo verificado. Ahora registra los datos de tu empresa');setTimeout(()=>App.empForm(),300)}
      else{this.nav('perfil');UI.toast('¡Bienvenido/a! Completa tu perfil para postular')}}},
  resend(){D.verify.code=String(Math.floor(100000+Math.random()*900000));mail(D.verify.email,'Nuevo código · Empleo ULEAM',`Tu nuevo código es:<br><span class="code">${D.verify.code}</span>`);save();UI.toast('Te enviamos un código nuevo')},
  setQ(q){V.q=q;const r=vacList();if(!r.some(v=>v.id===V.sel)){V.sel=r[0]?.id||null;const pn=document.getElementById('vpanel');if(pn)pn.innerHTML=V.sel?vacPanel(vacOf(V.sel)):''}document.getElementById('res').innerHTML=resHTML(r);document.getElementById('rc').innerHTML=`<b>${r.length}</b> ${r.length===1?'vacante':'vacantes'}`},
  toggleSide(){const c=!document.body.classList.contains('side-c');document.body.classList.toggle('side-c',c);try{localStorage.setItem('empleo-uleam-side',c?'c':'e')}catch(e){}renderTop();document.querySelector('.side-tg')?.focus()},
  drawEmp(){const q=norm(V.eq||''),sec=V.esec||'all',ciu=V.eciu||'all';const l=D.empresas.filter(e=>e.estado==='aprobada'&&(sec==='all'||e.sector===sec)&&(ciu==='all'||e.ciudad===ciu)&&(!q||q.split(/\s+/).every(w=>norm([e.comercial,e.razon,e.sector,e.ciudad].join(' ')).includes(w))));document.getElementById('eres').innerHTML=empCards(l);document.getElementById('ec').innerHTML=`<b>${l.length}</b> ${l.length===1?'empresa':'empresas'}`},
  openEmp(id){V.emp=id;V.q='';V.tipo='all';V.mod='all';V.ciudad='all';V.sel=null;App.go('vacantes')},
  setAF(k,v){(V.af||(V.af=AF0()))[k]=v;App.render()},
  afQ(q){(V.af||(V.af=AF0())).q=q;const el=document.getElementById('atsres');if(!el)return;const id=V.view==='ats'?V.param:null;const e=myEmp();
    const ps=D.postulaciones.filter(p=>p.estado!=='retirada'&&(id?p.vacanteId===id:vacOf(p.vacanteId)?.empresaId===e.id));const t=V.tab||'all';const base=atsFilter(ps);const list=t==='all'?base:base.filter(x=>x.p.estado===t);
    el.innerHTML=atsList(list,!id);document.getElementById('arc').innerHTML=`<b>${list.length}</b> de ${ps.length} ${ps.length===1?'postulante':'postulantes'}`},
  clearAF(){V.af=AF0();App.render();UI.toast('Filtros eliminados','info')},
  invite(pid){if(!can('ent')){UI.toast('No tienes permiso para agendar entrevistas. Pídeselo al representante.','err');return}const p=D.postulaciones.find(x=>x.id===pid),c=userOf(p.userId),v=vacOf(p.vacanteId),e=empOf(v.empresaId);const n=p.ent&&['pendiente','confirmada','reprog'].includes(p.ent.estado)?p.ent:null;
    if(n&&(n.ce||0)>=MAXCAMB){UI.toast(`Ya usaste los ${MAXCAMB} cambios de horario de la empresa para esta entrevista. Mantén el horario o cancela la entrevista.`,'err');return}
    const pre=n?(n.estado==='reprog'&&n.prop?n.prop:n):null;Fm.init({efecha:pre&&slotFree(e.id,pre.fecha,pre.hora,n.dur,p.id)?dmy(pre.fecha):'',ehora:pre&&slotFree(e.id,pre.fecha,pre.hora,n.dur,p.id)?pre.hora:'',edur:n?n.dur:'45',emod:n?n.mod:'presencial',elugar:n&&n.lugar?n.lugar:`${e.direccion}, ${e.ciudad}`,elink:n?n.link:'',emsg:n?n.msg:'',epor:n&&n.por?n.por:(can('ent')?D.session:'')});
    const ivs=teamOf(e.id).filter(x=>mActive(x)&&can('ent',x));
    UI.modal({title:n?'Reprogramar entrevista':'Invitar a entrevista',ok:n?'Enviar nuevo horario':'Enviar invitación',
      body:`<p class="muted small" style="margin-bottom:14px">${esc(c.nombres+' '+c.apellidos)} · ${esc(v.titulo)}. Recibirá una notificación y podrá aceptar, proponer otro horario o rechazar.</p>${n?`<div class="alert warn" style="margin-bottom:14px">${ic('info')}<span>Este será el cambio ${(n.ce||0)+1} de ${MAXCAMB} que puede hacer la empresa en esta entrevista.</span></div>`:''}
      <div class="r2">${fld({id:'emod',label:'Modalidad',req:true,lab:'la modalidad',opts:[['presencial','Presencial'],['virtual','Virtual'],],onch:'App.entMod(this.value)'})}${fld({id:'edur',label:'Duración',req:true,lab:'la duración',opts:[['30','30 minutos'],['45','45 minutos'],['60','1 hora']],onch:"SP.dur('e',this.value)"})}</div>
      ${ivs.length>1?fld({id:'epor',label:'Entrevistador',req:true,lab:'quién entrevista',opts:ivs.map(x=>[x.id,uname(x)+(x.id===D.session?' (tú)':'')+(x.cargo?' · '+x.cargo:'')]),hint:'Una persona no puede tener dos entrevistas a la misma hora.'}):''}
      ${spField('e','Día y hora')}
      <div id="eg-l">${fld({id:'elugar',label:'Dirección',req:true,lab:'la dirección',max:150,ds:'data-min="8"'})}</div>
      <div id="eg-k">${fld({id:'elink',label:'Enlace de la videollamada',v:'url',req:true,lab:'el enlace',type:'url',max:200,ph:'https://',hint:'Debe empezar con https://'})}</div>
      ${fld({id:'emsg',label:'Mensaje para el candidato',rows:2,max:300,ph:'Ej.: Trae tu portafolio impreso.'})}`,
      onOk:m=>{const okS=SP.check('e');if(!Fm.all(m)||!okS)return false;const d=Fm.data;const por=d.epor||(ivs[0]&&ivs[0].id)||D.session;
        {const f=iso(fromDmy(d.efecha)),t=hm(d.ehora),du=+d.edur,A=agendaOf(e);const cl=busyOf(e.id,p.id).find(b=>b.por===por&&b.fecha===f&&t<b.fin+A.margen&&b.ini<t+du+A.margen);
         if(cl){Fm.show(document.getElementById('w-epor')?'epor':'eslot',`${uname(userOf(por))} ya entrevista a ${cl.quien} de ${mh(cl.ini)} a ${mh(cl.fin)}. Elige otro entrevistador u otra hora.`);return false}}
        const ent={cc:n?(n.cc||0):0,ce:n?(n.ce||0)+1:0,por,fecha:iso(fromDmy(d.efecha)),hora:d.ehora,dur:d.edur,mod:d.emod,lugar:d.emod==='presencial'?d.elugar.trim():'',link:d.emod==='virtual'?d.elink.trim():'',msg:(d.emsg||'').trim(),estado:'pendiente',log:(p.ent&&p.ent.log)||[]};
        ent.log=[...ent.log,{t:n?`Nuevo horario propuesto por la empresa: ${dmy(ent.fecha)} ${ent.hora}`:`Invitación enviada: ${dmy(ent.fecha)} ${ent.hora}`,f:iso(t0())}];
        p.ent=ent;act(e.id,`${n?'Reprogramó':'Programó'} entrevista con ${uname(c)} · ${dmy(ent.fecha)} ${ent.hora} · entrevista ${uname(userOf(por))}`);if(p.estado!=='entrevista'){p.estado='entrevista';p.hist=p.hist.filter(h=>FLOW.includes(h.e)&&FLOW.indexOf(h.e)<2);p.hist.push({e:'entrevista',f:iso(t0())})}
        const txt=`${v.titulo}: ${fmtE(ent.fecha)} a las ${ent.hora} (${ent.mod==='virtual'?'virtual':'presencial'})`;
        notify(c.id,n?`La empresa propuso un nuevo horario de entrevista para ${txt}. Confírmalo.`:`Te invitaron a una entrevista para ${txt}. Confírmala en Postulaciones.`,'postulaciones');
        mail(c.email,n?'Nuevo horario de entrevista':'Invitación a entrevista',`${esc(txt)}<br>${ent.mod==='virtual'?'Enlace: '+esc(ent.link):'Lugar: '+esc(ent.lugar)}`);
        save();App.render();UI.toast(n?'Nuevo horario enviado al candidato':'Invitación enviada. Esperando confirmación del candidato')}});
    setTimeout(()=>{App.entMod(Fm.data.emod);SP.mount('e',e.id,Fm.data.edur,p.id,'empresa')},20)},
  entMod(v){const l=document.getElementById('eg-l'),k=document.getElementById('eg-k');if(!l)return;l.style.display=v==='virtual'?'none':'';k.style.display=v==='virtual'?'':'none';
    document.getElementById('elugar').dataset.req=v==='virtual'?'0':'1';document.getElementById('elink').dataset.req=v==='virtual'?'1':'0';Fm.show('elugar','');Fm.show('elink','')},
  agendaEdit(){const e=myEmp(),A=agendaOf(e);Fm.init({am1:A.bloques[0]?A.bloques[0][0]:'',am2:A.bloques[0]?A.bloques[0][1]:'',pm1:A.bloques[1]?A.bloques[1][0]:'',pm2:A.bloques[1]?A.bloques[1][1]:'',par:String(A.paralelo),mar:String(A.margen)});
    const H=[];for(let t=7*60;t<=20*60;t+=30)H.push(mh(t));
    UI.modal({title:'Agenda de entrevistas',ok:'Guardar agenda',wide:true,body:`<p class="muted small" style="margin-bottom:14px">Define cuándo puedes entrevistar. Al invitar y cuando un candidato proponga otro horario, solo se mostrarán estos horarios y nunca se cruzarán dos entrevistas.</p>
      <div class="field" id="w-adias"><span class="flabel">Días en que entrevistas</span><div class="chipset" role="group">${[1,2,3,4,5,6].map(x=>`<label class="cbox ag-d"><input type="checkbox" name="adia" value="${x}" ${A.dias.includes(x)?'checked':''}><span>${DIAS_L[x].charAt(0).toUpperCase()+DIAS_L[x].slice(1)}</span></label>`).join('')}</div><span class="err-msg" id="e-adias" role="alert"></span></div>
      <p class="flabel">Mañana</p><div class="r2">${fld({id:'am1',label:'Desde',opts:H,ph:'Sin horario'})}${fld({id:'am2',label:'Hasta',opts:H,ph:'Sin horario'})}</div>
      <p class="flabel">Tarde</p><div class="r2">${fld({id:'pm1',label:'Desde',opts:H,ph:'Sin horario'})}${fld({id:'pm2',label:'Hasta',opts:H,ph:'Sin horario'})}</div>
      <div class="r2">${fld({id:'par',label:'Entrevistadores a la vez',opts:[['1','1 persona'],['2','2 personas'],['3','3 personas'],['4','4 personas']],hint:'Cuántas entrevistas pueden ocurrir a la misma hora.'})}${fld({id:'mar',label:'Margen entre entrevistas',opts:[['0','Sin margen'],['10','10 minutos'],['15','15 minutos'],['30','30 minutos']],hint:'Tiempo libre después de cada entrevista.'})}</div>`,
      onOk:m=>{const d=Fm.data,dias=[...m.querySelectorAll('input[name=adia]:checked')].map(x=>+x.value);let ok=true;
        if(!dias.length){Fm.show('adias','Elige al menos un día.');ok=false}else Fm.show('adias','');
        const bl=[];[['am1','am2'],['pm1','pm2']].forEach(([a,b])=>{Fm.show(b,'');if(!d[a]&&!d[b])return;if(!d[a]||!d[b]){Fm.show(d[a]?b:a,'Completa el inicio y el fin.');ok=false;return}if(hm(d[b])-hm(d[a])<30){Fm.show(b,'Debe terminar al menos 30 minutos después de empezar.');ok=false;return}bl.push([d[a],d[b]])});
        if(ok&&!bl.length){Fm.show('am1','Define al menos un horario (mañana o tarde).');ok=false}
        if(ok&&bl.length===2&&hm(bl[1][0])<hm(bl[0][1])){Fm.show('pm1','La tarde debe empezar después de que termine la mañana.');ok=false}
        if(!ok)return false;e.agenda={dias,bloques:bl,paralelo:+d.par,margen:+d.mar};save();App.render();UI.toast('Agenda guardada. Se aplicará a las próximas entrevistas.','ok')}})},
  entNotifyEmp(p,txt){const v=vacOf(p.vacanteId);empNotify(v.empresaId,txt,'epost','ent');if(p.ent&&p.ent.por&&!can('ent',userOf(p.ent.por)))notify(p.ent.por,txt,'epost')},
  entAccept(pid){const p=D.postulaciones.find(x=>x.id===pid),n=p.ent,v=vacOf(p.vacanteId),c=userOf(p.userId);
    UI.modal({title:'¿Confirmar la entrevista?',body:`<b>${fmtEC(n.fecha)}</b> a las ${n.hora} · ${n.mod==='virtual'?'Virtual':'Presencial: '+esc(n.lugar)}`,ok:'Sí, asistiré',
      onOk:()=>{n.estado='confirmada';n.log.push({t:'El candidato confirmó la entrevista',f:iso(t0())});App.entNotifyEmp(p,`${c.nombres} confirmó la entrevista de “${v.titulo}” (${dmy(n.fecha)} ${n.hora}).`);save();App.render();UI.toast('Entrevista confirmada. Te recomendamos añadirla a tu calendario.','ok',{label:'Añadir',fn:()=>App.entIcs(pid)})}})},
  entPropose(pid){const p=D.postulaciones.find(x=>x.id===pid),n=p.ent,v=vacOf(p.vacanteId),c=userOf(p.userId);if((n.cc||0)>=MAXCAMB){UI.toast(`Ya usaste tus ${MAXCAMB} cambios de horario. Ahora solo puedes aceptar o rechazar la entrevista.`,'err');return}Fm.init({pfecha:'',phora:'',pmot:''});
    UI.modal({title:'Proponer otro horario',ok:'Enviar propuesta',wide:true,body:`<p class="muted small" style="margin-bottom:6px">Horario actual: ${fmtE(n.fecha)}, ${n.hora}. <b style="color:var(--ink)">Este es tu cambio ${(n.cc||0)+1} de ${MAXCAMB}.</b></p>
      <div class="alert" style="margin-bottom:14px">${ic('info')}<span>Solo ves los horarios en que <b>${esc(empOf(v.empresaId).comercial)}</b> tiene disponibilidad, para que tu propuesta no choque con otras entrevistas.</span></div>
      ${spField('p','Elige un nuevo horario')}
      ${fld({id:'pmot',label:'Motivo',rows:2,max:200,ph:'Ej.: Ese día tengo examen final hasta las 12:00.',hint:'Ayuda a la empresa a entender el cambio.'})}`,
      onOk:m=>{const okS=SP.check('p');if(!Fm.all(m)||!okS)return false;const d=Fm.data;
        n.prop={fecha:iso(fromDmy(d.pfecha)),hora:d.phora,motivo:(d.pmot||'').trim()};n.estado='reprog';n.cc=(n.cc||0)+1;n.log.push({t:`El candidato propuso: ${dmy(n.prop.fecha)} ${n.prop.hora}`,f:iso(t0())});
        App.entNotifyEmp(p,`${c.nombres} pidió cambiar la entrevista de “${v.titulo}” al ${dmy(n.prop.fecha)} ${n.prop.hora}.`);save();App.render();UI.toast('Propuesta enviada. Te avisaremos cuando la empresa responda.')}});
    setTimeout(()=>SP.mount('p',v.empresaId,n.dur,p.id,'candidato',{fecha:n.fecha,hora:n.hora}),20)},
  entDecline(pid){const p=D.postulaciones.find(x=>x.id===pid),n=p.ent,v=vacOf(p.vacanteId),c=userOf(p.userId);Fm.init({dmot:'',dcom:''});
    UI.modal({title:'Rechazar la entrevista',ok:'Rechazar entrevista',danger:true,body:`<div class="alert warn" style="margin-bottom:14px">${ic('alert')}<span>Tu postulación a <b>${esc(v.titulo)}</b> terminará. Si solo necesitas otro horario, mejor usa <b>Proponer otro horario</b>.</span></div>
      ${fld({id:'dmot',label:'Motivo',req:true,lab:'el motivo',opts:['Acepté otra oferta de trabajo','No puedo asistir en ningún horario cercano','Ya no me interesa la vacante','Otro motivo']})}${fld({id:'dcom',label:'Comentario para la empresa',rows:2,max:200})}`,
      onOk:m=>{if(!Fm.all(m))return false;n.estado='rechazada';n.motivo=Fm.data.dmot;n.coment=(Fm.data.dcom||'').trim();n.log.push({t:'El candidato rechazó la entrevista',f:iso(t0())});
        p.estado='declinada';p.hist.push({e:'declinada',f:iso(t0())});App.entNotifyEmp(p,`${c.nombres} rechazó la entrevista de “${v.titulo}”. Motivo: ${n.motivo}.`);save();App.render();UI.toast('Rechazaste la entrevista. Se notificó a la empresa.','info')}})},
  entTake(pid){const p=D.postulaciones.find(x=>x.id===pid),n=p.ent,c=userOf(p.userId),v=vacOf(p.vacanteId);
    if(!slotFree(v.empresaId,n.prop.fecha,n.prop.hora,n.dur,p.id)){UI.toast('Ese horario ya se ocupó con otra entrevista. Propón otro horario al candidato.','err');return this.invite(pid)}
    UI.modal({title:'¿Aceptar el nuevo horario?',body:`<b>${fmtEC(n.prop.fecha)}</b> a las ${n.prop.hora}. ${esc(c.nombres)} recibirá la confirmación.`,ok:'Aceptar horario',
      onOk:()=>{n.fecha=n.prop.fecha;n.hora=n.prop.hora;delete n.prop;n.estado='confirmada';n.log.push({t:`La empresa aceptó el nuevo horario: ${dmy(n.fecha)} ${n.hora}`,f:iso(t0())});
        notify(c.id,`La empresa aceptó tu horario: entrevista de “${v.titulo}” el ${fmtE(n.fecha)} a las ${n.hora}.`,'postulaciones');save();App.render();UI.toast('Entrevista confirmada con el nuevo horario')}})},
  entCancel(pid){const p=D.postulaciones.find(x=>x.id===pid),n=p.ent,c=userOf(p.userId),v=vacOf(p.vacanteId);Fm.init({cmot:''});
    UI.modal({title:'Cancelar entrevista',ok:'Cancelar entrevista',cancel:'Volver',danger:true,body:`<p class="muted small" style="margin-bottom:12px">La postulación de ${esc(c.nombres)} volverá a <b>En revisión</b> y se le notificará.</p>${fld({id:'cmot',label:'Motivo',req:true,lab:'el motivo',rows:2,max:200,ds:'data-min="8"',ph:'Ej.: La vacante se pausó temporalmente.'})}`,
      onOk:m=>{if(!Fm.all(m))return false;n.estado='cancelada';n.motivo=Fm.data.cmot.trim();n.log.push({t:'La empresa canceló la entrevista',f:iso(t0())});
        p.estado='revision';p.hist=p.hist.filter(h=>FLOW.includes(h.e)&&FLOW.indexOf(h.e)<2);
        notify(c.id,`La empresa canceló la entrevista de “${v.titulo}”. Motivo: ${n.motivo}`,'postulaciones');save();App.render();UI.toast('Entrevista cancelada; se notificó al candidato','info')}})},
  entIcs(pid){const p=D.postulaciones.find(x=>x.id===pid),n=p.ent,v=vacOf(p.vacanteId),e=empOf(v.empresaId);const d=n.fecha.replace(/-/g,''),h=n.hora.replace(':','');
    const end=new Date(pISO(n.fecha));const [hh,mm]=n.hora.split(':').map(Number);end.setHours(hh,mm+ +n.dur);const he=String(end.getHours()).padStart(2,'0')+String(end.getMinutes()).padStart(2,'0');
    const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Empleo ULEAM//ES','BEGIN:VEVENT','UID:'+p.id+'@empleo-uleam','DTSTART:'+d+'T'+h+'00','DTEND:'+d+'T'+he+'00','SUMMARY:Entrevista - '+v.titulo+' ('+e.comercial+')','LOCATION:'+(n.mod==='virtual'?n.link:n.lugar),'DESCRIPTION:'+(n.msg||''),'END:VEVENT','END:VCALENDAR'].join('\r\n');
    try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='entrevista-'+v.titulo.replace(/[^\wáéíóúñ ]/gi,'').slice(0,30)+'.ics';document.body.appendChild(a);a.click();a.remove();UI.toast('Archivo de calendario descargado')}catch(err){UI.toast('Tu navegador no permitió la descarga','err')}},
  wide(){return matchMedia('(min-width:900px)').matches},
  openVac(id){const v=vacOf(id);if(!v)return;
    if(V.view==='vacantes'&&this.wide()&&document.getElementById('vpanel')){V.sel=id;document.querySelectorAll('#res .vac').forEach(b=>b.setAttribute('aria-current',b.dataset.vid===id));const pn=document.getElementById('vpanel');pn.innerHTML=vacPanel(v);pn.scrollTop=0;if(pn.getBoundingClientRect().top<0)pn.scrollIntoView({block:'start'});return}
    if(v.estado==='publicada'&&daysTo(v.cierre)>=0&&this.wide()&&(!me()||me().rol==='candidato')){V.sel=id;this.go('vacantes');return}
    this.go('vdetalle',id)},
  setF(k,v){V[k]=v;this.render()},
  clearF(){V.q='';V.tipo='all';V.mod='all';V.ciudad='all';V.emp='all';V.fac='all';V.car='all';this.render();UI.toast('Filtros eliminados','info')},
  toggleIA(on){D.prefs[D.session]={...(D.prefs[D.session]||{}),ia:on};if(!on&&V.orden==='afinidad')V.orden='reciente';save();UI.toast(on?'Coincidencia activada':'Coincidencia desactivada: verás las vacantes por fecha','info')},
  apply(id){const v=vacOf(id),e=empOf(v.empresaId);Fm.init({});
    UI.modal({title:'Confirmar postulación',ok:'Enviar postulación',body:`<p><b>${esc(v.titulo)}</b> · ${esc(e.comercial)}</p><div class="alert" style="margin:12px 0">${ic('file')}<span>Se adjuntará tu <b>hoja de vida estandarizada</b> generada desde tu perfil.</span></div>${fld({id:'carta',label:'Mensaje para la empresa',rows:3,max:400,hint:'¿Por qué te interesa este puesto?'})}
      <div class="field"><label class="cbox"><input type="checkbox" id="apool" onchange="Fm.data.apool=this.checked"><span>Permito que <b>${esc(e.comercial)}</b> me contacte para futuras vacantes si este proceso no avanza <span class="opt">(opcional, puedes retirarlo desde tu perfil)</span></span></label></div>
      ${chk('acomp',`Confirmo que los datos de mi perfil son correctos y autorizo compartir mi hoja de vida con <b>${esc(e.comercial)}</b> para esta vacante`,'Para postular debes confirmar tus datos y autorizar que la empresa vea tu hoja de vida.')}`,
      onOk:m=>{if(!Fm.all(m))return false;const p={id:uid('p'),vacanteId:id,userId:D.session,estado:'recibida',fecha:iso(t0()),carta:(Fm.data.carta||'').trim(),pool:!!Fm.data.apool,comparte:{f:iso(t0()),v:LEGAL_V},hist:[{e:'recibida',f:iso(t0())}]};D.postulaciones.push(p);
        empNotify(e.id,`Nueva postulación para “${v.titulo}”.`,'epost','ats');save();App.render();
        UI.toast('¡Postulación enviada! Puedes seguirla en “Postulaciones”.','ok',{label:'Deshacer',fn:()=>{D.postulaciones=D.postulaciones.filter(x=>x.id!==p.id);save();App.render();UI.toast('Postulación cancelada','info')}})}})},
  withdraw(pid){const p=D.postulaciones.find(x=>x.id===pid),v=vacOf(p.vacanteId);
    UI.modal({title:'¿Retirar tu postulación?',body:`La empresa ya no verá tu postulación a <b>${esc(v.titulo)}</b>. Podrás volver a postular mientras la vacante siga abierta.`,ok:'Sí, retirar',cancel:'No, mantener',danger:true,
      onOk:()=>{const prev=p.estado;p.estado='retirada';p.hist.push({e:'retirada',f:iso(t0())});save();App.render();UI.toast('Postulación retirada','info',{label:'Deshacer',fn:()=>{p.estado=prev;p.hist.pop();save();App.render()}})}})},
  fset(st,k,v){V[st][k]=v;App.render()},
  fq(st,v){V[st].q=v;const l=FL[st].list();document.getElementById('fl-r').innerHTML=FL[st].body(l);document.getElementById('fl-c').innerHTML=flCount(st,l.length)},
  fclear(st){V[st]={uf:UF0,ef:EF0,mf:MF0,vf:VF0,bf:BF0}[st]();App.render();UI.toast('Filtros eliminados','info')},
  fav(id){const u=me();if(!u){UI.toast('Inicia sesión para guardar vacantes','info',{label:'Acceder',fn:()=>App.nav('login')});return}const p=pf(),on=p.fav.includes(id);p.fav=on?p.fav.filter(x=>x!==id):[...p.fav,id];save();App.render();UI.toast(on?'Quitada de guardadas':'Vacante guardada. La encuentras en Vacantes › Guardadas.')},
  hide(id){const p=pf();p.hid=[...new Set([...p.hid,id])];p.fav=p.fav.filter(x=>x!==id);if(V.sel===id)V.sel=null;save();App.render();UI.toast('No volverá a aparecer en tu lista','info',{label:'Deshacer',fn:()=>App.unhide(id)})},
  unhide(id){const p=pf();p.hid=p.hid.filter(x=>x!==id);save();App.render();UI.toast('La vacante vuelve a aparecer en tu lista')},
  setState(pid,s,sel){const p=D.postulaciones.find(x=>x.id===pid);const prev=p.estado;
    if(s==='entrevista'&&prev!=='entrevista'){if(sel)sel.value=prev;return App.invite(pid)}
    if(s==='contratado'&&prev!=='contratado'){if(sel)sel.value=prev;return App.hire(pid)}
    if(prev==='contratado'&&jobOfP(pid)){if(sel)sel.value=prev;UI.toast('Esta persona ya tiene un registro laboral. Regístrale el fin del período en su ficha.','info');return}const c=userOf(p.userId),v=vacOf(p.vacanteId);
    const apply=()=>{p.estado=s;if(FLOW.includes(s))p.hist=p.hist.filter(h=>FLOW.includes(h.e)&&FLOW.indexOf(h.e)<FLOW.indexOf(s));if(!p.hist.find(h=>h.e===s))p.hist.push({e:s,f:iso(t0())});
      act(v.empresaId,`Cambió a ${uname(c)} a «${EST[s][0]}» (${v.titulo})`);notify(c.id,`Tu postulación a “${v.titulo}” cambió a: ${EST[s][0]}.${s==='descartada'&&p.motivoDesc?' Motivo: '+p.motivoDesc+'.':''}`,'postulaciones');save();App.render();
      UI.toast(`${c.nombres.split(' ')[0]} → ${EST[s][0]}. Se notificó al candidato.`,'ok',{label:'Deshacer',fn:()=>{p.estado=prev;p.hist=JSON.parse(JSON.stringify(old));save();App.render()}})};
    const old=JSON.parse(JSON.stringify(p.hist));
    if(s==='descartada'){Fm.init({});UI.modal({title:'¿Marcar como no seleccionado?',body:`<p class="muted" style="margin-bottom:12px">${esc(c.nombres)} ${esc(c.apellidos)} recibirá una notificación con el motivo. Elige un motivo objetivo: no se pueden usar la edad, el sexo, la etnia, el estado civil ni la discapacidad.</p>${fld({id:'mdesc',label:'Motivo del descarte',req:true,lab:'el motivo',opts:MOT_DESC})}`,ok:'Confirmar',danger:true,onOk:m=>{if(!Fm.all(m))return false;p.motivoDesc=Fm.data.mdesc;apply()}})}
    else if(s==='oferta')UI.modal({title:'¿Marcar con oferta?',body:`${esc(c.nombres)} ${esc(c.apellidos)} recibirá una notificación.`,ok:'Confirmar',onOk:apply});else apply();
    if((s==='descartada'||s==='oferta')&&sel)sel.value=prev},
  openCand(pid){const p=D.postulaciones.find(x=>x.id===pid);const u=me();if(u&&u.empresaId){(D.vistas=D.vistas||[]).push({userId:p.userId,empresaId:u.empresaId,f:iso(t0())});save()}App.go('cand',pid)},
  viewHV(id){const u=userOf(id);UI.modal({title:'Hoja de vida',body:hvHTML(u,D.perfiles[id]||{}),wide:true,noOk:true})},
  pdfAts(){const u=me(),p=D.perfiles[u.id]||{};if(!window.jspdf){UI.toast('No se pudo cargar el generador de PDF','err');return}
    const {jsPDF}=window.jspdf;const doc=new jsPDF({unit:'pt',format:'a4'});const W=595,M=56;let y=64;doc.setTextColor(0,0,0);
    const T=(t,o={})=>{doc.setFont('helvetica',o.b?'bold':'normal');doc.setFontSize(o.s||10.5);doc.splitTextToSize(String(t),W-2*M).forEach(x=>{if(y>780){doc.addPage();y=64}doc.text(x,M,y);y+=(o.s||10.5)*1.4})};
    const H=t=>{y+=10;if(y>760){doc.addPage();y=64}doc.setFont('helvetica','bold');doc.setFontSize(11.5);doc.text(t.toUpperCase(),M,y);doc.setLineWidth(.6);doc.line(M,y+4,W-M,y+4);y+=20};
    T(`${u.nombres} ${u.apellidos}`,{b:1,s:18});y+=2;T(`${p.carrera||''}${p.nivel?' | '+p.nivel:''}`,{s:11});T([u.email,u.celular,p.ciudad,p.portafolio].filter(Boolean).join(' | '));
    if(p.resumen){H('Resumen profesional');T(p.resumen)}
    const vj=jobVerified(u.id).sort((a,b)=>b.inicio.localeCompare(a.inicio)),ex=p.experiencia||[];
    if(vj.length||ex.length){H('Experiencia');vj.forEach(w=>{T(w.cargo,{b:1});T(`${empOf(w.empresaId).razon} | ${TIPOV[w.tipo]} | ${jobDates(w).replace(' (previsto)','')}`);y+=4});ex.forEach(x=>{T(x.cargo,{b:1});T(`${x.empresa} | ${dmy(x.inicio)} - ${x.fin?dmy(x.fin):'Actualidad'}`);if(x.desc)T('- '+x.desc);y+=4})}
    H('Educación');T(p.carrera||'—',{b:1});T(`Universidad Laica Eloy Alfaro de Manabí | ${dmy(p.inicio)} - ${p.fin?dmy(p.fin):'En curso'}`);(p.estudios||[]).forEach(x=>{y+=4;T(x.titulo,{b:1});T(`${x.inst} | ${x.nivel} | ${x.fin?dmy(x.fin):'En curso'}`)});
    if((p.competencias||[]).length){H('Habilidades');T(p.competencias.map(c=>c.n).join(', '))}
    if((p.idiomas||[]).length){H('Idiomas');T(p.idiomas.map(i=>`${i.idioma}: ${i.nivel}`).join(', '))}
    const cs=[...(p.certificados||[]).map(c=>`${c.nombre}${c.inst?' | '+c.inst:''}${c.horas?' | '+c.horas+' horas':''}`),...jobVerified(u.id).filter(w=>w.estado==='finalizado').map(constName)];
    if(cs.length){H('Certificaciones');cs.forEach(c=>T('- '+c))}
    try{doc.save(`CV-ATS-${u.nombres.split(' ')[0]}-${u.apellidos.split(' ')[0]}.pdf`);UI.toast('Hoja de vida ATS descargada')}catch(e){UI.toast('Tu navegador bloqueó la descarga','err')}},
  async pdf(){const bt=document.activeElement&&document.activeElement.tagName==='BUTTON'?document.activeElement:null,bl=bt&&bt.innerHTML;if(bt){if(bt.disabled)return;bt.disabled=true;bt.setAttribute('aria-busy','true');bt.textContent='Generando PDF…'}try{await this._pdf()}finally{if(bt){bt.disabled=false;bt.removeAttribute('aria-busy');bt.innerHTML=bl}}},
  async _pdf(){const u=me(),p=D.perfiles[u.id]||{};
    if(!window.jspdf){UI.toast('No se pudo cargar el generador de PDF. Usaremos la impresión del navegador.','info');try{window.print()}catch(e){}return}
    const {jsPDF}=window.jspdf;const doc=new jsPDF({unit:'pt',format:'a4'});const W=595,M=48;let y=0;const certs=[...(p.certificados||[]),...jobVerified(u.id).filter(w=>w.estado==='finalizado').map(w=>({nombre:constName(w),w}))];
    doc.setFillColor(0,68,153);doc.rect(0,0,W,118,'F');doc.setFillColor(219,29,31);doc.rect(0,112,140,6,'F');
    if(u.foto)try{doc.setFillColor(255,255,255);doc.rect(W-M-80,18,80,80,'F');doc.addImage(u.foto,'JPEG',W-M-77,21,74,74)}catch(e){}
    doc.setTextColor(255,255,255);doc.setFont('helvetica','normal');doc.setFontSize(8);doc.text('HOJA DE VIDA · PLATAFORMA INTEGRAL DE EMPLEO ULEAM',M,32);
    doc.setFont('helvetica','bold');doc.setFontSize(22);doc.text(`${u.nombres} ${u.apellidos}`,M,60);
    doc.setFont('helvetica','normal');doc.setFontSize(11);doc.text(`${p.carrera||''}${p.nivel?' · '+p.nivel:''}`,M,80);
    doc.setFontSize(9);doc.text(doc.splitTextToSize([u.email,u.celular,p.ciudad,p.portafolio].filter(Boolean).join('  ·  '),u.foto?W-2*M-100:W-2*M)[0],M,98);
    y=150;doc.setTextColor(14,27,44);
    const H=t=>{if(y>760){doc.addPage();y=60}doc.setFont('helvetica','bold');doc.setFontSize(10);doc.setTextColor(0,86,137);doc.text(t.toUpperCase(),M,y);doc.setDrawColor(214,232,255);doc.setLineWidth(1.5);doc.line(M,y+5,W-M,y+5);y+=22;doc.setTextColor(14,27,44)};
    const T=(t,b,c,g)=>{doc.setFont('helvetica',b?'bold':'normal');doc.setFontSize(10);if(c)doc.setTextColor(79,95,115);if(g)doc.setTextColor(31,122,53);const l=doc.splitTextToSize(t,W-2*M);l.forEach(x=>{if(y>790){doc.addPage();y=60}doc.text(x,M,y);y+=14});doc.setTextColor(14,27,44)};
    if(p.resumen){H('Perfil');T(p.resumen);y+=8}
    H('Formación');T(`${p.carrera||'—'} · Universidad Laica Eloy Alfaro de Manabí`,true);T(`Facultad de ${CARRERAS[p.carrera]||''} · ${dmy(p.inicio)} – ${p.fin?dmy(p.fin):'en curso'}`,false,true);(p.estudios||[]).forEach(x=>{y+=4;T(`${x.titulo} · ${x.inst}`,true);T(`${x.nivel} · ${x.inicio?dmy(x.inicio)+' – ':''}${x.fin?dmy(x.fin):'en curso'}`,false,true)});y+=8;
    const vj=jobVerified(u.id).sort((a,b)=>b.inicio.localeCompare(a.inicio));
    if(vj.length||(p.experiencia||[]).length){H('Experiencia y proyectos');
      vj.forEach(w=>{T(`${w.cargo} · ${empOf(w.empresaId).razon}`,true);T(`${TIPOV[w.tipo]} · ${jobDates(w).replace(' (previsto)','')}${w.horas?' · '+w.horas+' horas':''}`,false,true);T('Verificado por la empresa en la Plataforma de Empleo ULEAM',false,false,true);y+=4});
      (p.experiencia||[]).forEach(x=>{T(`${x.cargo} · ${x.empresa}`,true);T(`${dmy(x.inicio)} – ${x.fin?dmy(x.fin):'actualidad'}`,false,true);if(x.desc)T(x.desc);y+=4});y+=4}
    if((p.competencias||[]).length){H('Competencias');T(p.competencias.map(c=>`${c.n} (${NIV[c.l]})`).join('  ·  '));const ev=p.competencias.filter(c=>c.ev&&c.ev.d);if(ev.length)T('Evidencias: '+ev.map(c=>`${c.n}: ${evTxt(c)}`).join('  ·  '));y+=8}
    if((p.idiomas||[]).length){H('Idiomas');T(p.idiomas.map(i=>`${i.idioma}: ${i.nivel}`).join('  ·  '));y+=8}
    if(certs.length){H('Certificados');certs.forEach((c,i)=>T(`• ${c.nombre}${c.inst?' · '+c.inst:''}${c.horas?' · '+c.horas+' horas':''}${c.w?' · emitido por la plataforma':''}  (anexo ${i+1})`));y+=8}
    doc.setFontSize(8);doc.setTextColor(79,95,115);doc.text(`Generada el ${dmy(iso(t0()))} · Formato estandarizado ULEAM · Empleo ULEAM`,M,820);
    const name=`Hoja-de-vida-${u.nombres.split(' ')[0]}-${u.apellidos.split(' ')[0]}.pdf`;
    const dl=(bytes)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)};
    if(!certs.length||!window.PDFLib){try{doc.save(name);UI.toast(certs.length?'Hoja de vida descargada (sin anexos: no se cargó el unificador de PDF)':'Hoja de vida descargada en PDF')}catch(e){UI.toast('Tu navegador bloqueó la descarga','err')}return}
    UI.toast('Uniendo tus certificados al PDF…','info');
    try{const {PDFDocument,StandardFonts,rgb}=window.PDFLib;const out=await PDFDocument.load(doc.output('arraybuffer'));const fb=await out.embedFont(StandardFonts.HelveticaBold),fr=await out.embedFont(StandardFonts.Helvetica);let miss=0;
      const san=t=>String(t).replace(/[^\x20-\xFF]/g,'');const head=(pg,i,c)=>{const {width,height}=pg.getSize();pg.drawRectangle({x:0,y:height-34,width,height:34,color:rgb(0,.27,.6)});pg.drawText(san(`Anexo ${i+1} · ${c.nombre}`).slice(0,90),{x:24,y:height-22,size:11,font:fb,color:rgb(1,1,1)})};
      for(let i=0;i<certs.length;i++){const c=certs[i],f=c.w?{type:'application/pdf',buf:constDoc(c.w).output('arraybuffer')}:await certBytes(c,u);
        if(f&&f.type==='application/pdf'){try{const src=await PDFDocument.load(f.buf,{ignoreEncryption:true});const pgs=await out.copyPages(src,src.getPageIndices());pgs.forEach((pg,k)=>{out.addPage(pg);if(k===0){const {width,height}=pg.getSize();pg.drawRectangle({x:0,y:height-20,width,height:20,color:rgb(0,.27,.6)});pg.drawText(san(`Anexo ${i+1} · ${c.nombre}`).slice(0,90),{x:14,y:height-14,size:9,font:fb,color:rgb(1,1,1)})}});continue}catch(e){}}
        const pg=out.addPage([595,842]);head(pg,i,c);
        if(f&&/^image\//.test(f.type)){try{const im=f.type==='image/png'?await out.embedPng(f.buf):await out.embedJpg(f.buf);const k=Math.min((595-48)/im.width,(842-34-48)/im.height,1.5);pg.drawImage(im,{x:(595-im.width*k)/2,y:(842-34-im.height*k)/2,width:im.width*k,height:im.height*k});continue}catch(e){}}
        miss++;pg.drawText(san(c.nombre),{x:48,y:700,size:16,font:fb,color:rgb(.05,.1,.17)});pg.drawText(san(`Archivo registrado: ${c.file?c.file.name:'-'}`),{x:48,y:676,size:11,font:fr,color:rgb(.3,.37,.45)});
        pg.drawText('El archivo original no está en este navegador (dato de demostración).',{x:48,y:656,size:11,font:fr,color:rgb(.3,.37,.45)})}
      dl(await out.save());UI.toast(`Hoja de vida descargada con ${certs.length} ${certs.length===1?'anexo':'anexos'}`+(miss?` (${miss} de demostración)`:''))}
    catch(e){try{doc.save(name)}catch(_){}UI.toast('No pudimos unir los certificados; descargamos solo la hoja de vida.','err')}},
  empForm(){const e=myEmp();Fm.init(e?{ruc:e.ruc,razon:e.razon,comercial:e.comercial,sector:e.sector,tamano:e.tamano,ciudad:e.ciudad,telefono:e.telefono,direccion:e.direccion,web:e.web,druc:e.docs.ruc,dnom:e.docs.nombramiento,dlogo:e.docs.logo}:{telefono:me().celular});V.step=1;V.prev=[];V.view='eform';this.render();window.scrollTo(0,0)},
  eStep(n){V.step=n;this.render();window.scrollTo(0,0)},
  eNext(){const f=document.querySelector('main form');if(!Fm.all(f))return;
    if(V.step===1){const dup=D.empresas.find(e=>e.ruc===Fm.data.ruc&&e.id!==me().empresaId);if(dup){Fm.show('ruc','Este RUC ya está registrado por otra cuenta. Si es tu empresa, contacta a la unidad de vinculación.');return}return this.eStep(2)}
    UI.modal({title:'¿Enviar a verificación?',body:'La universidad revisará los datos y documentos en máximo 48 horas laborables. Te avisaremos por notificación.',ok:'Enviar',onOk:()=>{
      const d=Fm.data,u=me();const data={ruc:d.ruc,razon:d.razon.trim(),comercial:d.comercial.trim(),sector:d.sector,tamano:d.tamano,ciudad:d.ciudad,telefono:d.telefono,direccion:d.direccion.trim(),web:(d.web||'').trim(),docs:{ruc:d.druc,nombramiento:d.dnom,...(d.dlogo?{logo:d.dlogo}:{})},estado:'pendiente',motivo:null,solicitud:iso(t0()),revision:null};
      let e=myEmp();if(e){const re=e.estado==='rechazada';Object.assign(e,data);e.check={};(e.hist=e.hist||[]).push({t:re?'Solicitud reenviada':'Datos actualizados',f:iso(t0()),by:u.nombres+' '+u.apellidos})}else{e={id:uid('c'),color:PAL[D.empresas.length%PAL.length],hist:[{t:'Solicitud enviada',f:iso(t0()),by:u.nombres+' '+u.apellidos}],...data};D.empresas.push(e);u.empresaId=e.id}
      admNotify(`Nueva empresa por verificar: ${e.razon}.`,'aempresas','emp');save();Fm.init({});App.nav('einicio');UI.toast('Solicitud enviada. Estado: Pendiente')}})},
  vacForm(id){const e=myEmp();if(!e||e.estado!=='aprobada'){UI.toast('Tu empresa debe estar Aprobada para publicar vacantes','err');return}if(!can('vac')){UI.toast('No tienes permiso para crear vacantes. Pídeselo al representante.','err');return}
    const v=id?vacOf(id):null;Fm.init(v?{__edit:id,titulo:v.titulo,tipo:v.tipo,modalidad:v.modalidad,ciudad:v.ciudad,plazas:String(v.plazas),salMin:v.salMin,salMax:v.salMax,cierre:dmy(v.cierre),desc:v.desc,requisitos:v.requisitos,carreras:[...v.carreras],comps:[...v.competencias]}:{carreras:[],comps:[],ciudad:e.ciudad});V.prev=[];V.vstep=1;V.view='vform';this.render();window.scrollTo(0,0)},
  vStep(n){V.vstep=n;this.render();window.scrollTo(0,0);const h=document.querySelector('main h1');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}},
  vNext(){const f=document.querySelector('main form');const st=V.vstep||1;let ok=Fm.all(f);
    if(st===2){if(!Fm.data.carreras.length){Fm.show('carreras','Elige al menos una carrera.');ok=false}if(Fm.data.comps.length<2){Fm.show('vcomp',`Agrega al menos 2 competencias (tienes ${Fm.data.comps.length}).`);ok=false}}
    if(!ok){if(!document.querySelector('[aria-invalid="true"]'))UI.toast('Revisa los campos marcados en rojo','err');return}
    if(st<3)return this.vStep(st+1);this.vSave()},
  vcCar(c){const a=Fm.data.carreras;const i=a.indexOf(c);i<0?a.push(c):a.splice(i,1);Fm.show('carreras','');drawVF()},
  vcAddName(n){if(Fm.data.comps.some(c=>norm(c)===norm(n)))return Fm.show('vcomp',`“${n}” ya está agregada.`);if(Fm.data.comps.length>=8)return Fm.show('vcomp','Puedes agregar hasta 8 competencias.');Fm.data.comps.push(n);Fm.show('vcomp','');drawVF()},
  vcAdd(){const i=document.getElementById('vcn'),n=i.value.trim();if(!n)return Fm.show('vcomp','Escribe una competencia o elige una de la lista.');
    if(Fm.data.comps.some(c=>norm(c)===norm(n)))return Fm.show('vcomp',`“${n}” ya está agregada.`);if(Fm.data.comps.length>=8)return Fm.show('vcomp','Puedes agregar hasta 8 competencias.');
    Fm.data.comps.push(n);i.value='';Fm.show('vcomp','');drawVF();i.focus()},
  vSave(){const u=me(),tit=isTit(u),T=titOf(myEmp().id);
    UI.modal({title:tit?'¿Enviar a revisión?':'¿Enviar a tu representante?',body:tit?'El equipo administrador de la ULEAM revisará la vacante antes de publicarla.':`<b>${esc(uname(T))}</b>, representante de la empresa, revisará la vacante. Si la aprueba, pasará a la ULEAM para su publicación.`,ok:'Enviar',onOk:()=>{
      const d=Fm.data,e=myEmp();const data={titulo:d.titulo.trim(),tipo:d.tipo,modalidad:d.modalidad,ciudad:d.ciudad,plazas:+d.plazas,salMin:d.salMin,salMax:d.salMax,cierre:iso(fromDmy(d.cierre)),competencias:d.comps,carreras:d.carreras,desc:d.desc.trim(),requisitos:d.requisitos.trim(),estado:tit?'revision':'aprobacion',motivo:null,rechPor:null,...(tit?{aprobadaPor:u.id}:{})};
      if(d.__edit)Object.assign(vacOf(d.__edit),data);else D.vacantes.push({id:uid('v'),empresaId:e.id,creada:iso(t0()),creadaPor:u.id,...data});
      act(e.id,`${d.__edit?'Editó':'Creó'} la vacante «${data.titulo}»`);if(tit)admNotify(`Vacante por moderar: ${data.titulo}.`,'avacantes','vac');else notify(T.id,`${uname(u)} envió la vacante “${data.titulo}” para tu aprobación.`,'evacantes');
      save();Fm.init({});V.tab='';App.nav('evacantes');UI.toast(tit?'Vacante enviada. Estado: En revisión':'Vacante enviada a tu representante. Estado: Por aprobar')}})},
  /* El representante aprueba o devuelve las vacantes que crean sus colaboradores. */
  vacApprove(id){const v=vacOf(id),c=userOf(v.creadaPor);
    UI.modal({title:'¿Aprobar y enviar a la ULEAM?',body:`<b>${esc(v.titulo)}</b>${c?' · creada por '+esc(uname(c)):''}. La ULEAM la revisará antes de publicarla.`,ok:'Aprobar y enviar',onOk:()=>{v.estado='revision';v.aprobadaPor=D.session;act(v.empresaId,`Aprobó la vacante «${v.titulo}» y la envió a la ULEAM`);
      if(c&&c.id!==D.session)notify(c.id,`${me().nombres} aprobó tu vacante “${v.titulo}”. Ahora la revisa la ULEAM.`,'evacantes');admNotify(`Vacante por moderar: ${v.titulo}.`,'avacantes','vac');save();App.render();
      UI.toast('Vacante aprobada y enviada a la ULEAM','ok',{label:'Deshacer',fn:()=>{v.estado='aprobacion';delete v.aprobadaPor;save();App.render()}})}})},
  vacReturn(id){const v=vacOf(id),c=userOf(v.creadaPor);
    this.reasonModal('Devolver vacante','tu colaborador en la vacante','Ej.: Ajusta el rango salarial; para pasantías pagamos 250 USD.',m=>{v.estado='rechazada';v.motivo=m;v.rechPor='empresa';
      if(c)notify(c.id,`${me().nombres} devolvió tu vacante “${v.titulo}” con observaciones.`,'evacantes');save();App.render();UI.toast('Vacante devuelta con tus observaciones','info')},'Devolver')},
  reasonModal(title,what,ph,cb,okL){Fm.init({});UI.modal({title,ok:okL||'Rechazar',danger:true,body:`<p class="muted" style="margin-bottom:12px">Explica qué debe corregir ${what}. Lo verá en su cuenta.</p>${fld({id:'motivo',label:'Motivo del rechazo',req:true,lab:'el motivo',rows:3,max:300,ds:'data-min="15"',ph})}`,onOk:m=>{if(!Fm.all(m))return false;cb(Fm.data.motivo.trim())}})},
  modEmp(id,ok){const e=empOf(id);const eu=titOf(id);const H=(t,c,m)=>{(e.hist=e.hist||[]).push({t,f:iso(t0()),by:uname(me()),c,m})};
    if(ok){const ct=eu;const auto=!Val.ruc(e.ruc)&&e.docs.ruc&&e.docs.nombramiento&&ct&&ct.verificado;const man=e.check&&e.check.razon&&e.check.rep&&e.check.act;
      if(!auto||!man){UI.toast('Completa la lista de verificación antes de aprobar','err');if(V.view!=='aempdet')App.go('aempdet',id);return}
      UI.modal({title:'¿Aprobar empresa?',body:`<b>${esc(e.razon)}</b> podrá publicar vacantes de inmediato y recibirá una notificación.`,ok:'Aprobar',onOk:()=>{e.estado='aprobada';e.revision=iso(t0());e.motivo=null;H('Empresa aprobada','ok');if(eu)notify(eu.id,'¡Tu empresa fue aprobada! Ya puedes publicar vacantes.','evacantes');save();App.render();UI.toast('Empresa aprobada','ok',{label:'Deshacer',fn:()=>{e.estado='pendiente';e.revision=null;e.hist.pop();save();App.render()}})}})}
    else this.reasonModal('Rechazar empresa','la empresa','Ej.: El nombramiento no corresponde al representante registrado.',m=>{e.estado='rechazada';e.motivo=m;e.revision=iso(t0());H('Solicitud rechazada','red',m);if(eu)notify(eu.id,'Tu solicitud de empresa fue rechazada. Revisa el motivo.','einicio');save();App.render();UI.toast('Empresa rechazada; se notificó el motivo','info')})},
  suspend(id){const e=empOf(id);const eu=titOf(id);
    this.reasonModal('Revocar aprobación','la empresa','Ej.: Se recibieron denuncias de ofertas que solicitan pagos a los candidatos.',m=>{e.estado='rechazada';e.motivo=m;(e.hist=e.hist||[]).push({t:'Aprobación revocada',f:iso(t0()),by:uname(me()),c:'red',m});
      D.vacantes.filter(v=>v.empresaId===id&&v.estado==='publicada').forEach(v=>v.estado='cerrada');empNotify(id,'La aprobación de tu empresa fue revocada. Revisa el motivo.','einicio');save();App.render();UI.toast('Aprobación revocada; sus vacantes se retiraron','info')})},
  ck(id,k,v){const e=empOf(id);e.check=e.check||{};e.check[k]=v;save();const y=window.scrollY;App.render();window.scrollTo(0,y)},
  note(id,v){const e=empOf(id);e.nota=v;save();const n=document.getElementById('nsave');if(n){n.textContent='Guardando…';clearTimeout(this._n);this._n=setTimeout(()=>n.textContent='Guardado',400)}},
  doc(id,k){const e=empOf(id),d=e.docs[k];const L={ruc:'Certificado de RUC',nombramiento:'Nombramiento del representante legal',logo:'Logotipo'}[k];
    UI.modal({title:L,noOk:true,wide:true,body:`<p class="muted small" style="margin-bottom:12px">${esc(d.name)} · ${kb(d.size)} · subido el ${dmy(e.solicitud)}</p><div class="docprev"><div class="docpage">${k==='logo'?logo(e,120).replace('class="logo"','class="logo" style="margin:auto"'):`<b style="font-size:13px">${esc(L.toUpperCase())}</b><span class="small">${esc(e.razon)}</span><span class="small muted">RUC ${esc(e.ruc)}</span>${'<i></i>'.repeat(3)}<i style="width:70%"></i>${'<i></i>'.repeat(4)}<i style="width:50%"></i>`}</div></div><p class="muted small" style="margin-top:10px">${ic('info')} Vista previa del documento que subió la empresa.</p>`})},
  modVac(id,ok){const v=vacOf(id);const nt=t=>{empNotify(v.empresaId,t,'evacantes','vac');if(v.creadaPor&&!isTit(userOf(v.creadaPor))&&!can('vac',userOf(v.creadaPor)))notify(v.creadaPor,t,'einicio')};const after=()=>{if(V.view==='vdetalle'){V.prev=[];V.view='avacantes'}save();App.render()};
    if(ok)UI.modal({title:'¿Publicar vacante?',body:`<b>${esc(v.titulo)}</b> será visible para todos los candidatos.`,ok:'Publicar',onOk:()=>{v.estado='publicada';v.rechPor=null;nt(`La vacante “${v.titulo}” fue publicada.`);
      D.users.filter(c=>c.rol==='candidato'&&v.carreras.includes((D.perfiles[c.id]||{}).carrera)).forEach(c=>{notify(c.id,`Nueva vacante para tu carrera: “${v.titulo}” en ${empOf(v.empresaId).comercial}.`,'vacantes');if(c.consent&&c.consent.avisos)mail(c.email,'Nueva vacante para tu carrera · Empleo ULEAM',esc(v.titulo)+' · '+esc(empOf(v.empresaId).comercial))});after();UI.toast('Vacante publicada','ok',{label:'Deshacer',fn:()=>{v.estado='revision';save();App.render()}})}});
    else this.reasonModal('Rechazar vacante','la empresa en su vacante','Ej.: La descripción incluye un requisito de edad, que no está permitido.',m=>{v.estado='rechazada';v.motivo=m;v.rechPor='uleam';nt(`La ULEAM rechazó la vacante “${v.titulo}”. Revisa el motivo.`);after();UI.toast('Vacante rechazada','info')})},
  /* Cerrar una vacante (empresa) o retirarla (admin): quienes no avanzaron reciben un aviso de cierre. */
  closeVac(id){const v=vacOf(id),adm=me().rol==='admin',pend=D.postulaciones.filter(p=>p.vacanteId===id&&['recibida','revision'].includes(p.estado));
    UI.modal({title:adm?'¿Retirar la vacante?':'¿Cerrar la vacante?',ok:adm?'Retirar':'Cerrar vacante',danger:true,body:`<b>${esc(v.titulo)}</b> dejará de ser visible para los candidatos.${pend.length?`<div class="alert" style="margin-top:12px">${ic('mail')}<span>${pend.length} ${pend.length===1?'persona sigue':'personas siguen'} en <b>Recibida</b> o <b>En revisión</b>. Les avisaremos que el proceso cerró, para que nadie se quede esperando. Las entrevistas y ofertas en curso no cambian.</span></div>`:''}`,
      onOk:()=>{const prevE=v.estado,snap=pend.map(p=>[p,p.estado,JSON.parse(JSON.stringify(p.hist))]);v.estado='cerrada';v.cerrada=iso(t0());act(v.empresaId,`${adm?'La ULEAM retiró':'Cerró'} la vacante «${v.titulo}»`);
        pend.forEach(p=>{p.estado='descartada';p.cierre=true;p.hist.push({e:'descartada',f:iso(t0())});notify(p.userId,`La vacante “${v.titulo}” se cerró. Gracias por postular: esta vez el proceso no continuó contigo.${p.pool?' Como diste tu permiso, la empresa podrá contactarte para futuras vacantes.':''}`,'postulaciones')});
        if(adm)empNotify(v.empresaId,`La ULEAM retiró la vacante “${v.titulo}” de la plataforma.`,'evacantes','vac');
        save();App.render();UI.toast(adm?'Vacante retirada':'Vacante cerrada'+(pend.length?'; se avisó a '+pend.length+(pend.length===1?' persona':' personas'):''),'info',{label:'Deshacer',fn:()=>{v.estado=prevE;snap.forEach(([p,e,h])=>{p.estado=e;p.hist=h;delete p.cierre});save();App.render()}})}})},
  /* ===== Equipos: kind 'emp' (colaboradores de empresa) o 'adm' (moderadores ULEAM) ===== */
  meEdit(){const x=me(),tit=isTit(x)||isPrin(x);Fm.init({enom:x.nombres,eape:x.apellidos,ecar:x.cargo||'',ecel:x.celular||''});
    UI.modal({title:'Mis datos',ok:'Guardar cambios',body:`${tit?`<p class="muted small" style="margin-bottom:12px">${esc(uname(x))} · cédula ${esc(x.cedula||'—')}. Como ${isTit(x)?'representante legal':'administrador principal'}, tu nombre y cédula están verificados por la ULEAM.${isTit(x)?' Si cambia la persona, usa <b>Transferir representación</b>.':''}</p>`:`<div class="r2">${fld({id:'enom',label:'Nombres',req:true,lab:'los nombres',max:60})}${fld({id:'eape',label:'Apellidos',req:true,lab:'los apellidos',max:60})}</div>`}
      ${fld({id:'ecar',label:'Cargo',req:true,lab:'el cargo',max:60})}${fld({id:'ecel',label:'Celular',v:'cel',req:true,lab:'el celular',mode:'numeric',fmt:'num',max:10,hint:'10 dígitos, empieza con 09'})}
      ${fld({id:'email_ro',label:'Correo',ro:true})}`,
      onOk:m=>{if(!Fm.all(m))return false;const d=Fm.data;if(!tit){x.nombres=d.enom.trim();x.apellidos=d.eape.trim()}x.cargo=d.ecar.trim();x.celular=d.ecel;(x.hist=x.hist||[]).push({t:'Datos actualizados por la propia persona',f:iso(t0())});if(x.empresaId)act(x.empresaId,'Actualizó sus datos de contacto');save();App.render();UI.toast('Datos guardados')}});
    const r=document.getElementById('email_ro');if(r)r.value=x.email},
  transfer(){const u=me(),e=myEmp();if(!isTit(u))return;const C=teamOf(e.id).filter(x=>x.erol==='colaborador'&&x.estado==='activo');
    if(e.transf&&e.transf.estado==='pendiente')return UI.toast('Ya hay una transferencia en verificación.','info');
    if(!C.length)return UI.modal({title:'Transferir representación',ok:'Entendido',body:`<p>Primero agrega a la nueva persona como colaboradora y espera a que active su cuenta. Luego podrás transferirle la representación.</p>`,onOk:()=>{}});
    Fm.init({});
    UI.modal({title:'Transferir representación',wide:true,ok:'Enviar a verificación',body:`<p class="muted small" style="margin-bottom:12px">La ULEAM verifica el nuevo nombramiento en máximo 48 h laborables. Mientras tanto sigues siendo el representante.</p>
      ${fld({id:'tto',label:'Nuevo representante',req:true,lab:'la persona',opts:C.map(x=>[x.id,uname(x)+' · '+(x.cargo||'')])})}
      ${fld({id:'tdoc',label:'Nombramiento del nuevo representante',v:'pdf',req:true,lab:'el nombramiento en PDF',hint:'PDF, máximo 5 MB'})}
      ${fld({id:'tme',label:'Tu cuenta después del cambio',req:true,lab:'qué pasa con tu cuenta',opts:[['colab','Sigo en el equipo como colaborador'],['off','Desactivar mi acceso']]})}
      ${chk('tdecl',`Declaro que el nombramiento es auténtico y que la persona elegida representa legalmente a <b>${esc(e.razon)}</b>.`,'Confirma la declaración.')}`,
      onOk:m=>{if(!Fm.all(m))return false;const d=Fm.data,to=userOf(d.tto);e.transf={de:u.id,a:to.id,doc:d.tdoc,me:d.tme,f:iso(t0()),estado:'pendiente'};
        (e.hist=e.hist||[]).push({t:`Transferencia de representación solicitada a ${uname(to)}`,f:iso(t0())});act(e.id,`Solicitó transferir la representación a ${uname(to)}`);
        admNotify(`${e.comercial} solicita cambiar de representante.`,'aempresas','emp');notify(to.id,`${u.nombres} te propuso como representante de ${e.comercial}. La ULEAM lo está verificando.`,'eequipo');save();App.render();UI.toast('Solicitud enviada a la ULEAM')}})},
  transfOk(eid,ok){const e=empOf(eid),t=e.transf;if(!t)return;const de=userOf(t.de),a=userOf(t.a),now=iso(t0());
    const go=mot=>{t.estado=ok?'aprobada':'rechazada';t.rev=now;t.por=D.session;
      if(ok){delete a.perms;a.erol='titular';de.erol='colaborador';if(t.me==='off'){de.estado='suspendido'}else{de.estado='activo';de.perms={vac:true,ats:true,ent:true}}e.docs.nombramiento=t.doc;
        e.hist.push({t:`Nuevo representante: ${uname(a)}`,f:now});act(e.id,`${uname(a)} es el nuevo representante`);notify(a.id,`Ahora eres el representante de ${e.comercial}.`,'einicio');notify(de.id,t.me==='off'?`La representación pasó a ${uname(a)}. Tu acceso quedó desactivado.`:`La representación pasó a ${uname(a)}. Sigues en el equipo como colaborador.`,null)}
      else{t.motivo=mot;e.hist.push({t:'Transferencia de representación no aprobada',f:now});notify(de.id,`La ULEAM no aprobó el cambio de representante: ${mot}`,'eequipo')}
      save();App.render();UI.toast(ok?'Representante actualizado':'Transferencia rechazada')};
    if(ok)return UI.modal({title:'¿Aprobar el cambio de representante?',ok:'Aprobar',body:`<p><b>${esc(uname(a))}</b> pasará a ser el representante de ${esc(e.comercial)}.</p>`,onOk:()=>go()});
    Fm.init({});UI.modal({title:'Rechazar transferencia',ok:'Rechazar',danger:true,body:fld({id:'tmot',label:'Motivo',req:true,lab:'el motivo',rows:3,max:300,ph:'Ej.: El nombramiento no está vigente.'}),onOk:m=>{if(!Fm.all(m))return false;go(Fm.data.tmot.trim())}})},
  memForm(kind,id){const x=id?userOf(id):null,P=kind==='emp'?EPERM:APERM,e=myEmp(),me_=me(),dom=domOf(me_.email),lock=!!x&&!['pendiente','rechazado'].includes(x.estado);
    if(kind==='emp'?!isTit(me_):!isPrin(me_))return UI.toast('Solo '+(kind==='emp'?'el representante':'el administrador principal')+' puede gestionar el equipo.','err');
    Fm.init(x?{mnom:x.nombres,mape:x.apellidos,mced:x.cedula||'',mmail:x.email,mcar:x.cargo||''}:{});const pm=x?(x.perms||x.aperms||{}):null;
    UI.modal({title:x?(lock?'Cargo y permisos':'Corregir y reenviar'):kind==='emp'?'Agregar colaborador':'Agregar moderador',wide:true,
      ok:x?(lock?'Guardar cambios':'Reenviar a verificación'):kind==='emp'?'Crear y enviar a verificación':'Crear y enviar invitación',
      body:`${!x?`<div class="alert" style="margin-bottom:14px">${ic('info')}<span>${kind==='emp'?`La ULEAM verificará que esta persona trabaja en <b>${esc(e.comercial)}</b>. Luego recibirá un correo para activar su cuenta y crear su propia contraseña.`:'La persona recibirá un correo para activar su cuenta y crear su propia contraseña.'}</span></div>`:''}
        ${x&&x.estado==='rechazado'&&x.motivo?`<div class="alert err" style="margin-bottom:14px">${ic('alert')}<span><b>Motivo de la ULEAM:</b> ${esc(x.motivo)}</span></div>`:''}
        ${lock?`<p class="muted small" style="margin-bottom:12px">${esc(uname(x))} · ${esc(x.email)}. Sus datos personales solo los puede cambiar la propia persona.</p>`:`<div class="r2">${fld({id:'mnom',label:'Nombres',req:true,lab:'los nombres',max:60,ac:'off'})}${fld({id:'mape',label:'Apellidos',req:true,lab:'los apellidos',max:60,ac:'off'})}</div>
        <div class="r2">${fld({id:'mced',label:'Cédula',v:'cedula',req:true,lab:'la cédula',mode:'numeric',fmt:'num',max:10,hint:'10 dígitos, sin guiones'})}${fld({id:'mmail',label:kind==='emp'?'Correo corporativo':'Correo institucional',v:'email',req:true,lab:'el correo',type:'email',fmt:'email',max:120,ac:'off',hint:kind==='emp'?`De preferencia @${esc(dom)}: así la ULEAM lo verifica más rápido.`:`Debe terminar en @${esc(dom)}.`})}</div>`}
        ${fld({id:'mcar',label:'Cargo',req:true,lab:'el cargo',max:60,ph:kind==='emp'?'Ej.: Analista de selección':'Ej.: Analista de vinculación'})}
        <div class="field" id="w-mperm"><span class="flabel">Qué puede hacer</span><div class="grid permgrid">${Object.entries(P).map(([k,[t,dd]])=>`<label class="cbox"><input type="checkbox" name="mperm" value="${k}" ${!pm||pm[k]?'checked':''} onchange="Fm.show('mperm','')"><span><b>${t}</b><br><span class="muted small">${dd}</span></span></label>`).join('')}</div>
          <span class="hint">${kind==='emp'?'Nunca podrá editar los datos de la empresa, la agenda ni el equipo: eso es solo tuyo.':'Nunca podrá gestionar el equipo administrador.'}</span><span class="err-msg" id="e-mperm" role="alert"></span></div>
        ${kind==='emp'&&!lock?chk('mdecl',`Declaro que esta persona trabaja en <b>${esc(e.comercial)}</b> y la autorizo a gestionar procesos de selección en su nombre.`,'Confirma que la persona trabaja en tu empresa.'):''}`,
      onOk:m=>{let ok=Fm.all(m);const d=Fm.data,perms={};m.querySelectorAll('input[name=mperm]').forEach(i=>perms[i.value]=i.checked);
        if(!Object.values(perms).some(Boolean)){Fm.show('mperm','Elige al menos un permiso.');ok=false}
        const em=lock?x.email:(d.mmail||'').trim().toLowerCase();
        if(!lock&&!document.querySelector(`#w-${'mmail'}.err`)&&D.users.some(u=>u.email===em&&u.id!==id)){Fm.show('mmail','Ya existe una cuenta con este correo.');ok=false}
        if(!lock&&!document.querySelector(`#w-${'mmail'}.err`)&&kind==='adm'&&domOf(em)!==dom){Fm.show('mmail',`Usa un correo institucional que termine en @${dom}.`);ok=false}
        if(!lock&&!document.querySelector(`#w-${'mced'}.err`)&&D.users.some(u=>u.cedula===d.mced&&u.id!==id&&(kind==='emp'?u.empresaId===e.id:u.rol==='admin'))){Fm.show('mced','Esta persona ya tiene una cuenta en tu equipo.');ok=false}
        if(!ok)return false;const pk=kind==='emp'?'perms':'aperms',now=iso(t0());
        if(lock){x.cargo=d.mcar.trim();x[pk]=perms;(x.hist=x.hist||[]).push({t:'Cargo y permisos actualizados por '+uname(me_),f:now});notify(x.id,`${me_.nombres} actualizó tus permisos.`,null);save();App.render();UI.toast('Cambios guardados. Se aplican en su próxima acción.');return}
        const data={nombres:d.mnom.trim(),apellidos:d.mape.trim(),cedula:d.mced,email:em,cargo:d.mcar.trim(),[pk]:perms};let n=x;
        if(n){Object.assign(n,data,{estado:'pendiente',motivo:null,solicitud:now});n.hist.push({t:'Datos corregidos y reenviados por '+uname(me_),f:now})}
        else{n={id:uid('u'),rol:kind==='emp'?'empresa':'admin',...(kind==='emp'?{erol:'colaborador',empresaId:e.id}:{arol:'moderador'}),pass:'',verificado:false,creado:now,creadoPor:me_.id,solicitud:now,estado:kind==='emp'?'pendiente':'porActivar',hist:[{t:'Cuenta creada por '+uname(me_),f:now}],...data};D.users.push(n)}
        if(kind==='emp'){admNotify(`Colaborador por verificar: ${uname(n)} (${e.comercial}).`,'aempresas','emp');mail(n.email,`${e.comercial} te agregó a su equipo · Empleo ULEAM`,`Hola ${esc(n.nombres)}: ${esc(uname(me_))} te agregó como <b>${esc(n.cargo)}</b>. La ULEAM verificará la solicitud y te enviaremos otro correo para activar tu cuenta.`)}
        else this.sendAct(n);
        save();App.render();UI.toast(kind==='emp'?'Enviado a verificación de la ULEAM (máximo 48 h laborables)':'Cuenta creada. Enviamos la invitación para activarla.')}})},
  sendAct(x,again){mail(x.email,'Activa tu cuenta · Empleo ULEAM',`Hola ${esc(x.nombres)}: tu cuenta en ${esc(x.empresaId?empOf(x.empresaId).comercial:'la Unidad de Vinculación ULEAM')} está lista. Crea tu contraseña para empezar:<p style="margin:10px 0"><button type="button" class="btn btn-pri btn-sm" onclick="UI.close();App.actLink('${x.id}')">Crear mi contraseña</button></p><p class="small muted">Si no solicitaste esta cuenta, ignora este correo.`);
    if(again){save();UI.toast('Invitación reenviada a '+x.email,'ok',{label:'Ver correo',fn:()=>UI.inbox(x.email)})}},
  memToggle(id){const x=userOf(id),on=x.estado==='activo';const ents=D.postulaciones.filter(p=>p.ent&&p.ent.por===id&&['pendiente','confirmada','reprog'].includes(p.ent.estado)&&daysTo(p.ent.fecha)>=0).length;
    UI.modal({title:on?'¿Suspender el acceso?':'¿Reactivar el acceso?',ok:on?'Suspender':'Reactivar',danger:on,
      body:on?`<b>${esc(uname(x))}</b> no podrá entrar a la plataforma. Las vacantes y procesos que gestionó se conservan.${ents?`<div class="alert warn" style="margin-top:12px">${ic('alert')}<span>Tiene ${ents} ${ents===1?'entrevista próxima':'entrevistas próximas'} como entrevistador. Reprográmalas con otra persona.</span></div>`:''}`:`<b>${esc(uname(x))}</b> podrá volver a entrar con los mismos permisos.`,
      onOk:()=>{const prev=x.estado;x.estado=on?'suspendido':'activo';x.hist.push({t:(on?'Acceso suspendido por ':'Acceso reactivado por ')+uname(me()),f:iso(t0()),c:on?'red':'ok'});save();App.render();
        UI.toast(on?'Acceso suspendido':'Acceso reactivado',on?'info':'ok',{label:'Deshacer',fn:()=>{x.estado=prev;x.hist.pop();save();App.render()}})}})},
  memDel(id){const x=userOf(id);UI.modal({title:'¿Eliminar esta cuenta?',ok:'Eliminar',danger:true,body:`Se eliminará la cuenta de <b>${esc(uname(x))}</b>, que todavía no se ha activado. Podrás crearla de nuevo cuando quieras.`,
    onOk:()=>{D.users=D.users.filter(u=>u.id!==id);save();App.render();UI.toast('Cuenta eliminada','info')}})},
  colabMod(id,ok){const x=userOf(id),e=empOf(x.empresaId),T=titOf(e.id);
    if(ok)UI.modal({title:'¿Verificar al colaborador?',ok:'Verificar',body:`<b>${esc(uname(x))}</b> podrá activar su cuenta en <b>${esc(e.comercial)}</b> como ${esc(x.cargo)}. Le enviaremos la invitación por correo.`,
      onOk:()=>{x.estado='porActivar';x.revision=iso(t0());x.hist.push({t:'Verificado por '+uname(me()),f:iso(t0()),c:'ok'});this.sendAct(x);if(T)notify(T.id,`La ULEAM verificó a ${uname(x)}. Le enviamos un correo para que active su cuenta.`,'eequipo');save();App.render();UI.toast('Colaborador verificado. Se le envió la invitación.')}});
    else this.reasonModal('Rechazar colaborador','el representante sobre esta persona','Ej.: El correo no pertenece al dominio de la empresa; envíe uno corporativo.',m=>{x.estado='rechazado';x.motivo=m;x.hist.push({t:'Rechazado por '+uname(me()),f:iso(t0()),c:'red',m});if(T)notify(T.id,`La ULEAM no verificó a ${uname(x)}. Revisa el motivo en Equipo.`,'eequipo');save();App.render();UI.toast('Colaborador rechazado; se notificó al representante','info')})},
  reset(){UI.close();UI.modal({title:'¿Restaurar datos iniciales?',body:'Se borrarán las cuentas, postulaciones y cambios hechos en este navegador. Se cerrará la sesión.',ok:'Restaurar',danger:true,onOk:()=>{D=seed();save();Fm.init({});App.nav('landing');UI.toast('Datos restaurados')}})}
};
Object.assign(App,AppT);
window.addEventListener('scroll',()=>{if(document.body.classList.contains('landing'))document.body.classList.toggle('solid',window.scrollY>window.innerHeight-80)},{passive:true});
window.App=App;window.UI=UI;window.Fm=Fm;window.Ed=Ed;window.V=V;window.drawVF=drawVF;
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&document.getElementById('layer').innerHTML){UI.close();return}
  if(e.key==='/'&&!/input|textarea|select/i.test(document.activeElement.tagName)){e.preventDefault();const hs=document.getElementById('hs-q');if(hs&&hs.offsetParent){hs.focus();hs.select()}else if(V.view==='vacantes')document.getElementById('q')?.focus();else{App.nav('vacantes');setTimeout(()=>document.getElementById('q')?.focus(),50)}}
});
if(D.session&&me()){V.view=navItems()[0][0];App.reminders()}
try{const sp=localStorage.getItem('empleo-uleam-side');if(sp==='c'||(sp===null&&innerWidth<1200))document.body.classList.add('side-c')}catch(e){if(innerWidth<1200)document.body.classList.add('side-c')}
App.render();
/* Ventanas emergentes: misma regla de iconos que las pantallas */
(()=>{const L=document.getElementById('layer');if(!L)return;new MutationObserver(()=>{L.querySelectorAll('.btn').forEach(b=>{if(b.classList.contains('keep-ic'))return;if(b.textContent.replace(/\s+/g,'').length>2)b.querySelectorAll(':scope>svg.i').forEach(x=>x.remove())})}).observe(L,{childList:true,subtree:true})})();
/* ===== Paginación global: listas y tablas largas se muestran por páginas (sin desplazarse) ===== */
const PG={sel:[['main .tbl tbody',8],['main .vlist',4],['main .pl-l',5],['main .mems',8],['main .bk-c',6],['main .plist',6],['main .mod-l',6]],busy:false,
  run(){if(PG.busy)return;PG.busy=true;try{
    PG.sel.forEach(([q,n],qi)=>document.querySelectorAll(q).forEach((box,bi)=>{
      const inside=box.matches('.vlist,.pl-l');const items=[...box.children].filter(x=>!x.classList.contains('pgx')&&!x.classList.contains('pager'));const key=V.view+':'+qi+':'+bi;
      let nav=inside?box.querySelector(':scope>.pager'):(box.nextElementSibling&&box.nextElementSibling.classList.contains('pager')?box.nextElementSibling:null);
      if(box.tagName==='TBODY'){const t=box.closest('.tblw')||box.closest('table');nav=t.nextElementSibling&&t.nextElementSibling.classList.contains('pager')?t.nextElementSibling:null}
      const pages=Math.ceil(items.length/n);
      if(pages<=1){items.forEach(x=>x.style.display='');if(nav)nav.remove();return}
      V.pg=V.pg||{};let p=Math.min(V.pg[key]||1,pages);
      const sel=items.findIndex(x=>x.getAttribute('aria-current')==='true'||x.classList.contains('sel'));
      if(!V.pg[key]&&sel>=0)p=Math.floor(sel/n)+1;
      items.forEach((x,i)=>x.style.display=(i>=(p-1)*n&&i<p*n)?'':'none');
      const h=`<button type="button" aria-label="Página anterior" ${p===1?'disabled':''} data-p="${p-1}">←</button>${Array.from({length:pages},(_,i)=>`<button type="button" data-p="${i+1}" ${i+1===p?'aria-current="page"':''}>${i+1}</button>`).join('')}<button type="button" aria-label="Página siguiente" ${p===pages?'disabled':''} data-p="${p+1}">→</button><span class="pg-i">${(p-1)*n+1}–${Math.min(p*n,items.length)} de ${items.length}</span>`;
      if(!nav){const li=inside&&box.getAttribute('role')==='list';nav=document.createElement(li?'div':'nav');if(li)nav.setAttribute('role','listitem');nav.className='pager';nav.setAttribute('aria-label','Paginación');if(inside)box.appendChild(nav);else{const anchor=box.tagName==='TBODY'?(box.closest('.tblw')||box.closest('table')):box;anchor.after(nav)}}
      nav.innerHTML=h;nav.onclick=ev=>{const b=ev.target.closest('button[data-p]');if(!b||b.disabled)return;V.pg[key]=+b.dataset.p;PG.run();const a=box.tagName==='TBODY'?box.closest('.tblw'):box;(a||box).scrollIntoView({block:'nearest',behavior:'smooth'})};
    }))}finally{PG.busy=false}}};
(()=>{const M=document.getElementById('main');if(!M)return;let t;let last=V.view;new MutationObserver(ms=>{if(PG.busy)return;if(ms.every(m=>(m.target.closest&&m.target.closest('.pager'))||[...m.addedNodes,...m.removedNodes].every(n=>n.nodeType!==1||n.classList.contains('pager'))))return;clearTimeout(t);t=setTimeout(()=>{if(V.view!==last){V.pg={};last=V.view}PG.run()},20)}).observe(M,{childList:true,subtree:true})})();
/* ---------- Formularios dentro de marcos aislados (vista previa de Figma, iframes con sandbox) ----------
   Sin el permiso allow-forms el navegador no dispara «submit» y el registro o el inicio de sesión no avanzan.
   Se entrega el evento a mano: el clic en el botón de envío y Enter en un campo llaman al onsubmit del formulario. */
(()=>{const fire=f=>f.dispatchEvent(new Event('submit',{cancelable:true}));
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b||!b.form||b.disabled||(b.getAttribute('type')||'submit')!=='submit')return;e.preventDefault();fire(b.form)});
  document.addEventListener('keydown',e=>{const t=e.target;if(e.key!=='Enter'||e.isComposing||!t.form||t.tagName!=='INPUT'||/^(button|submit|checkbox|radio|file|reset)$/.test(t.type))return;e.preventDefault();fire(t.form)});
})();
