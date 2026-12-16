/* ==================================================================
   Empleo ULEAM · Núcleo: utilidades, catálogos, datos de prueba y estado
   Responsable: Integrante 2
   Fechas, formatos, catálogos (carreras, sectores, estados) y datos ficticios en localStorage.
   ================================================================== */
/* =====================================================================
   Empleo ULEAM — prototipo funcional (Etapa 1: núcleo de empleo)
   Datos 100 % ficticios. Persistencia simulada en localStorage.
   ===================================================================== */
const I={code:'<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',med:'<path d="M9 4h6v5h5v6h-5v5H9v-5H4V9h5z"/>',fish:'<path d="M3 12c3-5 9-6 13-3l5-3v12l-5-3c-4 3-10 2-13-3z"/><circle cx="14" cy="11" r=".8"/>',hands:'<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1 1 0 1 1-3-3l2.8-2.8a5 5 0 0 1 6.2-.7l.5.3a2 2 0 0 0 1.4.3L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',book:'<path d="M6 3h12v18l-6-4-6 4z"/>',bookF:'<path d="M6 3h12v18l-6-4-6 4z" fill="currentColor"/>',thumbD:'<path d="M17 14V3M7 14l3 7a2.5 2.5 0 0 0 2.5-2.5V15h5.3a2 2 0 0 0 2-2.3l-1.2-8A2 2 0 0 0 16.6 3H6.5A2.5 2.5 0 0 0 4 5.5V12a2 2 0 0 0 2 2z"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
  home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>',
  brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5h8v2M3 13h18"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a7 7 0 0 1 14 0v1"/>',
  team:'<circle cx="12" cy="7" r="3"/><circle cx="5" cy="10" r="2.2"/><circle cx="19" cy="10" r="2.2"/><path d="M6.5 20v-1.5a5.5 5.5 0 0 1 11 0V20M1.5 20v-1a3.5 3.5 0 0 1 4.3-3.4M22.5 20v-1a3.5 3.5 0 0 0-4.3-3.4"/>',
  users:'<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a6 6 0 0 1 12 0v1M17 11a3 3 0 1 0 0-6M22 21v-1a5 5 0 0 0-4-4.9"/>',
  list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  build:'<path d="M3 21h18M5 21V7l7-4 7 4v14"/><path d="M9 21v-5h6v5M9 10h.01M15 10h.01"/>',
  grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  check:'<path d="M5 12l5 5 9-10"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>', plus:'<path d="M12 5v14M5 12h14"/>',
  chevL:'<path d="M15 5l-7 7 7 7"/>', chevR:'<path d="M9 5l7 7-7 7"/>',chevD:'<path d="M5 9l7 7 7-7"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  alert:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.01"/>', info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01"/>',
  bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  logout:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
  eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff:'<path d="M3 3l18 18M10.6 6.1A10 10 0 0 1 12 6c6 0 10 6 10 6a17 17 0 0 1-3.2 3.7M6.3 7.6C3.6 9.4 2 12 2 12s4 7 10 7c1.6 0 3-.4 4.3-1"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>', trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  file:'<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>', up:'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
  down:'<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>', pin:'<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  cash:'<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9v.01M18 15v.01"/>',
  cal:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
  grad:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>', star:'<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
  pause:'<path d="M9 5v14M15 5v14"/>',play:'<path d="M8 5l11 7-11 7z"/>',
  phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  sideClose:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 10l-2 2 2 2"/>',sideOpen:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M13 10l2 2-2 2"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', lang:'<path d="M4 5h8M8 3v2M5 9c1.5 3 4 5 7 6M11 5c-1 4-4 8-7 9"/><path d="M13 21l4-9 4 9M14.5 18h5"/>'
};
const ic=(n,c='i')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]||''}</svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').trim();

/* ---------- Fechas ---------- */
const t0=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const pISO=s=>{if(!s)return null;const [y,m,d]=s.slice(0,10).split('-').map(Number);return new Date(y,m-1,d)};
const dmy=s=>{const d=pISO(s);return d?`${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')}/${d.getFullYear()}`:''};
const fromDmy=s=>{const m=/^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s||'');if(!m)return null;const d=new Date(+m[3],+m[2]-1,+m[1]);return d.getDate()==+m[1]&&d.getMonth()==+m[2]-1?d:null};
const MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const fmtC=s=>{const d=pISO(s);return d?`${d.getDate()} ${MES[d.getMonth()]} ${d.getFullYear()}`:''};
const daysTo=s=>Math.round((pISO(s)-t0())/864e5);
const ago=s=>{const n=-daysTo(s);return n<=0?'hoy':n===1?'ayer':`hace ${n} días`};
const addBiz=(d,n)=>{const x=new Date(d);while(n>0){x.setDate(x.getDate()+1);if(x.getDay()!==0&&x.getDay()!==6)n--}return x};
const money=v=>'$'+Number(v).toLocaleString('es-EC',{minimumFractionDigits:2,maximumFractionDigits:2});

/* ---------- Catálogos ---------- */
/* Carreras de grado de la ULEAM por facultad (oferta académica 2027-1, admision.uleam.edu.ec/oferta-academica-vigente).
   Incluye carreras que solo se ofertan en extensiones; no incluye las carreras técnicas y tecnológicas. */
const FACULTADES={
  'Educación y Turismo':['Educación Básica','Educación Básica Bilingüe','Educación Inclusiva','Educación Inicial','Educación Inicial Bilingüe','Entrenamiento Deportivo','Gestión Hotelera Internacional','Pedagogía de la Actividad Física y el Deporte','Pedagogía de la Lengua y la Literatura','Pedagogía de las Ciencias Experimentales','Pedagogía de los Idiomas Nacionales y Extranjeros','Psicología Educativa','Turismo Sostenible'],
  'Ciencias de la Salud':['Enfermería','Fisioterapia','Fonoaudiología','Laboratorio Clínico','Medicina','Nutrición y Dietética','Odontología','Psicología','Terapia Ocupacional'],
  'Ciencias de la Vida y Tecnologías':['Agroindustria','Agronegocios','Agropecuaria','Biología','Ingeniería Ambiental','Ingeniería de Software','Tecnologías de la Información'],
  'Artes, Humanidades y Patrimonio':['Arqueología','Artes Escénicas','Artes Plásticas','Diseño Textil e Indumentaria','Sociología'],
  'Ciencias Administrativas, Contables y Comercio':['Administración de Empresas','Auditoría y Control de Gestión','Comercio Exterior','Contabilidad y Auditoría','Finanzas','Gestión del Talento Humano','Mercadotecnia'],
  'Ciencias Sociales, Derecho y Bienestar':['Ciencias Políticas y Relaciones Internacionales','Comunicación','Criminología y Ciencias Forenses','Derecho','Economía','Gestión Pública y Desarrollo','Trabajo Social'],
  'Ingeniería, Industria y Arquitectura':['Alimentos','Arquitectura','Electricidad','Ingeniería Civil','Ingeniería en Electromecánica y Energías Renovables','Ingeniería Industrial','Ingeniería Marítima']
};
/* Color institucional de cada facultad */
const FACIC={'Educación y Turismo':'book','Ciencias de la Salud':'med','Ciencias de la Vida y Tecnologías':'code','Artes, Humanidades y Patrimonio':'spark','Ciencias Administrativas, Contables y Comercio':'cash','Ciencias Sociales, Derecho y Bienestar':'hands','Ingeniería, Industria y Arquitectura':'build'};
const FACCOL={'Educación y Turismo':'#D83B16','Ciencias de la Salud':'#1B7E94','Ciencias de la Vida y Tecnologías':'#258639','Artes, Humanidades y Patrimonio':'#643053','Ciencias Administrativas, Contables y Comercio':'#005588','Ciencias Sociales, Derecho y Bienestar':'#A42236','Ingeniería, Industria y Arquitectura':'#374696'};
const CARRERAS={};Object.entries(FACULTADES).forEach(([f,cs])=>cs.forEach(c=>CARRERAS[c]=f));
/* Competencias técnicas sugeridas por carrera (se combinan con las transversales). */
const COMP_CAR={
  'Enfermería':['Cuidado del paciente','Administración de medicamentos','Signos vitales','Bioseguridad','Primeros auxilios','Registro clínico'],
  'Fisioterapia':['Evaluación funcional','Terapia manual','Electroterapia','Rehabilitación deportiva','Ejercicio terapéutico'],
  'Fonoaudiología':['Evaluación del lenguaje','Audiometría','Terapia de voz','Deglución','Atención al paciente'],
  'Laboratorio Clínico':['Toma de muestras','Hematología','Bioquímica clínica','Microbiología','Control de calidad de laboratorio','Bioseguridad'],
  'Medicina':['Historia clínica','Diagnóstico clínico','Atención primaria de salud','Urgencias médicas','Farmacología','Bioseguridad'],
  'Nutrición y Dietética':['Evaluación nutricional','Planificación de dietas','Educación alimentaria','Nutrición clínica','Inocuidad alimentaria'],
  'Odontología':['Odontología preventiva','Radiología dental','Operatoria dental','Bioseguridad','Atención al paciente'],
  'Psicología':['Evaluación psicológica','Entrevista clínica','Intervención en crisis','Pruebas psicométricas','Psicología organizacional'],
  'Terapia Ocupacional':['Evaluación ocupacional','Rehabilitación funcional','Ergonomía','Inclusión laboral','Productos de apoyo'],
  'Administración de Empresas':['Planificación estratégica','Gestión de proyectos','Excel','Análisis financiero','Gestión de procesos','Emprendimiento'],
  'Comercio Exterior':['Logística internacional','Trámites aduaneros','Incoterms','Negociación internacional','Excel','Inglés comercial'],
  'Contabilidad y Auditoría':['Contabilidad general','NIIF','Tributación (SRI)','Auditoría','Excel','Software contable'],
  'Gestión del Talento Humano':['Reclutamiento y selección','Nómina y legislación laboral','Evaluación del desempeño','Capacitación','Clima laboral'],
  'Mercadotecnia':['Marketing digital','Redes sociales','Investigación de mercados','Branding','Google Analytics','Ventas'],
  'Auditoría y Control de Gestión':['Auditoría','Control interno','Gestión de riesgos','NIIF','Excel'],
  'Finanzas':['Análisis financiero','Presupuestos','Excel','Evaluación de proyectos','Mercado de valores'],
  'Arqueología':['Prospección arqueológica','Excavación','Registro de patrimonio','Análisis de materiales','SIG (QGIS / ArcGIS)'],
  'Artes Escénicas':['Actuación','Expresión corporal','Dirección escénica','Producción de eventos','Voz y dicción'],
  'Artes Plásticas':['Dibujo','Pintura','Escultura','Diseño gráfico','Adobe Photoshop','Curaduría'],
  'Diseño Textil e Indumentaria':['Patronaje','Confección','Ilustración de moda','Diseño textil','Control de calidad textil'],
  'Educación Básica':['Planificación curricular','Didáctica','Evaluación del aprendizaje','Manejo de aula','Recursos digitales educativos'],
  'Educación Básica Bilingüe':['Planificación curricular','Enseñanza bilingüe','Inglés','Didáctica','Evaluación del aprendizaje'],
  'Educación Inclusiva':['Adaptaciones curriculares','Lengua de señas','Atención a la diversidad','Evaluación psicopedagógica','Didáctica'],
  'Educación Inicial':['Estimulación temprana','Desarrollo infantil','Planificación curricular','Didáctica','Expresión artística infantil'],
  'Educación Inicial Bilingüe':['Estimulación temprana','Enseñanza bilingüe','Inglés','Desarrollo infantil','Didáctica'],
  'Entrenamiento Deportivo':['Planificación del entrenamiento','Preparación física','Evaluación deportiva','Primeros auxilios','Nutrición deportiva'],
  'Gestión Hotelera Internacional':['Gestión hotelera','Recepción y reservas','Servicio al huésped','Inglés','Gestión de alimentos y bebidas'],
  'Pedagogía de la Actividad Física y el Deporte':['Educación física','Planificación curricular','Recreación','Evaluación motriz','Primeros auxilios'],
  'Pedagogía de la Lengua y la Literatura':['Redacción','Comprensión lectora','Didáctica de la lengua','Corrección de textos','Planificación curricular'],
  'Pedagogía de las Ciencias Experimentales':['Didáctica de las ciencias','Prácticas de laboratorio','Matemáticas','Planificación curricular','Recursos digitales educativos'],
  'Pedagogía de los Idiomas Nacionales y Extranjeros':['Inglés','Didáctica de idiomas','Traducción','Planificación curricular','Evaluación del aprendizaje'],
  'Psicología Educativa':['Orientación vocacional','Evaluación psicopedagógica','Dificultades de aprendizaje','Consejería estudiantil','Mediación de conflictos'],
  'Sociología':['Investigación social','Análisis de datos','Diagnóstico comunitario','SPSS','Redacción de informes'],
  'Turismo Sostenible':['Guianza turística','Planificación turística','Turismo comunitario','Inglés','Gestión de destinos'],
  'Arquitectura':['AutoCAD','Revit','SketchUp','Diseño arquitectónico','Presupuestos de obra','Normativa de construcción'],
  'Electricidad':['Instalaciones eléctricas','Electrónica de potencia','Automatización (PLC)','Mantenimiento eléctrico','AutoCAD Electrical'],
  'Ingeniería Civil':['AutoCAD','Topografía','Análisis estructural','Presupuestos de obra','Supervisión de obra','Civil 3D'],
  'Ingeniería en Electromecánica y Energías Renovables':['Mantenimiento electromecánico','Energía solar fotovoltaica','Instalaciones eléctricas','AutoCAD','Seguridad industrial'],
  'Ingeniería Industrial':['Mejora continua (Lean)','Seguridad industrial','Control de calidad','Logística','Excel','Gestión de procesos'],
  'Ingeniería Marítima':['Operaciones portuarias','Seguridad marítima','Logística marítima','Navegación','Mantenimiento naval'],
  'Agroindustria':['Procesamiento de alimentos','BPM (Buenas Prácticas de Manufactura)','Control de calidad','Cadena de frío','Gestión de planta'],
  'Agronegocios':['Comercialización agrícola','Cadenas de valor','Emprendimiento','Costos de producción','Exportación'],
  'Agropecuaria':['Manejo de cultivos','Producción pecuaria','Riego','Sanidad vegetal','Suelos y fertilización'],
  'Alimentos':['Tecnología de alimentos','Inocuidad alimentaria (HACCP)','Análisis de alimentos','BPM (Buenas Prácticas de Manufactura)','Desarrollo de productos'],
  'Biología':['Muestreo de campo','Biología marina','Laboratorio','Conservación de ecosistemas','SIG (QGIS / ArcGIS)','Estadística (R)'],
  'Ingeniería Ambiental':['Evaluación de impacto ambiental','Gestión de residuos','Tratamiento de aguas','Normativa ambiental','SIG (QGIS / ArcGIS)'],
  'Ingeniería de Software':['JavaScript','React','HTML y CSS','Git','SQL','Python','Pruebas de software','Figma','Investigación de usuarios'],
  'Tecnologías de la Información':['Redes','Linux','SQL','Soporte técnico','Ciberseguridad','Power BI','Python','Git'],
  'Comunicación':['Redacción periodística','Producción audiovisual','Locución','Community management','Edición de video','Fotografía'],
  'Criminología y Ciencias Forenses':['Criminalística','Investigación forense','Cadena de custodia','Análisis de evidencias','Redacción de informes periciales'],
  'Derecho':['Redacción jurídica','Litigación oral','Derecho laboral','Derecho civil','Contratos','Investigación jurídica'],
  'Economía':['Análisis económico','Econometría','Excel','Estadística (R / Stata)','Formulación de proyectos','Power BI'],
  'Gestión Pública y Desarrollo':['Administración pública','Contratación pública','Políticas públicas','Presupuesto público','Gestión de proyectos'],
  'Ciencias Políticas y Relaciones Internacionales':['Análisis internacional','Cooperación internacional','Protocolo','Inglés','Negociación'],
  'Trabajo Social':['Intervención social','Diagnóstico comunitario','Visitas domiciliarias','Gestión de casos','Redacción de informes sociales']
};
/* Competencias transversales: sirven para cualquier carrera. */
const COMP_TRANSV=['Comunicación','Trabajo en equipo','Organización','Liderazgo','Atención al cliente','Pensamiento analítico','Resolución de problemas','Excel'];
/* Sugerencias de competencias según una o varias carreras. */
function sugFor(carreras){const out=[];const add=s=>{if(!out.some(x=>norm(x)===norm(s)))out.push(s)};(carreras||[]).forEach(c=>(COMP_CAR[c]||[]).forEach(add));COMP_TRANSV.forEach(add);return out}
const SUG=[...new Set([].concat(...Object.values(COMP_CAR),COMP_TRANSV))];
const SECTORES=['Tecnología','Agroindustria','Construcción','Salud','Comercio','Turismo y hotelería','Servicios financieros','Educación','Pesca y alimentos'];
const CIUDADES=['Manta','Portoviejo','Montecristi','Jaramijó','Chone','Quito','Guayaquil'];
const NIV=['','Básico','Intermedio','Avanzado','Experto'];
const TRANSV=['comunicación','trabajo en equipo','organización','liderazgo','atención al cliente','pensamiento analítico','resolución de problemas','investigación de usuarios','negociación','creatividad','adaptabilidad'];
const compT=c=>c.t||(TRANSV.includes(norm(c.n))?'tra':'tec');
const EVT={proyecto:'Proyecto',experiencia:'Experiencia',certificacion:'Certificación',formacion:'Formación'};
const evTxt=c=>c.ev&&c.ev.d?`${EVT[c.ev.t]||'Evidencia'}: ${c.ev.d}`:'';
/* Salario Básico Unificado vigente (Anexo A.1, montos): parámetro administrable, valor 2026. */
const SBU=482;
const TIPOS={empleo:'Empleo',pasantia:'Pasantía',practicas:'Prácticas preprofesionales'};
const TCLS={empleo:'',pasantia:'t-cian',practicas:'t-morado'};
const PAL=['#374696','#258639','#D83B16','#643053','#1B7E94','#A42236','#005588'];
const colOf=id=>PAL[[...String(id)].reduce((a,c)=>a+c.charCodeAt(0),0)%PAL.length];
const ESTCOL={contratado:'#1F7A35',declinada:'#98A2B3',recibida:'#98A2B3',revision:'#D83B16',entrevista:'#374696',oferta:'#258639',descartada:'#A42236',retirada:'#98A2B3'};
const MODS={presencial:'Presencial',hibrida:'Híbrida',remota:'Remota'};
const EST={recibida:['Recibida','t-grey'],revision:['En revisión','t-warn'],entrevista:['Entrevista','t-indigo'],oferta:['Oferta','t-ok'],contratado:['Contratado','t-ok'],descartada:['No seleccionado','t-red'],retirada:['Retirada','t-grey']};
const SC={recibida:'#1B7E94',revision:'#374696',entrevista:'#643053',oferta:'#D83B16',contratado:'#258639',descartada:'#A42236',retirada:'#8A97A6'};
const FLOW=['recibida','revision','entrevista','oferta','contratado'];
/* Motivos objetivos de descarte (Anexo A.7): obligatorios al marcar «No seleccionado» y visibles para el candidato. Ninguno usa atributos protegidos. */
const MOT_DESC=['No cumple la formación requerida','No cumple las competencias técnicas requeridas','Le falta experiencia para el cargo','Horario o modalidad incompatibles','Otro perfil se ajustó mejor a la vacante','Plazas cubiertas'];
const TIPOV={completo:'Tiempo completo',medio:'Medio tiempo',pasantia:'Pasantía',practicas:'Prácticas preprofesionales'};
const RESV={completo:'Completó el período',contratado:'Fue contratado/a después',anticipado:'Terminó antes de lo previsto'};
EST.declinada=['Declinó la entrevista','t-grey'];
const MAXCAMB=2;
const ENT_ST={pendiente:['Pendiente de confirmación','t-warn'],confirmada:['Confirmada','t-ok'],reprog:['Cambio de horario solicitado','t-indigo'],rechazada:['Rechazada por el candidato','t-red'],cancelada:['Cancelada por la empresa','t-grey']};
const DIAS_L=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'],MESES_L=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const fmtE=s=>{const d=pISO(s);return d?`${DIAS_L[d.getDay()]} ${d.getDate()} de ${MESES_L[d.getMonth()]}`:''};const fmtEC=s=>{const t=fmtE(s);return t.charAt(0).toUpperCase()+t.slice(1)};
const bd=n=>{let x=addD(t0(),n);while(x.getDay()===0||x.getDay()===6)x=addD(x,1);return iso(x)};
const SLOTS=[];for(let h=8;h<18;h++){SLOTS.push(String(h).padStart(2,'0')+':00');SLOTS.push(String(h).padStart(2,'0')+':30')}
/* ---------- Agenda de entrevistas de la empresa ----------
   Cada empresa define qué días y en qué franjas entrevista, cuántas personas entrevistan
   a la vez y el margen entre entrevistas. Los horarios ofrecidos nunca chocan con
   otra entrevista ya agendada (pendiente, confirmada o en reprogramación). */
const AGENDA0={dias:[1,2,3,4,5],bloques:[['09:00','12:30'],['14:30','17:30']],paralelo:1,margen:15};
const agendaOf=e=>Object.assign({},AGENDA0,(e&&e.agenda)||{});
const hm=t=>{const [h,m]=t.split(':').map(Number);return h*60+m};const mh=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
/* Entrevistas que ocupan la agenda de la empresa: [{fecha,ini,fin,pid,quien}] */
function busyOf(empId,exclPid){const out=[];D.postulaciones.forEach(p=>{const v=vacOf(p.vacanteId);if(!v||v.empresaId!==empId||!p.ent||p.id===exclPid)return;const n=p.ent;if(!['pendiente','confirmada','reprog'].includes(n.estado))return;
  const u=userOf(p.userId),quien=u?u.nombres.split(' ')[0]+' '+u.apellidos.split(' ')[0]:'Candidato';
  out.push({fecha:n.fecha,ini:hm(n.hora),fin:hm(n.hora)+(+n.dur||45),pid:p.id,quien,vac:v.titulo,por:n.por||(titOf(empId)||{}).id});
  if(n.estado==='reprog'&&n.prop)out.push({fecha:n.prop.fecha,ini:hm(n.prop.hora),fin:hm(n.prop.hora)+(+n.dur||45),pid:p.id,quien:quien+' (propuesta)',vac:v.titulo,por:n.por||(titOf(empId)||{}).id})});return out}
/* Horarios de un día: [{hora,libre,choca}] según la agenda, la duración y lo ya agendado. */
function slotsDay(empId,fechaISO,dur,exclPid){const e=empOf(empId),A=agendaOf(e),d=pISO(fechaISO);if(!d||!A.dias.includes(d.getDay()))return [];
  const busy=busyOf(empId,exclPid).filter(b=>b.fecha===fechaISO),out=[];dur=+dur||45;
  A.bloques.forEach(([a,b])=>{for(let t=hm(a);t+dur<=hm(b);t+=30){const ch=busy.filter(x=>t<x.fin+A.margen&&x.ini<t+dur+A.margen);out.push({hora:mh(t),libre:ch.length<A.paralelo,choca:ch})}});return out}
/* Próximos días laborables con agenda (desde mañana). */
function agendaDays(empId,n){const A=agendaOf(empOf(empId)),out=[];let x=addD(t0(),1);for(let k=0;out.length<n&&k<60;k++,x=addD(x,1))if(A.dias.includes(x.getDay()))out.push(iso(x));return out}
function slotFree(empId,fechaISO,hora,dur,exclPid){return slotsDay(empId,fechaISO,dur,exclPid).some(s=>s.hora===hora&&s.libre)}

const LEGAL_V='v1.0 · 01/09/2026';
const HEUR=[
 ['Visibilidad del estado del sistema','Indicadores de pasos en registros y formularios, estado de la empresa (Pendiente/Aprobada/Rechazada) con fecha límite de 48 h laborables, seguimiento de postulaciones por etapas, barra de avance del perfil y avisos de confirmación.'],
 ['Relación con el mundo real','Lenguaje sencillo en español, fechas dd/mm/aaaa, montos en dólares, términos del medio laboral ecuatoriano (cédula, RUC, pasantía, prácticas preprofesionales).'],
 ['Control y libertad del usuario','Botón Deshacer al cambiar estados, retirar postulación, volver atrás, cancelar en cada ventana (también con Esc), editar y reenviar una empresa rechazada.'],
 ['Consistencia y estándares','Mismos componentes, colores institucionales (80 % azul, 20 % rojo), navegación fija por rol y los mismos estados con los mismos colores en todas las pantallas.'],
 ['Prevención de errores','Casillas no premarcadas, confirmación antes de acciones importantes, publicar vacantes bloqueado hasta que la empresa esté aprobada, correo pasado a minúsculas, montos completados con .00, máscaras de fecha y celular.'],
 ['Reconocer antes que recordar','Competencias sugeridas, filtros visibles, siguiente paso del perfil indicado, cuentas de prueba a un toque y datos ya ingresados reutilizados en la hoja de vida.'],
 ['Flexibilidad y eficiencia','Atajo “/” para buscar, filtros combinables, ordenar por coincidencia, hoja de vida generada automáticamente, cambio de estado directo en la lista del ATS.'],
 ['Diseño estético y minimalista','Una acción principal por pantalla, tarjetas con la información justa, formularios divididos en pasos cortos y detalles bajo demanda.'],
 ['Ayuda a reconocer y recuperarse de errores','Mensajes en español junto al campo que dicen qué falló y cómo corregirlo; estados vacíos con una salida clara; motivo visible cuando algo es rechazado.'],
 ['Ayuda y documentación','Botón de ayuda con preguntas frecuentes por rol, política de privacidad y términos accesibles, explicación de los criterios de coincidencia y este panel.']
];

/* ---------- Datos semilla ficticios ---------- */
function seed(){
  const T=t0(),d=n=>iso(addD(T,n));
  return {
    v:14, session:null, verify:null, correos:[], notifs:[], invs:[],
    empleos:[
      {id:'w1',userId:'u1',empresaId:'c1',vacanteId:'v9',pid:'p12',tipo:'practicas',cargo:'Practicante de desarrollo web',inicio:d(-190),finPrev:d(-100),fin:d(-100),horas:240,estado:'finalizado',resultado:'completo',conf:true,por:'u5',creado:d(-190),coment:'Excelente compromiso con el equipo.'},
      {id:'w3',userId:'u1',empresaId:'c3',vacanteId:'v4',pid:'p15',tipo:'pasantia',cargo:'Asistente de sistemas (pasantía)',inicio:d(-40),finPrev:d(50),fin:'',horas:320,estado:'activo',conf:null,por:'u7',creado:d(-2),ing:{hora:'08:00',por:'u7',lugar:'Av. Eloy Alfaro, sector La Pila, Montecristi',msg:'',ok:true}},
      {id:'w2',userId:'u2',empresaId:'c3',vacanteId:'v4',pid:'p5',tipo:'completo',cargo:'Asistente administrativo',inicio:d(-1),finPrev:'',fin:'',horas:'',estado:'activo',conf:null,por:'u7',creado:d(-1),ing:{hora:'08:00',por:'u7',lugar:'Av. Eloy Alfaro, sector La Pila, Montecristi',msg:'Trae tu cédula. Pregunta por Rosa en recepción.',ok:false}}
    ], prefs:{}, vistas:[{userId:'u1',empresaId:'c1',f:d(-3)},{userId:'u1',empresaId:'c1',f:d(-1)},{userId:'u3',empresaId:'c1',f:d(-2)}],
    users:[
      {id:'u1',rol:'candidato',email:'ana.mendoza@correo.ejemplo.ec',pass:'Candidato#2026',nombres:'Ana Lucía',apellidos:'Mendoza Vera',cedula:'1308456720',celular:'0991234567',tipo:'estudiante',verificado:true,creado:d(-40),consent:{terminos:LEGAL_V,privacidad:LEGAL_V,fecha:d(-40)}},
      {id:'u2',rol:'candidato',email:'luis.cedeno@correo.ejemplo.ec',pass:'Candidato#2026',nombres:'Luis Andrés',apellidos:'Cedeño Pico',cedula:'1312567892',celular:'0987654321',tipo:'graduado',verificado:true,creado:d(-60),consent:{terminos:LEGAL_V,privacidad:LEGAL_V,fecha:d(-60)}},
      {id:'u3',rol:'candidato',email:'carla.zambrano@correo.ejemplo.ec',pass:'Candidato#2026',nombres:'Carla Estefanía',apellidos:'Zambrano Loor',cedula:'1309981247',celular:'0961122334',tipo:'graduado',verificado:true,creado:d(-25),consent:{terminos:LEGAL_V,privacidad:LEGAL_V,fecha:d(-25)}},
      {id:'u4',rol:'candidato',email:'jorge.vera@correo.ejemplo.ec',pass:'Candidato#2026',nombres:'Jorge Iván',apellidos:'Vera Macías',cedula:'1315443208',celular:'0974455667',tipo:'estudiante',verificado:true,creado:d(-12),consent:{terminos:LEGAL_V,privacidad:LEGAL_V,fecha:d(-12)}},
      {id:'u9',rol:'candidato',email:'sofia.loor@correo.ejemplo.ec',pass:'Candidato#2026',nombres:'Sofía Daniela',apellidos:'Loor Bravo',cedula:'1307654325',celular:'0992223344',tipo:'graduado',verificado:true,creado:d(-30),consent:{terminos:LEGAL_V,privacidad:LEGAL_V,fecha:d(-30)}},
      {id:'u10',rol:'candidato',email:'kevin.mero@correo.ejemplo.ec',pass:'Candidato#2026',nombres:'Kevin Andrés',apellidos:'Mero Chávez',cedula:'1310987654',celular:'0981112233',tipo:'estudiante',verificado:true,creado:d(-18),consent:{terminos:LEGAL_V,privacidad:LEGAL_V,fecha:d(-18)}},
      {id:'u11',rol:'candidato',email:'valeria.ponce@correo.ejemplo.ec',pass:'Candidato#2026',nombres:'Valeria Nicole',apellidos:'Ponce Alava',cedula:'1305432195',celular:'0963334455',tipo:'graduado',verificado:true,creado:d(-22),consent:{terminos:LEGAL_V,privacidad:LEGAL_V,fecha:d(-22)}},
      {id:'u5',rol:'empresa',email:'rrhh@manabitech.ejemplo.ec',pass:'Empresa#2026',nombres:'Paola',apellidos:'Intriago Mero',cedula:'1317770012',celular:'0995566778',empresaId:'c1',erol:'titular',cargo:'Jefa de talento humano',verificado:true,creado:d(-80),consent:{terminos:LEGAL_V,privacidad:LEGAL_V,fecha:d(-80)}},
      {id:'u6',rol:'empresa',email:'talento@pacificofoods.ejemplo.ec',pass:'Empresa#2026',nombres:'Diego',apellidos:'Moreira Alcívar',cedula:'1306123454',celular:'0983344556',empresaId:'c2',erol:'titular',cargo:'Gerente de talento humano',verificado:true,creado:d(-1),consent:{terminos:LEGAL_V,privacidad:LEGAL_V,fecha:d(-1)}},
      {id:'u7',rol:'empresa',email:'contacto@montecristi.ejemplo.ec',pass:'Empresa#2026',nombres:'Rosa',apellidos:'Delgado Chávez',cedula:'1308456720',celular:'0967788990',empresaId:'c3',erol:'titular',cargo:'Gerente general',verificado:true,creado:d(-70),consent:{terminos:LEGAL_V,privacidad:LEGAL_V,fecha:d(-70)}},
      {id:'u12',rol:'empresa',erol:'colaborador',empresaId:'c1',email:'andres.palma@manabitech.ejemplo.ec',pass:'Empresa#2026',nombres:'Andrés',apellidos:'Palma Cedeño',cedula:'1312345679',celular:'0994455112',cargo:'Analista de selección',perms:{vac:true,ats:true,ent:true},estado:'activo',verificado:true,creado:d(-20),creadoPor:'u5',solicitud:d(-20),consent:{terminos:LEGAL_V,privacidad:LEGAL_V,fecha:d(-18)},hist:[{t:'Cuenta creada por Paola Intriago',f:d(-20)},{t:'Verificada por la ULEAM',f:d(-19),c:'ok'},{t:'Cuenta activada por el colaborador',f:d(-18),c:'ok'}]},
      {id:'u13',rol:'empresa',erol:'colaborador',empresaId:'c1',email:'mariajose.cevallos@manabitech.ejemplo.ec',pass:'',nombres:'María José',apellidos:'Cevallos Reyes',cedula:'1316543212',celular:'0978812345',cargo:'Jefa de operaciones',perms:{vac:true,ats:true,ent:false},estado:'pendiente',verificado:false,creado:d(-1),creadoPor:'u5',solicitud:d(-1),hist:[{t:'Cuenta creada por Paola Intriago',f:d(-1)}]},
      {id:'u8',rol:'admin',arol:'principal',email:'admin@uleam.ejemplo.ec',pass:'Admin#2026!',nombres:'Unidad de Vinculación',apellidos:'ULEAM',cargo:'Administración principal',verificado:true,creado:d(-120)},
      {id:'u14',rol:'admin',arol:'moderador',email:'carlos.zambrano@uleam.ejemplo.ec',pass:'Admin#2026!',nombres:'Carlos',apellidos:'Zambrano Vélez',cedula:'1309876124',cargo:'Analista de vinculación',aperms:{emp:true,vac:true,usr:false},estado:'activo',verificado:true,creado:d(-45),creadoPor:'u8',consent:{terminos:LEGAL_V,privacidad:LEGAL_V,fecha:d(-45)},hist:[{t:'Cuenta creada por Unidad de Vinculación',f:d(-45)},{t:'Cuenta activada',f:d(-45),c:'ok'}]}
    ],
    empresas:[
      {id:'c1',ruc:'1391234562001',razon:'ManabíTech Soluciones S.A.',comercial:'ManabíTech',sector:'Tecnología',tamano:'Mediana (50–199)',ciudad:'Manta',direccion:'Av. 24 y calle M3, edificio Pacífico, piso 4',telefono:'0995566778',web:'https://manabitech.ejemplo.ec',docs:{ruc:{name:'RUC-ManabiTech.pdf',size:412000},nombramiento:{name:'Nombramiento-representante.pdf',size:655000}},estado:'aprobada',solicitud:d(-80),revision:d(-79),color:'#374696',hist:[{t:'Solicitud enviada',f:d(-80),by:'Paola Intriago'},{t:'Empresa aprobada',f:d(-79),by:'Unidad de Vinculación',c:'ok'}]},
      {id:'c2',ruc:'1398765431001',razon:'Pacífico Foods Cía. Ltda.',comercial:'Pacífico Foods',sector:'Pesca y alimentos',tamano:'Grande (200 o más)',ciudad:'Manta',direccion:'Km 5 vía Manta–Rocafuerte',telefono:'0983344556',web:'https://pacificofoods.ejemplo.ec',docs:{ruc:{name:'RUC-PacificoFoods.pdf',size:380000},nombramiento:{name:'Nombramiento-PF.pdf',size:910000}},estado:'pendiente',solicitud:d(-1),color:'#0B6A80',hist:[{t:'Solicitud enviada',f:d(-1),by:'Diego Moreira'}]},
      {id:'c3',ruc:'1395551015001',razon:'Constructora Montecristi S.A.',comercial:'Constructora Montecristi',sector:'Construcción',tamano:'Mediana (50–199)',ciudad:'Montecristi',direccion:'Av. Eloy Alfaro, sector La Pila',telefono:'0967788990',web:'',docs:{ruc:{name:'RUC-Montecristi.pdf',size:300000},nombramiento:{name:'Nombramiento-CM.pdf',size:520000}},estado:'aprobada',solicitud:d(-70),revision:d(-69),color:'#D83B16',hist:[{t:'Solicitud enviada',f:d(-71),by:'Rosa Delgado'},{t:'Solicitud rechazada',f:d(-71),by:'Unidad de Vinculación',c:'red',m:'Faltaba el nombramiento del representante.'},{t:'Solicitud reenviada',f:d(-70),by:'Rosa Delgado'},{t:'Empresa aprobada',f:d(-69),by:'Unidad de Vinculación',c:'ok'}]},
      {id:'c4',ruc:'1390032176001',razon:'Clínica Brisas del Mar S.A.',comercial:'Clínica Brisas del Mar',sector:'Salud',tamano:'Pequeña (10–49)',ciudad:'Portoviejo',direccion:'Calle Olmedo y Sucre',telefono:'0952233445',web:'',docs:{ruc:{name:'RUC-ClinicaBrisas.pdf',size:280000},nombramiento:{name:'Nombramiento-CB.pdf',size:410000}},estado:'pendiente',solicitud:d(-3),color:'#643053',hist:[{t:'Solicitud enviada',f:d(-3),by:'Registro externo'}]}
    ],
    perfiles:{
      u1:{carrera:'Ingeniería de Software',nivel:'7.º nivel',inicio:'2022-04-18',fin:'',ciudad:'Manta',resumen:'Estudiante de 7.º nivel de Ingeniería de Software. Me gusta construir interfaces claras y accesibles; he desarrollado apps móviles híbridas y dashboards en proyectos integradores.',
        competencias:[{n:'JavaScript',l:3,ev:{t:'proyecto',d:'Sistema de turnos para el bar universitario'}},{n:'React',l:2,ev:{t:'proyecto',d:'Interfaz del sistema de turnos en React'}},{n:'HTML y CSS',l:3},{n:'Git',l:2},{n:'Power BI',l:2,ev:{t:'certificacion',d:'Curso de Power BI, ULEAM 2026'}},{n:'Trabajo en equipo',l:4,ev:{t:'experiencia',d:'Coordinación de la casa abierta de la facultad'}},{n:'Comunicación',l:3}],
        experiencia:[{id:'x1',empresa:'Proyecto integrador ULEAM',cargo:'Desarrolladora frontend',inicio:'2025-10-01',fin:'2026-02-28',desc:'App de agendamiento de citas médicas con prototipo validado con usuarios.'}],
        idiomas:[{idioma:'Español',nivel:'Nativo'},{idioma:'Inglés',nivel:'B1'}],
        certificados:[{id:'k1',nombre:'Curso de React básico',inst:'Centro de Educación Continua ULEAM',horas:40,fecha:d(-150),file:{name:'certificado-react.pdf',size:184000,gen:'curso'}},{id:'k2',nombre:'Taller de diseño de interfaces accesibles',inst:'Facultad de Ciencias de la Vida y Tecnologías',horas:20,fecha:d(-60),file:{name:'taller-accesibilidad.pdf',size:176000,gen:'curso'}}],
        portafolio:'https://github.com/ana-ejemplo',pretension:'',disponibilidad:'Medio tiempo'},
      u2:{carrera:'Administración de Empresas',nivel:'Graduado',inicio:'2018-04-10',fin:'2023-03-15',ciudad:'Montecristi',resumen:'Administrador con experiencia en procesos de compras y atención al cliente.',competencias:[{n:'Excel',l:3},{n:'Comunicación',l:4},{n:'Organización',l:3},{n:'Atención al cliente',l:4}],experiencia:[{id:'x2',empresa:'Comercial El Faro',cargo:'Asistente de compras',inicio:'2023-05-01',fin:'2025-08-31',desc:'Gestión de proveedores y control de inventarios.'}],idiomas:[{idioma:'Español',nivel:'Nativo'}],certificados:[],portafolio:'',pretension:'600.00',disponibilidad:'Tiempo completo'},
      u3:{carrera:'Ingeniería de Software',nivel:'Graduada',inicio:'2019-04-10',fin:'2024-03-20',ciudad:'Manta',resumen:'Ingeniera de software enfocada en desarrollo web y pruebas.',competencias:[{n:'JavaScript',l:3},{n:'React',l:3},{n:'Git',l:3},{n:'Pruebas de software',l:3},{n:'HTML y CSS',l:4}],experiencia:[{id:'x3',empresa:'Agencia Digital Manta',cargo:'Desarrolladora web',inicio:'2024-05-01',fin:'',desc:'Sitios web para clientes locales.'}],idiomas:[{idioma:'Inglés',nivel:'B2'}],certificados:[],portafolio:'',pretension:'850.00',disponibilidad:'Tiempo completo'},
      u9:{carrera:'Ingeniería de Software',nivel:'Graduada',inicio:'2019-04-08',fin:'2024-09-20',ciudad:'Portoviejo',resumen:'Ingeniera de software con experiencia en interfaces web accesibles y diseño de prototipos.',competencias:[{n:'JavaScript',l:3},{n:'React',l:3},{n:'HTML y CSS',l:4},{n:'Figma',l:3},{n:'Comunicación',l:3}],experiencia:[{id:'x9',empresa:'Estudio Creativo Portoviejo',cargo:'Desarrolladora frontend',inicio:'2024-10-01',fin:'',desc:'Desarrollo de sitios y paneles en React.'}],idiomas:[{idioma:'Inglés',nivel:'B2'}],certificados:[{id:'k9',nombre:'Accesibilidad web (WCAG)',inst:'Centro de Educación Continua ULEAM',horas:30,fecha:d(-300),file:{name:'wcag.pdf',size:180000,gen:'curso'}}],portafolio:'https://github.com/sofia-ejemplo',pretension:'800.00',disponibilidad:'Tiempo completo'},
      u10:{carrera:'Tecnologías de la Información',nivel:'8.º nivel',inicio:'2022-10-03',fin:'',ciudad:'Manta',resumen:'Estudiante de TI con práctica en soporte técnico y redes.',competencias:[{n:'Redes',l:3},{n:'Linux',l:3},{n:'Atención al cliente',l:3},{n:'Git',l:1}],experiencia:[{id:'x10',empresa:'Ciber Manta',cargo:'Auxiliar de soporte',inicio:'2025-01-10',fin:'2025-08-30',desc:'Mantenimiento de equipos y atención a usuarios.'}],idiomas:[{idioma:'Inglés',nivel:'A2'}],certificados:[],portafolio:'',pretension:'',disponibilidad:'Medio tiempo'},
      u11:{carrera:'Contabilidad y Auditoría',nivel:'Graduada',inicio:'2018-04-09',fin:'2023-03-17',ciudad:'Manta',resumen:'Contadora con manejo de bases de datos y tableros de indicadores.',competencias:[{n:'Excel',l:4},{n:'Power BI',l:3},{n:'SQL',l:2},{n:'Pensamiento analítico',l:3}],experiencia:[{id:'x11',empresa:'Comercial Pacífico',cargo:'Asistente contable',inicio:'2023-05-02',fin:'',desc:'Reportes financieros y conciliaciones.'}],idiomas:[{idioma:'Inglés',nivel:'B1'}],certificados:[{id:'k11',nombre:'Power BI intermedio',inst:'Centro de Educación Continua ULEAM',horas:40,fecha:d(-200),file:{name:'powerbi.pdf',size:181000,gen:'curso'}}],portafolio:'',pretension:'950.00',disponibilidad:'Tiempo completo'},
      u4:{carrera:'Tecnologías de la Información',nivel:'5.º nivel',inicio:'2023-10-02',fin:'',ciudad:'Manta',resumen:'',competencias:[{n:'Redes',l:2},{n:'Linux',l:2},{n:'HTML y CSS',l:1}],experiencia:[],idiomas:[],certificados:[],portafolio:'',pretension:'',disponibilidad:'Medio tiempo'}
    },
    vacantes:[
      {id:'v1',empresaId:'c1',titulo:'Desarrollador/a frontend junior',tipo:'empleo',modalidad:'hibrida',ciudad:'Manta',plazas:2,salMin:'750.00',salMax:'950.00',cierre:d(20),competencias:['JavaScript','React','HTML y CSS','Git','Trabajo en equipo'],carreras:['Ingeniería de Software','Tecnologías de la Información'],desc:'Te sumarás al equipo que construye la plataforma de reservas de nuestros clientes. Trabajarás con diseño y backend en sprints de dos semanas.',requisitos:'Estudiante de últimos niveles o graduado. Portafolio o repositorio con proyectos propios.',estado:'publicada',creada:d(-9)},
      {id:'v2',empresaId:'c1',titulo:'Pasante de QA y pruebas de software',tipo:'pasantia',modalidad:'presencial',ciudad:'Manta',plazas:1,salMin:'230.00',salMax:'230.00',cierre:d(12),competencias:['Pruebas de software','Comunicación','Organización'],carreras:['Ingeniería de Software','Tecnologías de la Información'],desc:'Apoyarás en la planificación y ejecución de pruebas manuales y en el registro de incidencias.',requisitos:'Matriculado desde 6.º nivel. Disponibilidad de 4 horas diarias.',estado:'publicada',creada:d(-6)},
      {id:'v3',empresaId:'c1',titulo:'Analista de datos con Power BI',tipo:'empleo',modalidad:'remota',ciudad:'Manta',plazas:1,salMin:'900.00',salMax:'1200.00',cierre:d(25),competencias:['Power BI','SQL','Excel','Pensamiento analítico'],carreras:['Ingeniería de Software','Tecnologías de la Información','Contabilidad y Auditoría'],desc:'Crearás tableros e informes para las áreas comerciales y de operaciones.',requisitos:'Conocimientos de modelado de datos y DAX básico.',estado:'publicada',creada:d(-3)},
      {id:'v4',empresaId:'c3',titulo:'Asistente administrativo/a',tipo:'empleo',modalidad:'presencial',ciudad:'Montecristi',plazas:1,salMin:'520.00',salMax:'600.00',cierre:d(8),competencias:['Excel','Comunicación','Organización','Atención al cliente'],carreras:['Administración de Empresas','Contabilidad y Auditoría'],desc:'Apoyo en la gestión documental, compras y atención a proveedores.',requisitos:'Graduado o egresado. Manejo de Excel intermedio.',estado:'publicada',creada:d(-15)},
      {id:'v5',empresaId:'c3',titulo:'Prácticas preprofesionales en obra civil',tipo:'practicas',modalidad:'presencial',ciudad:'Montecristi',plazas:3,salMin:'0.00',salMax:'0.00',cierre:d(30),competencias:['AutoCAD','Trabajo en equipo','Organización'],carreras:['Ingeniería Civil'],desc:'Acompañarás al residente de obra en el control de avance y calidad.',requisitos:'Estudiante desde 7.º nivel con seguro estudiantil vigente.',estado:'publicada',creada:d(-2)},
      {id:'v6',empresaId:'c1',titulo:'Técnico/a de soporte TI',tipo:'empleo',modalidad:'presencial',ciudad:'Manta',plazas:1,salMin:'600.00',salMax:'700.00',cierre:d(5),competencias:['Redes','Linux','Atención al cliente'],carreras:['Tecnologías de la Información','Ingeniería de Software'],desc:'Soporte a usuarios internos, mantenimiento de equipos y redes.',requisitos:'Disponibilidad para turnos rotativos.',estado:'publicada',creada:d(-11)},
      {id:'v7',empresaId:'c1',titulo:'Diseñador/a UX/UI junior',tipo:'empleo',modalidad:'hibrida',ciudad:'Manta',plazas:1,salMin:'700.00',salMax:'850.00',cierre:d(28),competencias:['Figma','Investigación de usuarios','Comunicación'],carreras:['Ingeniería de Software'],desc:'Diseñarás flujos y prototipos, y los validarás con usuarios reales.',requisitos:'Portafolio con al menos dos casos de estudio.',estado:'revision',creada:d(0),creadaPor:'u12'},
      {id:'v8',empresaId:'c1',titulo:'Asistente de marketing digital',tipo:'pasantia',modalidad:'hibrida',ciudad:'Manta',plazas:1,salMin:'250.00',salMax:'250.00',cierre:d(26),competencias:['Marketing digital','Comunicación','Organización'],carreras:['Mercadotecnia','Comunicación'],desc:'Apoyarás en la planificación de contenidos, campañas en redes y reportes de resultados.',requisitos:'Estudiante desde 6.º nivel. Portafolio de piezas o campañas (opcional).',estado:'aprobacion',creada:d(0),creadaPor:'u12'},
      {id:'v9',empresaId:'c1',titulo:'Prácticas preprofesionales en desarrollo web',tipo:'practicas',modalidad:'presencial',ciudad:'Manta',plazas:1,salMin:'0.00',salMax:'0.00',cierre:d(-200),competencias:['HTML y CSS','JavaScript','Git','Trabajo en equipo'],carreras:['Ingeniería de Software','Tecnologías de la Información'],desc:'Apoyo al equipo de desarrollo en el mantenimiento de sitios web de clientes.',requisitos:'Estudiante desde 6.º nivel.',estado:'cerrada',creada:d(-230),creadaPor:'u5'}
    ],
    postulaciones:[
      {id:'p1',vacanteId:'v1',userId:'u1',estado:'entrevista',fecha:d(-5),carta:'',ent:{fecha:bd(2),hora:'10:00',dur:'45',mod:'presencial',lugar:'Av. 24 y calle M3, edificio Pacífico, piso 4, Manta',link:'',msg:'Trae tu portafolio; conversaremos sobre tus proyectos en React.',por:'u5',estado:'pendiente',log:[{t:'Invitación enviada por la empresa',f:d(-1)}]},hist:[{e:'recibida',f:d(-5)},{e:'revision',f:d(-3)},{e:'entrevista',f:d(-1)}]},
      {id:'p2',vacanteId:'v3',userId:'u1',estado:'recibida',fecha:d(-1),carta:'',hist:[{e:'recibida',f:d(-1)}]},
      {id:'p3',vacanteId:'v1',userId:'u3',estado:'revision',fecha:d(-4),carta:'Tengo dos años de experiencia en React.',hist:[{e:'recibida',f:d(-4)},{e:'revision',f:d(-2)}]},
      {id:'p4',vacanteId:'v1',userId:'u4',estado:'recibida',fecha:d(-2),carta:'',hist:[{e:'recibida',f:d(-2)}]},
      {id:'p5',vacanteId:'v4',userId:'u2',estado:'contratado',fecha:d(-12),carta:'',hist:[{e:'recibida',f:d(-12)},{e:'revision',f:d(-10)},{e:'entrevista',f:d(-7)},{e:'oferta',f:d(-2)},{e:'contratado',f:d(-1)}]},
      {id:'p15',vacanteId:'v4',userId:'u1',estado:'contratado',fecha:d(-60),carta:'',hist:[{e:'recibida',f:d(-60)},{e:'revision',f:d(-57)},{e:'entrevista',f:d(-52)},{e:'oferta',f:d(-46)},{e:'contratado',f:d(-42)}]},
      {id:'p12',vacanteId:'v9',userId:'u1',estado:'contratado',fecha:d(-215),carta:'',pool:true,hist:[{e:'recibida',f:d(-215)},{e:'revision',f:d(-212)},{e:'entrevista',f:d(-205)},{e:'oferta',f:d(-195)},{e:'contratado',f:d(-190)}]},
      {id:'p13',vacanteId:'v9',userId:'u3',estado:'descartada',fecha:d(-214),carta:'',pool:true,hist:[{e:'recibida',f:d(-214)},{e:'revision',f:d(-212)},{e:'entrevista',f:d(-205)},{e:'descartada',f:d(-196)}]},
      {id:'p14',vacanteId:'v9',userId:'u4',estado:'descartada',fecha:d(-213),carta:'',pool:true,hist:[{e:'recibida',f:d(-213)},{e:'revision',f:d(-210)},{e:'descartada',f:d(-200)}]},
      {id:'p7',vacanteId:'v1',userId:'u9',estado:'recibida',fecha:d(-1),carta:'Me encanta construir interfaces accesibles.',hist:[{e:'recibida',f:d(-1)}]},
      {id:'p8',vacanteId:'v1',userId:'u10',estado:'descartada',fecha:d(-7),carta:'',hist:[{e:'recibida',f:d(-7)},{e:'descartada',f:d(-5)}]},
      {id:'p9',vacanteId:'v6',userId:'u10',estado:'entrevista',fecha:d(-4),carta:'',ent:{fecha:bd(3),hora:'15:00',dur:'30',mod:'virtual',lugar:'',link:'https://meet.ejemplo.ec/soporte-ti',msg:'',por:'u12',estado:'confirmada',log:[{t:'Invitación enviada por la empresa',f:d(-1)},{t:'El candidato confirmó la entrevista',f:d(0)}]},hist:[{e:'recibida',f:d(-4)},{e:'revision',f:d(-3)},{e:'entrevista',f:d(-1)}]},
      {id:'p10',vacanteId:'v3',userId:'u11',estado:'revision',fecha:d(-2),carta:'Trabajo a diario con Power BI y SQL.',hist:[{e:'recibida',f:d(-2)},{e:'revision',f:d(-1)}]},
      {id:'p11',vacanteId:'v2',userId:'u3',estado:'recibida',fecha:d(0),carta:'',hist:[{e:'recibida',f:d(0)}]},
      {id:'p6',vacanteId:'v6',userId:'u4',estado:'revision',fecha:d(-6),carta:'',hist:[{e:'recibida',f:d(-6)},{e:'revision',f:d(-4)}]}
    ]
  };
}
const KEY='empleo-uleam-v1';
let D;
try{D=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!D||D.v!==14)D=seed();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};
let V={view:'landing',param:null,prev:[],q:'',tipo:'all',mod:'all',ciudad:'all',orden:'reciente',tab:'',reg:{step:0,tipo:''}};
const me=()=>D.users.find(u=>u.id===D.session)||null;
const empOf=id=>D.empresas.find(e=>e.id===id);
const vacOf=id=>D.vacantes.find(v=>v.id===id);
const userOf=id=>D.users.find(u=>u.id===id);
const myEmp=()=>{const u=me();return u&&u.empresaId?empOf(u.empresaId):null};
/* ---------- Equipos: representante y colaboradores de empresa; administrador principal y moderadores ---------- */
const EPERM={vac:['Crear vacantes','Sus vacantes pasan por tu aprobación antes de enviarse a la ULEAM.'],ats:['Revisar postulantes','Ver perfiles y hojas de vida, y mover a los candidatos en el proceso.'],ent:['Agendar entrevistas','Invitar, reprogramar y cancelar entrevistas con la agenda de la empresa.']};
const APERM={emp:['Verificar empresas y colaboradores','Revisar documentos, aprobar o rechazar solicitudes.'],vac:['Moderar vacantes','Aprobar, rechazar o retirar vacantes.'],usr:['Consultar usuarios','Ver el listado de cuentas registradas.']};
const MST={pendiente:['t-warn','En verificación ULEAM'],porActivar:['t-indigo','Por activar'],activo:['t-ok','Activo'],suspendido:['t-grey','Suspendido'],rechazado:['t-red','Rechazado']};
const uname=u=>u?(u.nombres+' '+(u.apellidos||'')).trim():'';
const isTit=u=>!!u&&u.rol==='empresa'&&u.erol!=='colaborador';
const isPrin=u=>!!u&&u.rol==='admin'&&u.arol!=='moderador';
const mActive=u=>!u.estado||u.estado==='activo';
function can(k,u){u=u||me();if(!u)return false;if(u.rol==='empresa')return isTit(u)||!!(u.perms&&u.perms[k]);if(u.rol==='admin')return k!=='tit'&&(isPrin(u)||!!(u.aperms&&u.aperms[k]));return false}
const titOf=empId=>D.users.find(u=>u.empresaId===empId&&u.erol!=='colaborador');
const teamOf=empId=>D.users.filter(u=>u.empresaId===empId);
const roleLbl=u=>u.rol==='empresa'?(isTit(u)?'Empresa · Representante':'Empresa · Colaborador'):u.rol==='admin'?(isPrin(u)?'Administración':'Administración · Moderador'):'Candidato';
/* Avisos al equipo: representante + colaboradores activos con el permiso indicado. */
function empNotify(empId,txt,go,perm){teamOf(empId).filter(u=>mActive(u)&&(isTit(u)||!perm||can(perm,u))).forEach(u=>notify(u.id,txt,go))}
function admNotify(txt,go,perm){D.users.filter(u=>u.rol==='admin'&&mActive(u)&&(!perm||can(perm,u))).forEach(u=>notify(u.id,txt,go))}
const pendColabs=()=>D.users.filter(u=>u.erol==='colaborador'&&u.estado==='pendiente');
const domOf=m=>(m||'').split('@')[1]||'';
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const iaOn=()=>{const u=me();return !(u&&D.prefs[u.id]&&D.prefs[u.id].ia===false)};
function notify(userId,txt,go){D.notifs.unshift({id:uid('n'),userId,txt,go:go||null,f:iso(t0()),leido:false})}
function mail(to,asunto,cuerpo){D.correos.unshift({to,asunto,cuerpo,f:new Date().toLocaleString('es-EC')})}
