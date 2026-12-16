/* ==================================================================
   Empleo ULEAM · Validaciones y formularios (Anexo A.1)
   Responsable: Integrante 2
   Cédula, RUC, correo, celular, contraseña, fechas, montos, archivos, URL y consentimientos.
   ================================================================== */

/* =================== VALIDACIONES (Anexo A.1) =================== */
const Val={
  cedula(s){
    if(!/^\d+$/.test(s))return 'La cédula solo lleva números, sin guiones ni espacios.';
    if(s.length!==10)return `La cédula debe tener 10 dígitos (escribiste ${s.length}).`;
    const p=+s.slice(0,2);if(!((p>=1&&p<=24)||p===30))return 'Los dos primeros dígitos deben ser un código de provincia válido (01 a 24 o 30).';
    if(+s[2]>5)return 'El tercer dígito de una cédula debe estar entre 0 y 5.';
    let t=0;for(let i=0;i<9;i++){let v=+s[i]*(i%2?1:2);if(v>9)v-=9;t+=v}
    return (10-t%10)%10===+s[9]?'':'El número de cédula no es válido: el último dígito no coincide. Revisa que esté bien escrito.';
  },
  ruc(s){
    if(!/^\d+$/.test(s))return 'El RUC solo lleva números, sin guiones ni espacios.';
    if(s.length!==13)return `El RUC debe tener 13 dígitos (escribiste ${s.length}).`;
    const p=+s.slice(0,2);if(!((p>=1&&p<=24)||p===30))return 'Los dos primeros dígitos deben ser un código de provincia válido (01 a 24 o 30).';
    if(!s.endsWith('001')&&+s.slice(10)===0)return 'Los tres últimos dígitos del RUC deben ser el establecimiento, normalmente 001.';
    const t=+s[2];
    if(t<6){const e=Val.cedula(s.slice(0,10));return e?'Los 10 primeros dígitos del RUC de persona natural deben ser una cédula válida.':''}
    if(t===9){const c=[4,3,2,7,6,5,4,3,2];let x=0;for(let i=0;i<9;i++)x+=+s[i]*c[i];const m=x%11,v=m===0?0:11-m;return v===+s[9]?'':'El RUC no es válido: el dígito verificador (décimo) no coincide. Revísalo en tu certificado del SRI.'}
    if(t===6){const c=[3,2,7,6,5,4,3,2];let x=0;for(let i=0;i<8;i++)x+=+s[i]*c[i];const m=x%11,v=m===0?0:11-m;return v===+s[8]?'':'El RUC público no es válido: el dígito verificador (noveno) no coincide.'}
    return 'El tercer dígito del RUC debe ser 0–5 (persona natural), 6 (entidad pública) o 9 (sociedad privada).';
  },
  email(s){
    if(s.length>120)return `El correo puede tener máximo 120 caracteres (tiene ${s.length}).`;
    if(/[A-Z]/.test(s))return 'Escribe el correo en minúsculas.';
    if(/\s/.test(s))return 'El correo no puede tener espacios.';
    return /^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(s)?'':'Revisa el formato del correo. Ejemplo: nombre.apellido@correo.com';
  },
  cel(s){
    if(!/^\d+$/.test(s))return 'Escribe solo números, sin espacios.';
    if(!s.startsWith('09'))return 'El celular debe empezar con 09.';
    return s.length===10?'':`El celular debe tener 10 dígitos (tiene ${s.length}).`;
  },
  pass(s){
    const f=[];if(s.length<10)f.push('al menos 10 caracteres');if(!/[A-Z]/.test(s))f.push('una mayúscula');if(!/[a-z]/.test(s))f.push('una minúscula');if(!/\d/.test(s))f.push('un número');if(!/[^A-Za-z0-9]/.test(s))f.push('un símbolo (por ejemplo # ! $)');
    return f.length?'A tu contraseña le falta: '+f.join(', ')+'.':'';
  },
  fecha(s,ds){
    if(!/^\d{2}\/\d{2}\/\d{4}$/.test(s))return 'Usa el formato dd/mm/aaaa, por ejemplo 15/03/2024.';
    const d=fromDmy(s);if(!d)return 'Esa fecha no existe en el calendario. Revisa el día y el mes.';
    if(ds.past&&d>t0())return 'La fecha no puede ser posterior a hoy.';
    if(ds.future&&d<=t0())return 'La fecha debe ser posterior a hoy.';
    if(ds.max&&d>addD(t0(),+ds.max))return `La fecha no puede superar ${ds.max} días desde hoy.`;
    if(ds.after){const a=fromDmy(Fm.data[ds.after]);if(a&&d<a)return 'La fecha de fin debe ser igual o posterior a la fecha de inicio.'}
    return '';
  },
  monto(s,ds){
    if(/,/.test(s))return 'Usa punto decimal en lugar de coma. Ejemplo: 850.00';
    if(!/^\d{1,7}\.\d{2}$/.test(s))return 'Escribe el monto con 2 decimales, por ejemplo 850.00';
    if(ds.zero!=='1'&&+s<=0)return 'El monto debe ser mayor que cero.';
    if(ds.sbu==='1'&&Fm.data.tipo==='empleo'&&+s<SBU)return `En un empleo la remuneración mínima no puede ser menor al Salario Básico Unificado: escribe ${SBU}.00 o más.`;
    if(ds.ref){const r=Fm.data[ds.ref];if(/^\d+\.\d{2}$/.test(r||'')&&+s<+r)return 'El monto máximo debe ser mayor o igual al mínimo.'}
    return '';
  },
  url(s){
    if(!s.startsWith('https://'))return 'El enlace debe empezar con https:// (por ejemplo https://miempresa.com).';
    return /^https:\/\/[^\s/$.?#]+\.[^\s]{2,}$/.test(s)?'':'El enlace no parece una dirección web válida. Ejemplo: https://miempresa.com';
  }
};

/* ---------- Motor de formularios ---------- */
const Fm={data:{},
  init(o){this.data=JSON.parse(JSON.stringify(o||{}))},
  set(el){
    let v=el.type==='checkbox'?el.checked:el.value;
    const f=el.dataset.fmt;
    if(f==='num'){v=v.replace(/\D/g,'');el.value=v}
    if(f==='date'){const n=v.replace(/\D/g,'').slice(0,8);v=n.length>4?`${n.slice(0,2)}/${n.slice(2,4)}/${n.slice(4)}`:n.length>2?`${n.slice(0,2)}/${n.slice(2)}`:n;el.value=v}
    this.data[el.id]=v;
    if(el.id==='pass')passCheck(v);
    const w=document.getElementById('w-'+el.id);if(w&&w.classList.contains('err'))this.check(el);
    const c=document.getElementById('c-'+el.id);if(c)c.textContent=String(v).length+'/'+el.maxLength;
  },
  blur(el){
    const f=el.dataset.fmt;
    if(f==='email'&&el.value){el.value=el.value.trim().toLowerCase();this.data[el.id]=el.value}
    if(f==='monto'&&/^\d+$/.test(el.value)){el.value+='.00';this.data[el.id]=el.value}
    if(f==='monto'&&/^\d+\.\d$/.test(el.value)){el.value+='0';this.data[el.id]=el.value}
    if(el.value!=='')this.check(el);
  },
  rule(el){
    const r=el.dataset.v,req=el.dataset.req==='1',lab=el.dataset.label;
    if(r==='check')return el.checked?'':(el.dataset.msg||'Debes marcar esta casilla para continuar.');
    if(r==='pdf'||r==='img'||r==='doc')return req&&!this.data[el.id]?`Sube ${lab}.`:'';
    const raw=this.data[el.id]!==undefined?this.data[el.id]:el.value;const s=String(raw??'').trim();
    if(!s)return req?(el.tagName==='SELECT'?`Elige ${lab}.`:`Completa ${lab}.`):'';
    const ds=el.dataset;
    switch(r){
      case 'cedula':return Val.cedula(s);case 'ruc':return Val.ruc(s);case 'email':return Val.email(s);
      case 'cel':return Val.cel(s);case 'pass':return Val.pass(s);case 'fecha':return Val.fecha(s,ds);
      case 'monto':return Val.monto(s,ds);case 'url':return Val.url(s);
      case 'pass2':return s===this.data.pass?'':'Las contraseñas no coinciden. Escríbela igual que arriba.';
      case 'code':return /^\d{6}$/.test(s)?'':'El código tiene 6 números.';
      case 'int':{const n=+s,mn=+(ds.min||1),mx=+(ds.max||999);return /^\d+$/.test(s)&&n>=mn&&n<=mx?'':`Escribe un número entero entre ${mn} y ${mx}.`}
      case 'text':{const mn=+(ds.min||0);return s.length<mn?`Escribe al menos ${mn} caracteres (llevas ${s.length}).`:''}
    }
    return '';
  },
  show(id,msg){
    const w=document.getElementById('w-'+id),e=document.getElementById('e-'+id),el=document.getElementById(id);
    if(!w)return;w.classList.toggle('err',!!msg);if(e)e.innerHTML=msg?ic('alert')+'<span>'+esc(msg)+'</span>':'';
    if(el)msg?el.setAttribute('aria-invalid','true'):el.removeAttribute('aria-invalid');
  },
  check(el){const m=this.rule(el);this.show(el.id,m);return !m},
  all(root){let first=null;(root||document).querySelectorAll('[data-v]').forEach(el=>{if(!this.check(el)&&!first)first=el});
    if(first){(first.type==='file'?document.querySelector(`label[for="${first.id}"]`):first).focus();UI.toast('Revisa los campos marcados en rojo','err')}return !first},
  file(el){
    const f=el.files[0];const kind=el.dataset.v;el.value='';if(!f)return;
    const mb=(f.size/1048576).toFixed(1).replace('.',',');let err='';
    if(kind==='pdf'){if(!/\.pdf$/i.test(f.name)&&f.type!=='application/pdf')err=`“${f.name}” no es un PDF. Sube el documento en formato PDF.`;else if(f.size>5*1048576)err=`El archivo pesa ${mb} MB. El máximo es 5 MB: comprímelo o escanéalo con menor resolución.`}
    else if(kind==='doc'){if(!/\.(pdf|jpe?g|png)$/i.test(f.name))err=`“${f.name}” no es PDF, JPG ni PNG. Sube el certificado en uno de esos formatos.`;else if(/\.(jpe?g|png)$/i.test(f.name)&&f.size>2*1048576)err=`La imagen pesa ${mb} MB. El máximo para imágenes es 2 MB: comprímela o súbela en PDF.`;else if(f.size>5*1048576)err=`El archivo pesa ${mb} MB. El máximo es 5 MB.`}
    else{if(!/\.(jpe?g|png)$/i.test(f.name))err=`“${f.name}” no es JPG ni PNG. Sube una imagen en uno de esos formatos.`;else if(f.size>2*1048576)err=`La imagen pesa ${mb} MB. El máximo es 2 MB: redúcela antes de subirla.`}
    if(err){delete this.data[el.id];this.show(el.id,err)}else{this.data[el.id]={name:f.name,size:f.size};(this.files=this.files||{})[el.id]=f;this.show(el.id,'');UI.toast('Archivo cargado: '+f.name)}
    const c=document.getElementById('fc-'+el.id);if(c)c.innerHTML=fchip(el.id);
  },
  rm(id){delete this.data[id];const c=document.getElementById('fc-'+id);if(c)c.innerHTML=fchip(id)}
};
const kb=n=>n>1048576?(n/1048576).toFixed(1).replace('.',',')+' MB':Math.round(n/1024)+' KB';
const fchip=id=>{const m=Fm.data[id];return m?`<span class="fchip">${ic('file')}${esc(m.name)} · ${kb(m.size)}<button type="button" onclick="Fm.rm('${id}')" aria-label="Quitar ${esc(m.name)}">${ic('x')}</button></span>`:'<span class="hint">Ningún archivo seleccionado</span>'};
function fld(o){
  const val=Fm.data[o.id]??'';const lab=o.lab||o.label.toLowerCase();
  const desc=[o.hint?'h-'+o.id:'','e-'+o.id].filter(Boolean).join(' ');
  const a=`id="${o.id}" name="${o.id}" data-v="${o.v||'text'}" data-req="${o.req?1:0}" data-label="${esc(lab)}" aria-describedby="${desc}" ${o.req?'aria-required="true"':''} ${o.ds||''}`;
  let inp;
  if(o.opts)inp=`<select ${a} onchange="Fm.set(this);Fm.check(this)${o.onch?';'+o.onch:''}"><option value="">${o.ph||'Elige una opción'}</option>${o.opts.map(x=>{const [v,l]=Array.isArray(x)?x:[x,x];return `<option value="${esc(v)}" ${String(val)===String(v)?'selected':''}>${esc(l)}</option>`}).join('')}</select>`;
  else if(o.rows)inp=`<textarea ${a} rows="${o.rows}" maxlength="${o.max||500}" oninput="Fm.set(this)" onblur="Fm.blur(this)" placeholder="${esc(o.ph||'')}">${esc(val)}</textarea><span class="counter" id="c-${o.id}" aria-hidden="true">${String(val).length}/${o.max||500}</span>`;
   else if(o.v==='pdf'||o.v==='img'||o.v==='doc')inp=`<div class="filebox"><input ${a} type="file" tabindex="-1" accept="${o.v==='pdf'?'application/pdf,.pdf':o.v==='doc'?'application/pdf,.pdf,image/png,image/jpeg,.jpg,.jpeg,.png':'image/png,image/jpeg,.jpg,.jpeg,.png'}" onchange="Fm.file(this)"><label for="${o.id}" class="btn btn-sec btn-sm" tabindex="0" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click()}">${ic('up')} Elegir archivo</label><span id="fc-${o.id}">${fchip(o.id)}</span></div>`;
  else inp=`<input ${a} type="${o.type||'text'}" value="${esc(val)}" ${o.max?`maxlength="${o.max}"`:''} ${o.mode?`inputmode="${o.mode}"`:''} ${o.ac?`autocomplete="${o.ac}"`:''} ${o.fmt?`data-fmt="${o.fmt}"`:''} placeholder="${esc(o.ph||'')}" ${o.ro?'readonly':''} oninput="Fm.set(this)" onblur="Fm.blur(this)">`;
  return `<div class="field" id="w-${o.id}"><label for="${o.id}">${o.label}${o.req||o.ro?'':' <span class="opt">(opcional)</span>'}</label>${o.hint?`<span class="hint" id="h-${o.id}">${o.hint}</span>`:''}${inp}<span class="err-msg" id="e-${o.id}" role="alert"></span></div>`;
}
function pwdFld(id,label,v,hint){
  const val=Fm.data[id]||'';
  return `<div class="field" id="w-${id}"><label for="${id}">${label}</label>${hint?`<span class="hint" id="h-${id}">${hint}</span>`:''}<div class="pwd"><input id="${id}" type="password" data-v="${v}" data-req="1" data-label="${label.toLowerCase()}" aria-describedby="${hint?'h-'+id+' ':''}e-${id}${id==='pass'?' pc':''}" aria-required="true" autocomplete="${v==='pass'||v==='pass2'?'new-password':'current-password'}" value="${esc(val)}" oninput="Fm.set(this)" onblur="Fm.blur(this)">
  <button type="button" onclick="UI.peek('${id}',this)" aria-label="Mostrar contraseña" aria-pressed="false">${ic('eye')}</button></div>
  ${id==='pass'?`<ul class="checks" id="pc" aria-live="polite" data-h="1,5">${pcItems(val)}</ul>`:''}<span class="err-msg" id="e-${id}" role="alert"></span></div>`;
}
const pcItems=v=>[['10 o más caracteres',v.length>=10],['Una mayúscula',/[A-Z]/.test(v)],['Una minúscula',/[a-z]/.test(v)],['Un número',/\d/.test(v)],['Un símbolo (# ! $ …)',/[^A-Za-z0-9]/.test(v)]].map(([t,ok])=>`<li class="${ok?'ok':''}">${ic(ok?'check':'x')}${t}<span class="sr">${ok?': cumplido':': pendiente'}</span></li>`).join('');
function passCheck(v){const e=document.getElementById('pc');if(e)e.innerHTML=pcItems(v)}
function chk(id,html,msg){return `<div class="field" id="w-${id}"><label class="cbox"><input type="checkbox" id="${id}" data-v="check" data-req="1" data-msg="${esc(msg)}" aria-describedby="e-${id}" ${Fm.data[id]?'checked':''} onchange="Fm.set(this);Fm.check(this)"><span>${html}</span></label><span class="err-msg" id="e-${id}" role="alert"></span></div>`}
