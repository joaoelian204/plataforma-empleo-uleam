/* ==================================================================
   Empleo ULEAM · Pantallas públicas: inicio, carrusel, inicio de sesión y registro (F1)
   Responsable: Integrante 3
   
   ================================================================== */

/* =================== VISTAS PÚBLICAS =================== */
const carBg=k=>`<svg class="car-bg" viewBox="0 0 1200 460" preserveAspectRatio="${k==='a'?'xMidYMid':k===2?'xMaxYMid':'xMinYMid'} slice" aria-hidden="true"><rect width="1200" height="460" fill="#0059A8"/>
  <g fill="none" stroke="#00439A" stroke-width="78">${[260,480,700,920,1140,1360].map(r=>`<circle cx="-160" cy="760" r="${r}"/>`).join('')}</g>
  ${k===2?`<circle cx="1120" cy="170" r="84" fill="#B4EFED"/><path d="M1250 120 C1060 200 1010 330 1080 520" fill="none" stroke="#C6296C" stroke-width="34" stroke-linecap="round"/><path d="M1240 60 C1010 160 960 320 1020 520" fill="none" stroke="#46A4FF" stroke-width="5"/>`
   :k==='a'?`<circle cx="650" cy="170" r="92" fill="#B4EFED" opacity=".9"/><path d="M830 40 C760 60 735 110 742 175" fill="none" stroke="#C6296C" stroke-width="20" stroke-linecap="round"/><path d="M830 10 C740 40 705 110 712 190" fill="none" stroke="#46A4FF" stroke-width="3"/>`
   :k===1?`<path d="M-60 360 C140 330 230 400 260 520" fill="none" stroke="#C6296C" stroke-width="30" stroke-linecap="round"/>`
   :`<circle cx="60" cy="140" r="70" fill="#B4EFED"/><path d="M-60 330 C160 300 260 380 300 520" fill="none" stroke="#C6296C" stroke-width="34" stroke-linecap="round"/><path d="M1260 -20 C1060 80 1040 260 1140 480" fill="none" stroke="#46A4FF" stroke-width="5"/><path d="M1240 300 C1150 330 1110 400 1120 480" fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round"/>`}</svg>`;
Vw.landing=()=>{
  const pub=D.vacantes.filter(v=>v.estado==='publicada'&&daysTo(v.cierre)>=0).sort((a,b)=>b.creada.localeCompare(a.creada));
  const ve=D.empresas.filter(e=>e.estado==='aprobada').length;const pv=pub[0];
  const slides=[
   `${carBg(1)}<img class="s1-girl" src="${GIRL}" alt=""><div class="car-in s1"><div class="s1-txt">
     <p class="s1-lock"><span class="mark" style="width:40px;height:40px" aria-hidden="true"></span><b>ULEAM</b><span class="sep" aria-hidden="true"></span><span>Para estudiantes<br>y graduados</span></p>
     <p class="s1-a"><span class="thin">Encuentra</span><span class="scr">tu primer</span></p>
     <h2 class="s1-big"><span class="spark">EMPLEO</span></h2>
     <p class="s1-b">Pasantías y prácticas</p>
     <p class="s1-c">con empresas <b>verificadas por la ULEAM</b></p>
     <button type="button" class="s1-btn" onclick="App.nav('vacantes')">VER VACANTES</button></div></div>`,
   `${carBg(2)}<div class="car-in s2f"><div class="s2f-h"><span class="eyebrow">Gratis para estudiantes y graduados ULEAM</span><h2 class="big">Busca por tu facultad</h2><p class="lead">Elige tu área y mira las vacantes para tu carrera.</p><button type="button" class="s2f-all" onclick="App.nav('vacantes')">Ver todas las vacantes ${ic('chevR')}</button></div>
     <div class="s2f-g">${Object.keys(FACULTADES).map(f=>{const n=pub.filter(v=>v.carreras.some(c=>CARRERAS[c]===f)).length;return `<button type="button" class="fac" style="--fc:${FACCOL[f]}" onclick="V.fac='${esc(f)}';V.car='all';App.nav('vacantes')"><span class="fac-ic" aria-hidden="true">${ic(FACIC[f]||'grad')}</span><span class="fac-t"><span class="fac-k">Facultad de</span><span class="fac-n">${esc(f)}</span><span class="fac-s"><b>${n} ${n===1?'vacante':'vacantes'}</b> · ${FACULTADES[f].length} carreras</span></span><span class="fac-go" aria-hidden="true">${ic('chevR')}</span></button>`}).join('')}</div></div>`,
   `<svg class="car-bg" viewBox="0 0 1200 460" preserveAspectRatio="xMinYMax slice" aria-hidden="true" style="z-index:0"><path d="M-80 330 C150 290 280 360 330 520" fill="none" stroke="#C6296C" stroke-width="34" stroke-linecap="round"/><path d="M-80 372 C140 336 250 400 290 520" fill="none" stroke="#46A4FF" stroke-width="4"/></svg><div class="car-in s3n"><div class="s3-in"><p class="s3-k">Bienvenido a Empleo ULEAM</p><h2 class="s3-h">¿Qué necesitas?</h2><div class="s3-grid">
     <article class="need2 cand"><div class="need2-ill" aria-hidden="true"><svg viewBox="0 0 160 140" aria-hidden="true"><circle cx="84" cy="80" r="56" fill="#D5DAF0"/><path d="M134 22l2.4 5.6 5.6 2.4-5.6 2.4-2.4 5.6-2.4-5.6-5.6-2.4 5.6-2.4z" fill="#D83B16"/><circle cx="24" cy="36" r="4" fill="#1B7E94"/><g transform="rotate(-8 40 84)"><rect x="16" y="54" width="48" height="62" rx="6" fill="#fff" stroke="#C3CAE9" stroke-width="2"/><circle cx="30" cy="70" r="6.5" fill="#D5DAF0"/><rect x="41" y="66" width="17" height="4" rx="2" fill="#374696"/><rect x="41" y="73" width="12" height="3" rx="1.5" fill="#B9C1E6"/><rect x="24" y="85" width="32" height="3.5" rx="1.75" fill="#B9C1E6"/><rect x="24" y="93" width="27" height="3.5" rx="1.75" fill="#B9C1E6"/><rect x="24" y="101" width="32" height="3.5" rx="1.75" fill="#B9C1E6"/></g><circle cx="58" cy="110" r="10" fill="#258639"/><path d="M53.5 110l3.5 3.5 6-7" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M66 140c0-22 12-36 30-36s30 14 30 36z" fill="#374696"/><path d="M88 104l8 14 8-14z" fill="#fff"/><path d="M77 80c0-14 8-22 19-22s19 8 19 22v20c0 4-4 7-8 7H85c-4 0-8-3-8-7z" fill="#2B2340"/><rect x="90" y="90" width="12" height="15" rx="5" fill="#E2A98A"/><circle cx="96" cy="79" r="16" fill="#F2C4A6"/><path d="M80 76c2-9 8-14 16-14s14 5 16 14c-5-4-10-6-16-6s-11 2-16 6z" fill="#2B2340"/><path d="M96 46l27 10-27 10-27-10z" fill="#1F2A55"/><path d="M82 61v7c0 3 6 6 14 6s14-3 14-6v-7l-14 5z" fill="#1F2A55"/><path d="M121 57v15" stroke="#D83B16" stroke-width="2"/><circle cx="121" cy="74" r="3" fill="#D83B16"/><circle cx="90.5" cy="81" r="1.6" fill="#2B2340"/><circle cx="101.5" cy="81" r="1.6" fill="#2B2340"/><path d="M91.5 87c3 2.6 6.5 2.6 9 0" stroke="#2B2340" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg></div><div class="need2-b"><p class="need2-k">Estudiantes y graduados</p><h3>Busco empleo o pasantía</h3>
       <ul class="need2-l"><li>${ic('check')}Perfil por competencias y hoja de vida lista para enviar</li><li>${ic('check')}Postula con un clic y sigue cada etapa</li><li>${ic('check')}Gratis para la comunidad ULEAM</li></ul>
       <div class="need2-a"><button type="button" class="btn btn-pri" onclick="App.register('candidato')">Crear cuenta de candidato</button><button type="button" class="lnk" onclick="App.nav('vacantes')">Ver vacantes</button></div></div></article>
     <article class="need2 emp"><div class="need2-ill" aria-hidden="true"><svg viewBox="0 0 160 140" aria-hidden="true"><circle cx="80" cy="80" r="56" fill="#F6DDE2"/><rect x="18" y="40" width="42" height="88" rx="4" fill="#A42236"/><rect x="25" y="50" width="7" height="8" rx="1" fill="#fff" opacity=".9"/><rect x="25" y="63" width="7" height="8" rx="1" fill="#fff" opacity=".9"/><rect x="25" y="76" width="7" height="8" rx="1" fill="#fff" opacity=".9"/><rect x="25" y="89" width="7" height="8" rx="1" fill="#fff" opacity=".9"/><rect x="25" y="102" width="7" height="8" rx="1" fill="#fff" opacity=".9"/><rect x="35.5" y="50" width="7" height="8" rx="1" fill="#fff" opacity=".9"/><rect x="35.5" y="63" width="7" height="8" rx="1" fill="#fff" opacity=".9"/><rect x="35.5" y="76" width="7" height="8" rx="1" fill="#fff" opacity=".9"/><rect x="35.5" y="89" width="7" height="8" rx="1" fill="#fff" opacity=".9"/><rect x="35.5" y="102" width="7" height="8" rx="1" fill="#fff" opacity=".9"/><rect x="46" y="50" width="7" height="8" rx="1" fill="#fff" opacity=".9"/><rect x="46" y="63" width="7" height="8" rx="1" fill="#fff" opacity=".9"/><rect x="46" y="76" width="7" height="8" rx="1" fill="#fff" opacity=".9"/><rect x="46" y="89" width="7" height="8" rx="1" fill="#fff" opacity=".9"/><rect x="46" y="102" width="7" height="8" rx="1" fill="#fff" opacity=".9"/><rect x="54" y="72" width="28" height="56" rx="4" fill="#D83B16"/><rect x="60" y="81" width="7" height="8" rx="1" fill="#fff" opacity=".85"/><rect x="60" y="94" width="7" height="8" rx="1" fill="#fff" opacity=".85"/><rect x="60" y="107" width="7" height="8" rx="1" fill="#fff" opacity=".85"/><rect x="70" y="81" width="7" height="8" rx="1" fill="#fff" opacity=".85"/><rect x="70" y="94" width="7" height="8" rx="1" fill="#fff" opacity=".85"/><rect x="70" y="107" width="7" height="8" rx="1" fill="#fff" opacity=".85"/><rect x="10" y="126" width="80" height="4" rx="2" fill="#E3AEB8"/><circle cx="60" cy="40" r="10" fill="#258639"/><path d="M55.5 40l3.5 3.5 6-7" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M84 140c0-22 11-34 28-34s28 12 28 34z" fill="#1F2A55"/><path d="M106 106l6 12 6-12z" fill="#fff"/><path d="M112 110l-3 6 3 16 3-16z" fill="#D83B16"/><rect x="106" y="90" width="12" height="16" rx="5" fill="#B77E60"/><circle cx="112" cy="79" r="15" fill="#D29C7D"/><path d="M97 77c0-11 7-17 15-17s15 6 15 15c-4-4-9-6-15-6-6 0-11 3-15 8z" fill="#3A2A22"/><circle cx="107" cy="81" r="1.5" fill="#2B2340"/><circle cx="117" cy="81" r="1.5" fill="#2B2340"/><path d="M108 87c2.4 2 5.6 2 8 0" stroke="#2B2340" stroke-width="1.5" fill="none" stroke-linecap="round"/><rect x="104" y="18" width="46" height="32" rx="6" fill="#fff"/><path d="M114 50l-2 8 9-8z" fill="#fff"/><rect x="112" y="36" width="5" height="8" rx="1" fill="#1B7E94"/><rect x="120" y="29" width="5" height="15" rx="1" fill="#374696"/><rect x="128" y="33" width="5" height="11" rx="1" fill="#D83B16"/><rect x="136" y="26" width="5" height="18" rx="1" fill="#258639"/></svg></div><div class="need2-b"><p class="need2-k">Empresas e instituciones</p><h3>Represento a una empresa</h3>
       <ul class="need2-l"><li>${ic('check')}Verificación en máximo 48 horas laborables</li><li>${ic('check')}Publica empleos, pasantías y prácticas</li><li>${ic('check')}Gestiona postulantes y entrevistas</li></ul>
       <div class="need2-a"><button type="button" class="btn btn-vino" onclick="App.register('empresa')">Registrar empresa</button><button type="button" class="lnk" onclick="App.nav('login')">Ya tengo cuenta</button></div></div></article>
   </div></div></div>`];
  const names=['Encuentra tu primer empleo','Busca por tu facultad','Crear una cuenta'];
  return `<section class="car" aria-roledescription="carrusel" aria-label="Destacados" data-h="1,3,8">
    <div class="car-track" id="ctrack" tabindex="0" aria-live="off">${slides.map((x,i)=>`<div class="car-slide" role="group" aria-roledescription="diapositiva" aria-label="${i+1} de ${slides.length}: ${names[i]}">${x}</div>`).join('')}</div>
    <button type="button" class="carr l" onclick="Car.go(-1)" aria-label="Diapositiva anterior">${ic('chevL')}</button><button type="button" class="carr r" onclick="Car.go(1)" aria-label="Diapositiva siguiente">${ic('chevR')}</button>
    <div class="car-ui">${slides.map((_,i)=>`<button type="button" class="cdot" onclick="Car.to(${i})" aria-label="Ir a: ${names[i]}"></button>`).join('')}<button type="button" class="cbtn" id="cpause" onclick="Car.toggle()" aria-label="Pausar carrusel">${ic('pause')}</button></div></section>
  <section class="rc2" id="mas" aria-labelledby="rc-h"><div class="wrap rc2-w">
    <div class="rc2-l">
      <span class="eyebrow-c">Para estudiantes y graduados</span>
      <h2 id="rc-h">De tu perfil a tu próxima oportunidad.</h2>
      <p class="rc2-d">Tres pasos, una sola cuenta. Ver vacantes no requiere registro.</p>
      <button type="button" class="btn btn-pri" onclick="App.register('candidato')">Crear cuenta de candidato</button>
    </div>
    <ol class="rc2-s">
      <li><span class="rc2-n">01</span><div><b>Construye tu perfil</b><p>Formación, experiencia y competencias. Tu hoja de vida en PDF se genera sola.</p>
        <div class="rc2-m"><div class="rc2-u"><span class="rc2-av">AM</span><span><b>Ana M.</b><small>Ingeniería de Software</small></span><span class="rc2-pdf">Descargar PDF</span></div>
        <div class="rc2-pb"><span>Perfil completo</span><span>86 %</span></div><div class="rc2-bar"><i style="width:86%"></i></div></div></div></li>
      <li><span class="rc2-n">02</span><div><b>Explora oportunidades</b><p>Filtra por facultad, tipo, modalidad y ciudad.</p>
        <div class="rc2-m"><div class="rc2-f"><span>Remoto</span><span>Tiempo completo</span></div><div class="rc2-v"><span><b>Desarrollador/a frontend</b><small>ManabíTech · Manta</small></span><span class="rc2-pill">92 % coincidencia</span></div></div></div></li>
      <li><span class="rc2-n">03</span><div><b>Postúlate y sigue tu proceso</b><p>Cada etapa en tiempo real, con aviso de cada novedad.</p>
        <div class="rc2-m"><div class="rc2-nt"><span class="rc2-dot"></span><span><b>Recibiste una invitación a entrevista</b><small>ManabíTech · hace 2 h</small></span></div></div></div></li>
    </ol>
  </div></section>
  <section class="nb" aria-labelledby="ac-h"><div class="wrap nb-w">
    <div class="nb-l"><span class="nb-k">La plataforma en números</span><h2 id="ac-h">La comunidad está en movimiento.</h2><p class="nb-n"><span class="nb-live">En vivo</span> Actualizado al ${dmy(iso(t0()))}</p></div>
    <dl class="nb-g">${[[pub.length,'Vacantes disponibles','Empleos, pasantías y prácticas abiertas hoy'],[ve,'Empresas verificadas','Revisadas por la Unidad de Vinculación'],[D.users.filter(u=>u.rol==='candidato').length,'Profesionales registrados','Estudiantes y graduados ULEAM'],[D.postulaciones.filter(p=>['recibida','revision','entrevista','oferta'].includes(p.estado)).length,'Procesos activos','En revisión, entrevista u oferta']].map(([n,l,d])=>`<div class="nb-s"><dd data-count="${n}">${n}</dd><dt>${l}</dt><dd class="nb-d">${d}</dd></div>`).join('')}</dl>
  </div></section>
  <section class="lsplit" aria-label="Empieza ahora">
   <div class="lsplit-a"><span class="band-k">Para empresas</span><h2>¿Buscas talento universitario?</h2><p>Publica pasantías, prácticas y empleos. La ULEAM verifica tu empresa en máximo 48 horas laborables.</p><div class="row"><button class="btn lsplit-b1" type="button" onclick="App.register('empresa')">Registrar mi empresa</button><button class="btn lsplit-b2" type="button" onclick="App.nav('login')">Ya tengo cuenta</button></div></div>
   <div class="lsplit-c"><span class="band-k">Para estudiantes y graduados</span><h2>¿Buscas prácticas o tu primer empleo?</h2><p>Crea tu perfil gratis, arma tu hoja de vida y postula con un clic.</p><div class="row"><button class="btn lsplit-b1" type="button" onclick="App.register('candidato')">Crear mi cuenta</button><button class="btn lsplit-b2" type="button" onclick="App.nav('vacantes')">Ver vacantes</button></div></div>
  </section>
  <section class="faq wrap" aria-labelledby="fq-h"><span class="band-k" style="color:var(--az-700)">Preguntas frecuentes</span><h2 id="fq-h">Antes de empezar</h2>
   <div class="faq-l">${[['¿Tiene algún costo?','No. Crear tu cuenta, armar tu hoja de vida y postular es gratis para estudiantes y graduados de la ULEAM.'],['¿Quién verifica a las empresas?','La Unidad de Vinculación de la ULEAM revisa su RUC y el nombramiento del representante en un máximo de 48 horas laborables, antes de que puedan publicar.'],['¿Puedo postular si todavía estoy estudiando?','Sí. Hay pasantías y prácticas preprofesionales pensadas para estudiantes, además de empleos para graduados.'],['¿Qué pasa con mis datos?','Solo los ven las empresas a las que postulas. Tú decides si una empresa puede contactarte para futuras vacantes y puedes retirarlo cuando quieras.'],['¿Me sirve para mis prácticas preprofesionales?','Sí. Cuando la empresa registra tus prácticas, la plataforma genera tu certificado con las fechas y horas cumplidas.']].map(([q,a])=>`<details class="faq-i"><summary>${q}${ic('chevD')}</summary><p>${a}</p></details>`).join('')}</div></section>`;
};
/* Vacantes del inicio agrupadas por facultad: pestañas, cuadrícula y páginas */
const Car={i:0,n:3,t:null,paused:false,held:false,
  el(){return document.getElementById('ctrack')},
  init(){const el=this.el();if(!el)return this.stop();this.i=0;this.paint();this.start();
    const c=el.closest('.car');c.addEventListener('mouseenter',()=>this.held=true);c.addEventListener('mouseleave',()=>this.held=false);
    c.addEventListener('focusin',()=>this.held=true);c.addEventListener('focusout',()=>this.held=false);
    let tm;el.addEventListener('scroll',()=>{clearTimeout(tm);tm=setTimeout(()=>{const k=Math.round(el.scrollLeft/el.clientWidth);if(k!==this.i){this.i=k;this.paint()}},80)});
    el.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();this.go(1)}if(e.key==='ArrowLeft'){e.preventDefault();this.go(-1)}})},
  paint(){document.querySelectorAll('.cdot').forEach((d,k)=>d.setAttribute('aria-current',k===this.i));
    const el=this.el();if(el)[...el.children].forEach((s,k)=>{s.inert=k!==this.i;s.setAttribute('aria-hidden',k!==this.i)})},
  to(k){const el=this.el();if(!el)return;this.i=(k+this.n)%this.n;el.scrollTo({left:this.i*el.clientWidth});this.paint();this.start()},
  go(d){this.to(this.i+d)},
  start(){clearInterval(this.t);if(this.paused||matchMedia('(prefers-reduced-motion: reduce)').matches)return;this.t=setInterval(()=>{if(!this.held&&!(document.getElementById('layer')||{}).innerHTML)this.to(this.i+1)},7000)},
  stop(){clearInterval(this.t)},
  toggle(){this.paused=!this.paused;const b=document.getElementById('cpause');b.innerHTML=ic(this.paused?'play':'pause');b.setAttribute('aria-label',this.paused?'Reanudar carrusel':'Pausar carrusel');this.paused?this.stop():this.start()}
};
window.Car=Car;
function authShell(title,sub,form,artTitle,artText){
  return `<div class="auth"><aside class="auth-art"><div class="auth-art-in auth-photo"><img src="${POSTER}" alt="Graduada y estudiante de la ULEAM frente al malecón de Manta"><div class="auth-cap"><h2>${artTitle}</h2><p>${artText}</p></div></div></aside>
    <section class="auth-form"><div class="auth-box"><button type="button" class="back" onclick="App.nav('landing')">${ic('chevL')} Volver al inicio</button>
    <h1>${title}</h1>${sub?`<p class="auth-sub">${sub}</p>`:''}${form}</div></section></div>`;
}
Vw.login=()=>{
  Fm.init(Fm.data.__login?Fm.data:{__login:1});
  const demo=[['Candidato','ana.mendoza@correo.ejemplo.ec','Candidato#2026'],['Empresa aprobada','rrhh@manabitech.ejemplo.ec','Empresa#2026'],['Colaborador de empresa','andres.palma@manabitech.ejemplo.ec','Empresa#2026'],['Empresa pendiente','talento@pacificofoods.ejemplo.ec','Empresa#2026'],['Administrador principal','admin@uleam.ejemplo.ec','Admin#2026!'],['Moderador ULEAM','carlos.zambrano@uleam.ejemplo.ec','Admin#2026!']];
  return authShell('¡Bienvenido de nuevo!','Ingresa con el correo que registraste.',`
    <div class="alert err" id="lerr" role="alert" style="display:none;margin-bottom:14px"></div>
    <form onsubmit="event.preventDefault();App.doLogin()" novalidate>
      ${fld({id:'lemail',label:'Correo electrónico',v:'email',req:true,lab:'tu correo',type:'email',fmt:'email',ac:'email',max:120,ph:'nombre@correo.com'})}
      ${pwdFld('lpass','Contraseña','text')}
      <div class="row" style="justify-content:flex-end;margin:-6px 0 14px"><button class="lnk" type="button" onclick="App.forgot()" style="min-height:36px;padding:4px 0;font-size:13.5px">¿Olvidaste tu contraseña?</button></div>
      <button class="btn btn-pri btn-block btn-pill" type="submit">Iniciar sesión</button></form>
    <p class="auth-alt">¿Todavía no tienes una cuenta? <button class="lnk" type="button" onclick="App.register('')">Regístrate</button></p>
    <details class="demo" data-h="6"><summary>${ic('users')} Usar una cuenta de prueba</summary><div class="grid" style="gap:6px;margin-top:10px">${demo.map(d=>`<button type="button" class="btn btn-sec btn-sm" style="justify-content:space-between" onclick="App.fillDemo('${d[1]}','${d[2]}')"><span>${d[0]}</span><span class="muted small" style="font-weight:400;overflow:hidden;text-overflow:ellipsis">${d[1]}</span></button>`).join('')}</div></details>`,
    'Tu talento, a un clic de las empresas','Revisa tus postulaciones, publica vacantes o gestiona la plataforma desde tu cuenta.');
};
Vw.registro=()=>{
  const R=V.reg,st=R.step;const steps=['Tipo de cuenta','Tus datos','Consentimientos','Verificar correo'];
  let b='';
  if(st===0)b=`<p class="muted" style="margin-bottom:14px">¿Cómo usarás la plataforma?</p><div class="seg" role="group" aria-label="Tipo de cuenta">
     ${[['candidato','grad','Candidato','Estudiante o graduado ULEAM que busca empleo, pasantía o prácticas.'],['empresa','build','Empresa','Organización que quiere publicar vacantes y contratar talento.']].map(([k,i,t,d])=>`<button type="button" class="seg-o" aria-pressed="${R.tipo===k}" onclick="V.reg.tipo='${k}';App.render()"><span class="ico">${ic(i)}</span><b>${t}</b><span class="muted small">${d}</span></button>`).join('')}</div>
     <div class="field" id="w-rtipo" style="margin-top:8px"><span class="err-msg" id="e-rtipo" role="alert"></span></div>`;
  if(st===1){const emp=R.tipo==='empresa';
    b=`${emp?'<div class="alert" style="margin-bottom:16px">'+ic('info')+'<span>Primero crea la cuenta de la persona de contacto. Los datos de la empresa y sus documentos se registran en el siguiente paso.</span></div>':''}
     <div class="r2">${fld({id:'nombres',label:emp?'Nombres del contacto':'Nombres',req:true,lab:'los nombres',ac:'given-name',max:60})}${fld({id:'apellidos',label:'Apellidos',req:true,lab:'los apellidos',ac:'family-name',max:60})}</div>
     <div class="r2">${fld({id:'cedula',label:'Cédula',v:'cedula',req:true,lab:'el número de cédula',mode:'numeric',fmt:'num',max:10,hint:'10 dígitos, sin guiones'})}${fld({id:'celular',label:'Celular',v:'cel',req:true,lab:'el celular',mode:'numeric',fmt:'num',max:10,ac:'tel',hint:'10 dígitos, empieza con 09'})}</div>
     ${fld({id:'email',label:emp?'Correo de la empresa':'Correo electrónico',v:'email',req:true,lab:'el correo',type:'email',fmt:'email',ac:'email',max:120,hint:'Lo usarás para iniciar sesión. Lo pasaremos a minúsculas.'})}
     ${emp?'':`<div class="field" id="w-tipo"><span class="flabel" id="lt">Soy</span><div class="radios" role="radiogroup" aria-labelledby="lt">${[['estudiante','Estudiante'],['graduado','Graduado/a']].map(([v,l])=>`<label><input type="radio" name="tipo" value="${v}" ${Fm.data.tipo===v?'checked':''} onchange="Fm.data.tipo=this.value;Fm.show('tipo','')">${l}</label>`).join('')}</div><span class="err-msg" id="e-tipo" role="alert"></span></div>`}
     ${pwdFld('pass','Contraseña','pass')}${pwdFld('pass2','Repite la contraseña','pass2')}`}
  if(st===2)b=`<p class="muted" style="margin-bottom:14px">Lee y acepta para continuar. Ninguna casilla viene marcada.</p>
     ${chk('cter',`Acepto los <button type="button" class="lnk" style="padding:0;min-height:0;display:inline" onclick="event.preventDefault();UI.legal('ter')">términos y condiciones</button> <span class="muted small">(${LEGAL_V})</span>`,'Debes aceptar los términos y condiciones para crear tu cuenta.')}
     ${chk('cpriv',`Autorizo el tratamiento de mis datos personales según la <button type="button" class="lnk" style="padding:0;min-height:0;display:inline" onclick="event.preventDefault();UI.legal('priv')">política de privacidad</button> (LOPDP) <span class="muted small">(${LEGAL_V})</span>`,'Necesitamos tu autorización para tratar tus datos y crear la cuenta.')}
     <div class="field"><label class="cbox"><input type="checkbox" id="cnot" ${Fm.data.cnot?'checked':''} onchange="Fm.set(this)"><span>Quiero recibir avisos de nuevas vacantes por correo <span class="opt">(opcional)</span></span></label></div>`;
  if(st===3){const vf=D.verify;b=`<div class="alert ok" style="margin-bottom:16px">${ic('mail')}<span>Enviamos un enlace de verificación a <b>${esc(vf?.email||'')}</b>. Pulsa <b>Verificar y entrar</b> para confirmar tu correo y activar tu cuenta.</span></div>
     <p class="small muted" style="margin-bottom:16px">Puedes revisar el mensaje en <button type="button" class="lnk" style="padding:0;min-height:0;display:inline" onclick="UI.inbox('${esc(vf?.email||'')}')">tu bandeja de correo</button>.</p>`}
  const form=`${st>0&&st<3?`<button type="button" class="lnk" style="padding:0;min-height:32px;margin-bottom:4px" onclick="App.regStep(${st-1})">${ic('chevL')} Paso anterior</button>`:''}
   <ol class="stepper" data-h="1">${steps.map((s,i)=>`<li class="${i<st?'done':i===st?'cur':''}" ${i===st?'aria-current="step"':''}><span>Paso ${i+1}</span><span style="font-weight:600">${s}</span></li>`).join('')}</ol>
   <form onsubmit="event.preventDefault();App.regNext()" novalidate data-h="5,9">${b}<button type="submit" class="btn btn-pri btn-block btn-pill" style="margin-top:4px">${st===2?'Crear cuenta':st===3?'Verificar y entrar':'Continuar'}</button></form>
   ${st<2?`<p class="auth-alt">¿Ya tienes una cuenta? <button class="lnk" type="button" onclick="App.nav('login')">Inicia sesión</button></p>`:''}`;
  return authShell(`Crear cuenta${R.tipo?' de '+(R.tipo==='empresa'?'empresa':'candidato'):''}`,R.tipo==='empresa'?'Verificamos tu empresa en máximo 48 horas laborables.':R.tipo==='candidato'?'Gratis para estudiantes y graduados ULEAM.':'Elige cómo usarás la plataforma.',form,
    R.tipo==='empresa'?'Encuentra el talento que tu empresa necesita':'Da el primer paso hacia tu primer empleo',
    R.tipo==='empresa'?'Registra tu empresa, la verificamos en máximo 48 horas laborables y publica tus vacantes.':'Crea tu perfil por competencias, genera tu hoja de vida y postula a empresas verificadas.');
};

/* ---------- Tarjeta y lista de vacantes ---------- */
