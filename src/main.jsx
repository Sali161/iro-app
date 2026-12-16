import React from 'react';
import { createRoot } from 'react-dom/client';
import { createClient } from '@supabase/supabase-js';
import './style.css';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

function Mark({type}) {
  // Original IRO icon family: preserve the five approved concepts and palette.
  if (type === 'discover') return <svg viewBox="0 0 48 48" aria-hidden="true">
    <path d="M7 39V23a13 13 0 0 1 26 0v16" fill="none" stroke="#D8C6A7" strokeWidth="7" strokeLinecap="round"/>
    <path d="M15 39V23a13 13 0 0 1 26 0v16" fill="none" stroke="#A94F3C" strokeWidth="7" strokeLinecap="round"/>
    <circle cx="28" cy="23" r="4.2" fill="#D9A441"/>
  </svg>;
  if (type === 'create') return <svg viewBox="0 0 48 48" aria-hidden="true">
    <rect x="4" y="5" width="25" height="25" rx="5" fill="#7E91A0"/>
    <rect x="18" y="18" width="25" height="25" rx="5" fill="#A94F3C"/>
    <rect x="11" y="11" width="25" height="25" rx="5" fill="#D9A441"/>
  </svg>;
  if (type === 'apply') return <svg viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="15" cy="14" r="10" fill="#D8C6A7"/>
    <path d="M7 40C7 27 15 18 27 18c8 0 14 4 14 11 0 7-7 11-17 11Z" fill="#A94F3C"/>
    <path d="M27 40V28a12 12 0 0 1 12 12Z" fill="#78805B"/>
  </svg>;
  if (type === 'identify') return <svg viewBox="0 0 48 48" aria-hidden="true">
    <path d="M6 17V6h11M31 6h11v11M42 31v11H31M17 42H6V31" fill="none" stroke="#51483E" strokeWidth="3" strokeLinecap="square"/>
    <circle cx="20" cy="24" r="10" fill="#7E91A0"/>
    <circle cx="28" cy="24" r="10" fill="#D9A441"/>
    <path d="M24 15.2a10 10 0 0 1 0 17.6 10 10 0 0 1 0-17.6Z" fill="#78805B"/>
  </svg>;
  return <svg viewBox="0 0 48 48" aria-hidden="true">
    <path d="M15 5h18v38l-9-8-9 8Z" fill="#A94F3C"/>
    <circle cx="24" cy="18" r="6" fill="#D8C6A7"/>
  </svg>;
}


const I18N = {
  'Archive':'Archivo','Volver al archivo':'Volver al archivo','Back to Discover':'Volver a Discover','THE COLOR ARCHIVE':'EL ARCHIVO DEL COLOR','Saved to MY IRO':'Guardado en MY IRO','Save to MY IRO':'Guardar en MY IRO','View source ↗':'Ver fuente ↗','A world':'Un mundo','of color.':'de color.','An atlas of color relationships, moods and possibilities.':'Un atlas de relaciones cromáticas, sensaciones y posibilidades.','THE ARCHIVE':'EL ARCHIVO','Color combinations':'Combinaciones de color','palettes':'paletas','Search colors, names or moods…':'Buscar colores, nombres o sensaciones…','Clear search':'Borrar búsqueda','All':'Todos','Two colors':'Dos colores','Three colors':'Tres colores','Four colors':'Cuatro colores','Loading the color archive…':'Cargando el archivo de color…','No combinations found. Try another search.':'No se han encontrado combinaciones. Prueba otra búsqueda.','Find the':'Encuentra el','exact color.':'color exacto.','Bring a photograph into IRO. Discover its palette and inspect any point in the image.':'Añade una fotografía a IRO. Descubre su paleta e identifica cualquier punto de la imagen.','Choose a photograph':'Elegir una fotografía','Use a JPG, PNG or photograph from your device. Your image is processed in this browser.':'Utiliza una imagen JPG, PNG o una fotografía de tu dispositivo. La imagen se procesa en este navegador.','Uploaded photograph for color identification':'Fotografía cargada para identificar colores','Tap or click anywhere on the photograph to identify that color.':'Pulsa o haz clic en cualquier punto de la fotografía para identificar ese color.','SELECTED COLOR':'COLOR SELECCIONADO','Copy HEX':'Copiar HEX','IMAGE ANALYSIS':'ANÁLISIS DE IMAGEN','Dominant colors':'Colores dominantes','Use palette in CREATE':'Usar paleta en CREATE','Remove photograph':'Eliminar fotografía','Your image will become a color map.':'Tu imagen se convertirá en un mapa de color.','Color,':'El color,','lived in.':'hecho vida.','Take a palette beyond the screen. Dress, shape a room or create a visual direction.':'Lleva una paleta más allá de la pantalla. Viste, diseña un espacio o crea una dirección visual.','Compose a look':'Crea un conjunto','A color study for an everyday outfit':'Un estudio de color para un conjunto diario','LOOK NAME':'NOMBRE DEL CONJUNTO','TYPE':'TIPO','Outfit':'Conjunto','Work':'Trabajo','Weekend':'Fin de semana','Occasion':'Ocasión','Save look to MY IRO':'Guardar conjunto en MY IRO','YOUR WARDROBE':'TU ARMARIO','Saved looks':'Conjuntos guardados','Your saved looks will appear here.':'Tus conjuntos guardados aparecerán aquí.','Shape a room':'Diseña un espacio','A simple color composition for a room. Adjust each surface below.':'Una composición de color para una estancia. Ajusta cada superficie a continuación.','PROJECT NAME':'NOMBRE DEL PROYECTO','ATMOSPHERE':'AMBIENTE','Calm':'Sereno','Balanced':'Equilibrado','Expressive':'Expresivo','Use the three colors as a starting point: dominant surface, main furniture and small accents.':'Utiliza los tres colores como punto de partida: superficie dominante, mobiliario principal y pequeños acentos.','Frame an idea':'Da forma a una idea','TITLE':'TÍTULO','COLOR AS A LANGUAGE':'EL COLOR COMO LENGUAJE','A simple art direction board for photography, graphic design or a personal project.':'Un panel de dirección artística para fotografía, diseño gráfico o un proyecto personal.','Make':'Crea','your color.':'tu color.','A space to compose, adjust and keep color relationships that feel like yours.':'Un espacio para componer, ajustar y conservar relaciones cromáticas que sientas propias.','YOUR CANVAS':'TU LIENZO','Build a palette':'Crea una paleta','PALETTE NAME':'NOMBRE DE LA PALETA','Name your palette':'Pon nombre a tu paleta','Remove color':'Eliminar color','+ Add a color':'＋ Añadir un color','FIND A HARMONY':'ENCUENTRA UNA ARMONÍA','Analogous':'Análoga','Complementary':'Complementaria','Triadic':'Triádica','Harmonies are generated from your first color. You can edit every tone afterwards.':'Las armonías se generan a partir del primer color. Después puedes editar cada tono.','Save to MY IRO':'Guardar en MY IRO','YOUR COLLECTION':'TU COLECCIÓN','Saved creations':'Creaciones guardadas','Your color studies will appear here when you save them.':'Tus estudios de color aparecerán aquí cuando los guardes.','Delete saved palette':'Eliminar paleta guardada','Your own':'Tu propia','color story.':'historia del color.','A personal archive of palettes, ideas and combinations worth keeping.':'Un archivo personal de paletas, ideas y combinaciones que merece la pena conservar.','FAVORITES':'FAVORITOS','CREATIONS':'CREACIONES','LOOKS':'CONJUNTOS','MY PALETTES':'MIS PALETAS','A PLACE TO KEEP WHAT YOU LOVE':'UN LUGAR PARA GUARDAR LO QUE TE GUSTA','Start collecting.':'Empieza a coleccionar.','Open any combination in DISCOVER and save it here with the heart.':'Abre cualquier combinación en DISCOVER y guárdala aquí con el corazón.','Explore the archive':'Explorar el archivo','YOUR PERSONAL COLOR LAB':'TU LABORATORIO DE COLOR','Nothing saved yet.':'Todavía no hay nada guardado.','Create a palette in CREATE and save it to build your collection.':'Crea una paleta en CREATE y guárdala para construir tu colección.','Open CREATE':'Abrir CREATE','YOUR DIGITAL CLOSET':'TU ARMARIO DIGITAL','Your looks live here.':'Tus conjuntos están aquí.','Save an outfit in APPLY · WARDROBE to see it in this collection.':'Guarda un conjunto en APPLY · WARDROBE para verlo en esta colección.','Open WARDROBE':'Abrir WARDROBE','Remove favorite':'Eliminar de favoritos','COLOR SCANNER':'ESCÁNER DE COLOR','COLOR IN REAL LIFE':'EL COLOR EN LA VIDA REAL','YOUR DIGITAL CLOSET':'TU ARMARIO DIGITAL','SPACES IN COLOR':'ESPACIOS EN COLOR','VISUAL DIRECTION':'DIRECCIÓN VISUAL','COLOR LABORATORY':'LABORATORIO DE COLOR','YOUR COLOR COLLECTION':'TU COLECCIÓN DE COLOR','THE ART OF COLOR':'EL ARTE DEL COLOR','Connection:':'Conexión:','No se han configurado las variables de conexión.':'No se han configurado las variables de conexión.','Two colors':'Dos colores','Three colors':'Tres colores','Four colors':'Cuatro colores','COLOR SCANNER':'ESCÁNER DE COLOR','Find the':'Encuentra el','exact color.':'color exacto.','Take a palette beyond the screen. Dress, shape a room or create a visual direction.':'Lleva una paleta más allá de la pantalla. Viste, diseña un espacio o crea una dirección visual.','Compose a look':'Crea un conjunto','Shape a room':'Diseña un espacio','Frame an idea':'Da forma a una idea','A study in color':'Un estudio de color','VOL. 01':'VOL. 01','IRO / COLOR STUDY':'IRO / ESTUDIO DE COLOR','COLOR 01':'COLOR 01','COLOR 02':'COLOR 02','COLOR 03':'COLOR 03','SHOES':'ZAPATOS','TROUSERS':'PANTALONES','TOP':'PARTE SUPERIOR','WALL':'PARED','SOFA / LARGE PIECE':'SOFÁ / PIEZA PRINCIPAL','ACCENTS':'ACENTOS','Archive':'Archivo','Color':'Color','Connection:':'Conexión:','Everyday look':'Conjunto diario','Living room study':'Estudio de salón','A study in color':'Un estudio de color'
};
const ENGLISH = Object.fromEntries(Object.entries(I18N).map(([en,es])=>[es,en]));
function translatePage(root, language) {
  const dict = language === 'es' ? I18N : ENGLISH;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node=>{ const raw=node.nodeValue; const trimmed=raw.trim(); if(!trimmed) return; let next=dict[trimmed];
    if(!next && language==='es') { const m=trimmed.match(/^(\d+) palettes$/); if(m) next=`${m[1]} paletas`; const c=trimmed.match(/^(\d+) colors$/); if(c) next=`${c[1]} colores`; const c2=trimmed.match(/^(\d+) SAVED$/); if(c2) next=`${c2[1]} GUARDADOS`; }
    if(!next && language==='en') { const m=trimmed.match(/^(\d+) paletas$/); if(m) next=`${m[1]} palettes`; const c=trimmed.match(/^(\d+) colores$/); if(c) next=`${c[1]} colors`; const c2=trimmed.match(/^(\d+) GUARDADOS$/); if(c2) next=`${c2[1]} SAVED`; }
    if(next) node.nodeValue=raw.replace(trimmed,next);
  });
  root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(el=>['placeholder','aria-label','title'].forEach(attr=>{const v=el.getAttribute(attr); if(v && dict[v]) el.setAttribute(attr,dict[v]);}));
}

const tabs = [
  ['discover','DISCOVER','Descubrir'],
  ['create','CREATE','Crear'],
  ['apply','APPLY','Aplicar'],
  ['identify','IDENTIFY','Identificar'],
  ['myiro','MY IRO','Mi espacio']
];

function swatches(p) {
  return [1,2,3,4].slice(0, Number(p.color_count || 0)).map(n => p[`hex_${n}`]).filter(Boolean);
}


function hexToHsl(hex) {
  const clean = hex.replace('#','');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return [0,0,50];
  let r=parseInt(clean.slice(0,2),16)/255, g=parseInt(clean.slice(2,4),16)/255, b=parseInt(clean.slice(4,6),16)/255;
  const max=Math.max(r,g,b), min=Math.min(r,g,b), d=max-min;
  let h=0, s=0, l=(max+min)/2;
  if (d) {
    s=d/(1-Math.abs(2*l-1));
    if(max===r) h=60*(((g-b)/d)%6);
    else if(max===g) h=60*((b-r)/d+2);
    else h=60*((r-g)/d+4);
  }
  return [(h+360)%360,s*100,l*100];
}
function hslToHex(h,s,l) {
  s/=100; l/=100;
  const c=(1-Math.abs(2*l-1))*s, x=c*(1-Math.abs((h/60)%2-1)), m=l-c/2;
  let r=0,g=0,b=0;
  if(h<60){r=c;g=x;} else if(h<120){r=x;g=c;} else if(h<180){g=c;b=x;}
  else if(h<240){g=x;b=c;} else if(h<300){r=x;b=c;} else {r=c;b=x;}
  return '#'+[r,g,b].map(v=>Math.round((v+m)*255).toString(16).padStart(2,'0')).join('').toUpperCase();
}
function createHarmony(hex, kind) {
  const [h,s,l]=hexToHsl(hex);
  const shifts = kind==='complementary' ? [0,180] : kind==='triadic' ? [0,120,240] : [-30,0,30];
  return shifts.map(shift=>hslToHex((h+shift+360)%360,Math.max(28,s),Math.min(78,Math.max(24,l))));
}

function App() {
  const [active,setActive] = React.useState('discover');
  const [language,setLanguage] = React.useState(() => localStorage.getItem('iro-language') || 'es');
  const appRef = React.useRef(null);
  React.useEffect(() => { localStorage.setItem('iro-language', language); document.documentElement.lang = language; if(appRef.current) translatePage(appRef.current, language); }, [language, active, selected, loading, error, count, search, identifyImage, identifyColors, applyMode, mySection, favorites.length, savedCreations.length, wardrobe.length]);
  React.useEffect(() => { if(!appRef.current) return; const observer = new MutationObserver(() => translatePage(appRef.current, language)); observer.observe(appRef.current,{subtree:true,childList:true,characterData:true}); return () => observer.disconnect(); }, [language]);
  const [palettes,setPalettes] = React.useState([]);
  const [loading,setLoading] = React.useState(true);
  const [error,setError] = React.useState('');
  const [count,setCount] = React.useState('all');
  const [search,setSearch] = React.useState('');
  const [selected,setSelected] = React.useState(null);
  const [mySection,setMySection] = React.useState('favorites');
  const [favorites,setFavorites] = React.useState(() => { try { return JSON.parse(localStorage.getItem('iro-favorites') || '[]'); } catch { return []; } });
  const [total,setTotal] = React.useState(0);
  const [draftName,setDraftName] = React.useState('Mi estudio de color');
  const [draftColors,setDraftColors] = React.useState(['#A94F3C','#D8C6A7','#78805B']);
  const [harmony,setHarmony] = React.useState('custom');
  const [applyMode,setApplyMode] = React.useState('wardrobe');
  const [applyPalette,setApplyPalette] = React.useState(['#A94F3C','#D8C6A7','#78805B']);
  const [wardrobe,setWardrobe] = React.useState(() => { try { return JSON.parse(localStorage.getItem('iro-wardrobe') || '[]'); } catch { return []; } });
  const [garmentName,setGarmentName] = React.useState('Conjunto diario');
  const [garmentType,setGarmentType] = React.useState('Outfit');
  const [interiorName,setInteriorName] = React.useState('Estudio de salón');
  const [interiorStyle,setInteriorStyle] = React.useState('Balanced');
  const [inspirationTitle,setInspirationTitle] = React.useState('Un estudio de color');
  const [identifyImage,setIdentifyImage] = React.useState('');
  const [identifyColors,setIdentifyColors] = React.useState([]);
  const [pickedColor,setPickedColor] = React.useState('#A94F3C');
  const [identifyFileName,setIdentifyFileName] = React.useState('');
  const [savedCreations,setSavedCreations] = React.useState(() => {
    try { return JSON.parse(localStorage.getItem('iro-creations') || '[]'); } catch { return []; }
  });

  React.useEffect(() => {
    let alive = true;
    async function load() {
      if (!supabase) { setError('No se han configurado las variables de conexión.'); setLoading(false); return; }
      setLoading(true); setError('');
      let q = supabase.from('palettes').select('*', {count:'exact'}).order('title',{ascending:true}).limit(500);
      if (count !== 'all') q = q.eq('color_count',Number(count));
      const {data,error,count: rowCount} = await q;
      if (!alive) return;
      if (error) setError(error.message);
      else { setPalettes(data || []); setTotal(rowCount ?? (data || []).length); }
      setLoading(false);
    }
    load();
    return () => { alive=false; };
  },[count]);

  const filtered = palettes.filter(p => [p.title,p.title_ja,p.summary,p.dominant_hue,p.moods,p.color_1,p.color_2,p.color_3,p.color_4].filter(Boolean).join(' ').toLowerCase().includes(search.toLowerCase()));
  const currentTab = tabs.find(t=>t[0]===active);
  function updateDraftColor(index,value) {
    setDraftColors(colors=>colors.map((c,i)=>i===index?value.toUpperCase():c));
    setHarmony('custom');
  }
  function applyHarmony(kind) {
    const generated=createHarmony(draftColors[0],kind);
    setDraftColors(generated);
    setHarmony(kind);
  }
  function saveCreation() {
    const item={id:Date.now(),name:draftName.trim()||'Untitled palette',colors:draftColors,createdAt:new Date().toISOString()};
    const next=[item,...savedCreations];
    setSavedCreations(next);
    localStorage.setItem('iro-creations',JSON.stringify(next));
  }
  function handleIdentifyFile(event) {
    const file=event.target.files?.[0];
    if (!file) return;
    if (identifyImage) URL.revokeObjectURL(identifyImage);
    const url=URL.createObjectURL(file);
    setIdentifyImage(url);
    setIdentifyFileName(file.name);
    setIdentifyColors([]);
    setPickedColor('#A94F3C');
  }
  function analyzeImage(event) {
    const img=event.currentTarget;
    const canvas=document.createElement('canvas');
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    const scale=Math.min(1,240/Math.max(img.naturalWidth,img.naturalHeight));
    canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));
    canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
    ctx.drawImage(img,0,0,canvas.width,canvas.height);
    const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data;
    const buckets=new Map();
    for(let i=0;i<pixels.length;i+=16){
      if(pixels[i+3]<180) continue;
      const r=Math.round(pixels[i]/32)*32, g=Math.round(pixels[i+1]/32)*32, b=Math.round(pixels[i+2]/32)*32;
      const key=[Math.min(255,r),Math.min(255,g),Math.min(255,b)].map(v=>v.toString(16).padStart(2,'0')).join('').toUpperCase();
      buckets.set(key,(buckets.get(key)||0)+1);
    }
    const colors=[...buckets.entries()].sort((a,b)=>b[1]-a[1]).slice(0,5).map(([hex])=>'#'+hex);
    setIdentifyColors(colors);
    if(colors[0]) setPickedColor(colors[0]);
  }
  function pickImageColor(event) {
    const img=event.currentTarget;
    const rect=img.getBoundingClientRect();
    const x=Math.max(0,Math.min(img.naturalWidth-1,Math.floor((event.clientX-rect.left)/rect.width*img.naturalWidth)));
    const y=Math.max(0,Math.min(img.naturalHeight-1,Math.floor((event.clientY-rect.top)/rect.height*img.naturalHeight)));
    const canvas=document.createElement('canvas'); canvas.width=img.naturalWidth; canvas.height=img.naturalHeight;
    const ctx=canvas.getContext('2d',{willReadFrequently:true}); ctx.drawImage(img,0,0);
    const px=ctx.getImageData(x,y,1,1).data;
    const hex='#'+[px[0],px[1],px[2]].map(v=>v.toString(16).padStart(2,'0')).join('').toUpperCase();
    setPickedColor(hex);
  }
  function useIdentifiedPalette() {
    if(identifyColors.length){setDraftColors(identifyColors.slice(0,5));setDraftName(identifyFileName.replace(/\\.[^.]+$/,'')||'Photo palette');setActive('create');}
  }
  function saveWardrobe() {
    const item={id:Date.now(),name:garmentName.trim()||'Untitled look',type:garmentType,colors:applyPalette,createdAt:new Date().toISOString()};
    const next=[item,...wardrobe]; setWardrobe(next); localStorage.setItem('iro-wardrobe',JSON.stringify(next));
  }
  function deleteWardrobe(id) {
    const next=wardrobe.filter(item=>item.id!==id); setWardrobe(next); localStorage.setItem('iro-wardrobe',JSON.stringify(next));
  }
  function deleteCreation(id) {
    const next=savedCreations.filter(item=>item.id!==id);
    setSavedCreations(next);
    localStorage.setItem('iro-creations',JSON.stringify(next));
  }

  function toggleFavorite(palette) {
    const exists=favorites.some(item=>item.slug===palette.slug);
    const next=exists?favorites.filter(item=>item.slug!==palette.slug):[palette,...favorites];
    setFavorites(next);
    localStorage.setItem('iro-favorites',JSON.stringify(next));
  }
  function openPalette(palette) {
    setSelected(palette);
    setActive('discover');
  }

  return <div className="app-shell" ref={appRef}>
    <header className="topbar">
      <button className="brand-lockup" onClick={()=>{setActive('discover');setSelected(null)}} aria-label="IRO — The Art of Color, inicio">
        <span className="brand-type">IRO<span className="brand-kanji">色</span></span>
        <svg className="brand-symbol" viewBox="0 0 64 30" aria-hidden="true">
          <circle cx="25" cy="15" r="13" fill="#D8C6A7"/>
          <circle cx="39" cy="15" r="13" fill="#A94F3C"/>
        </svg>
        <span className="brand-descriptor">THE ART OF COLOR</span>
      </button>
      <div className="top-tools"><div className="language-switch" aria-label="Language"><button className={language==='es'?'chosen':''} aria-pressed={language==='es'} onClick={()=>setLanguage('es')}>ES</button><span>/</span><button className={language==='en'?'chosen':''} aria-pressed={language==='en'} onClick={()=>setLanguage('en')}>EN</button></div><button className="top-action" aria-label="Volver al archivo" onClick={()=>{setActive('discover');setSelected(null)}}>Archive</button></div>
    </header>

    <main className="main-content">
      {active === 'discover' && <>
        {selected ? <section className="detail-view">
          <button className="back-link" onClick={()=>setSelected(null)}>← Volver a Discover</button>
          <p className="eyebrow">THE COLOR ARCHIVE · {selected.color_count} COLORS</p>
          <h1 className="detail-title">{selected.title}</h1>
          {selected.title_ja && <p className="japanese">{selected.title_ja}</p>}
          <button className={`favorite-toggle ${favorites.some(item=>item.slug===selected.slug)?'is-saved':''}`} onClick={()=>toggleFavorite(selected)}>
            <span>{favorites.some(item=>item.slug===selected.slug)?'♥':'♡'}</span>
            {favorites.some(item=>item.slug===selected.slug)?'Saved to MY IRO':'Save to MY IRO'}
          </button>
          <div className="detail-swatches">{swatches(selected).map((hex,i)=><div key={i} style={{background:hex}}><span>{hex}</span></div>)}</div>
          <p className="detail-summary">{selected.summary}</p>
          <div className="detail-meta"><span>ERA</span><strong>{selected.era || '—'}</strong><span>MOOD</span><strong>{(selected.moods || '—').replaceAll('|',' · ')}</strong><span>HUE</span><strong>{selected.dominant_hue || '—'}</strong></div>
          <div className="color-list">{swatches(selected).map((hex,i)=><div className="color-row" key={i}><span className="color-dot" style={{background:hex}}/><div><strong>{selected[`color_${i+1}`] || 'Color'}</strong><small>{selected[`color_${i+1}_ja`] || ''}</small></div><code>{hex}</code></div>)}</div>
          {selected.canonical_url && <a className="source-link" href={selected.canonical_url} target="_blank" rel="noreferrer">View source ↗</a>}
        </section> : <>
          <section className="discover-hero">
            <p className="eyebrow">DISCOVER · EXPLORE · CREATE</p>
            <h1>A world<br/><i>of color.</i></h1>
            <p className="hero-copy">An atlas of color relationships, moods and possibilities.</p>
          </section>
          <section className="archive">
            <div className="section-heading"><div><p className="eyebrow">THE ARCHIVE</p><h2>Color combinations</h2></div><span className="result-count">{loading ? '…' : `${total} palettes`}</span></div>
            <label className="searchbox"><span>⌕</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search colors, names or moods…"/>{search && <button onClick={()=>setSearch('')} aria-label="Clear search">×</button>}</label>
            <div className="filter-row">{[['all','All'],['2','Two colors'],['3','Three colors'],['4','Four colors']].map(([v,l])=><button key={v} onClick={()=>setCount(v)} className={count===v?'active':''}>{l}</button>)}</div>
            {loading ? <p className="status">Loading the color archive…</p> : error ? <p className="status error">Connection: {error}</p> : filtered.length===0 ? <p className="status">No combinations found. Try another search.</p> :
              <div className="palette-list">{filtered.map(p=><button className="palette-card" key={p.slug} onClick={()=>setSelected(p)}>
                <div className="palette-strip">{swatches(p).map((hex,i)=><span key={i} style={{background:hex}}/>)}</div>
                <div className="palette-card-info"><div className="palette-title-line"><h3>{p.title || p.slug}</h3><span>{p.color_count}C</span></div><p>{p.title_ja || ''}</p><small>{(p.dominant_hue || 'COLOR').toUpperCase()} · {(p.era || 'IRO ARCHIVE').toUpperCase()}</small></div>
                <span className="card-arrow">↗</span>
              </button>)}</div>
            }
          </section>
        </>}
      </>}
      {active === 'identify' && <section className="identify-view">
        <div className="identify-intro"><p className="eyebrow">IDENTIFY · COLOR SCANNER</p><h1>Find the<br/><i>exact color.</i></h1><p className="hero-copy">Bring a photograph into IRO. Discover its palette and inspect any point in the image.</p></div>
        <div className="identify-upload">
          <label className="upload-button"><span>＋</span> Choose a photograph<input type="file" accept="image/*" onChange={handleIdentifyFile}/></label>
          <p className="helper-copy">Use a JPG, PNG or photograph from your device. Your image is processed in this browser.</p>
        </div>
        {identifyImage ? <>
          <div className="identify-photo-wrap">
            <img className="identify-photo" src={identifyImage} alt="Uploaded photograph for color identification" onLoad={analyzeImage} onClick={pickImageColor}/>
            <p className="photo-hint">Tap or click anywhere on the photograph to identify that color.</p>
          </div>
          <div className="picked-color-panel"><div className="picked-preview" style={{background:pickedColor}}/><div className="picked-meta"><span className="eyebrow">SELECTED COLOR</span><strong>{pickedColor}</strong><small>HEX · RGB {pickedColor.match(/[A-Fa-f0-9]{2}/g)?.map(v=>parseInt(v,16)).join(', ')}</small></div><button onClick={()=>{navigator.clipboard?.writeText(pickedColor)}}>Copy HEX</button></div>
          <div className="identified-palette"><div className="section-heading"><div><p className="eyebrow">IMAGE ANALYSIS</p><h2>Dominant colors</h2></div><span className="result-count">{identifyColors.length} COLORS</span></div>
            <div className="identified-swatches">{identifyColors.map((hex,i)=><button key={hex} onClick={()=>setPickedColor(hex)} title={`Select ${hex}`} style={{background:hex}}><span>{hex}</span></button>)}</div>
            <button className="save-palette" onClick={useIdentifiedPalette} disabled={!identifyColors.length}>Use palette in CREATE <span>↗</span></button>
          </div>
          <button className="text-action" onClick={()=>{URL.revokeObjectURL(identifyImage);setIdentifyImage('');setIdentifyColors([]);setIdentifyFileName('')}}>Remove photograph</button>
        </> : <div className="identify-empty"><div className="scan-frame"><span/><i/><b/><em/></div><p>Your image will become a color map.</p></div>}
      </section>}
      {active === 'apply' && <section className="apply-view">
        <div className="apply-intro"><p className="eyebrow">APPLY · COLOR IN REAL LIFE</p><h1>Color,<br/><i>lived in.</i></h1><p className="hero-copy">Take a palette beyond the screen. Dress, shape a room or create a visual direction.</p></div>
        <div className="apply-tabs">
          <button className={applyMode==='wardrobe'?'selected':''} onClick={()=>setApplyMode('wardrobe')}><span>01</span> WARDROBE</button>
          <button className={applyMode==='interiors'?'selected':''} onClick={()=>setApplyMode('interiors')}><span>02</span> INTERIORS</button>
          <button className={applyMode==='inspiration'?'selected':''} onClick={()=>setApplyMode('inspiration')}><span>03</span> INSPIRATION</button>
        </div>
        <div className="apply-workspace">
          {applyMode==='wardrobe' && <>
            <p className="eyebrow">WARDROBE · YOUR DIGITAL CLOSET</p><h2>Compose a look</h2>
            <div className="wardrobe-figure">
              <div className="wardrobe-top" style={{background:applyPalette[2]}}/>
              <div className="wardrobe-trousers" style={{background:applyPalette[1]}}/>
              <div className="wardrobe-shoes" style={{color:applyPalette[0]}} aria-label="Shoes">
                <svg viewBox="0 0 150 42" role="img" aria-hidden="true">
                  <path d="M8 24c8-1 16-6 22-15l8 2c5 8 12 12 22 14l10 2c5 1 8 4 8 8v2H8c-5 0-7-2-7-6 0-4 2-6 7-7Z" fill="currentColor"/>
                  <path d="M81 24c8-1 16-6 22-15l8 2c5 8 12 12 22 14l10 2c5 1 8 4 8 8v2H81c-5 0-7-2-7-6 0-4 2-6 7-7Z" fill="currentColor"/>
                  <path d="M27 21l8 2m-3-7 8 7m53-2 8 2m-3-7 8 7" fill="none" stroke="#F1EBDD" strokeWidth="1.8" strokeLinecap="round" opacity=".8"/>
                  <path d="M7 34h66m2 0h66" fill="none" stroke="#51483E" strokeWidth="1.2" opacity=".28"/>
                </svg>
              </div>
            </div>
            <p className="wardrobe-caption">A color study for an everyday outfit</p>
            <div className="apply-color-controls">{applyPalette.map((hex,i)=><label key={i}><span>{['SHOES','TROUSERS','TOP'][i]}</span><input type="color" value={hex} onChange={e=>setApplyPalette(c=>c.map((v,j)=>j===i?e.target.value.toUpperCase():v))}/><code>{hex}</code></label>)}</div>
            <label className="field-label">LOOK NAME</label><input className="name-input" value={garmentName} onChange={e=>setGarmentName(e.target.value)}/>
            <label className="field-label">TYPE</label><div className="choice-row">{['Outfit','Work','Weekend','Occasion'].map(v=><button className={garmentType===v?'active':''} onClick={()=>setGarmentType(v)} key={v}>{v}</button>)}</div>
            <button className="save-palette" onClick={saveWardrobe}>Save look to MY IRO <span>↗</span></button>
            <div className="saved-section"><div className="section-heading"><div><p className="eyebrow">YOUR WARDROBE</p><h2>Saved looks</h2></div><span className="result-count">{wardrobe.length} SAVED</span></div>
              {wardrobe.length===0?<p className="empty-note">Your saved looks will appear here.</p>:<div className="saved-list">{wardrobe.map(item=><article className="saved-card" key={item.id}><div className="saved-strip">{item.colors.map((c,i)=><span key={i} style={{background:c}}/>)}</div><div className="saved-info"><strong>{item.name}</strong><small>{item.type} · {item.colors.length} colors</small></div><button onClick={()=>deleteWardrobe(item.id)}>×</button></article>)}</div>}
            </div>
          </>}
          {applyMode==='interiors' && <>
            <p className="eyebrow">INTERIORS · SPACES IN COLOR</p><h2>Shape a room</h2>
            <div className="room-scene" style={{'--wall':applyPalette[0],'--sofa':applyPalette[1],'--accent':applyPalette[2]}}>
              <div className="room-wall"><div className="room-art"><span/></div><div className="room-window"/></div>
              <div className="room-floor"/><div className="room-sofa"><i/><b/></div><div className="room-plant"><i/><b/></div><div className="room-rug"/>
            </div>
            <p className="wardrobe-caption">A simple color composition for a room. Adjust each surface below.</p>
            <label className="field-label">PROJECT NAME</label><input className="name-input" value={interiorName} onChange={e=>setInteriorName(e.target.value)}/>
            <div className="apply-color-controls">{applyPalette.map((hex,i)=><label key={i}><span>{['WALL','SOFA / LARGE PIECE','ACCENTS'][i]}</span><input type="color" value={hex} onChange={e=>setApplyPalette(c=>c.map((v,j)=>j===i?e.target.value.toUpperCase():v))}/><code>{hex}</code></label>)}</div>
            <label className="field-label">ATMOSPHERE</label><div className="choice-row">{['Calm','Balanced','Expressive'].map(v=><button className={interiorStyle===v?'active':''} onClick={()=>setInteriorStyle(v)} key={v}>{v}</button>)}</div>
            <p className="helper-copy">Use the three colors as a starting point: dominant surface, main furniture and small accents.</p>
          </>}
          {applyMode==='inspiration' && <>
            <p className="eyebrow">INSPIRATION · VISUAL DIRECTION</p><h2>Frame an idea</h2>
            <label className="field-label">TITLE</label><input className="name-input" value={inspirationTitle} onChange={e=>setInspirationTitle(e.target.value)}/>
            <div className="inspiration-board">
              <div className="inspiration-header"><span>IRO / COLOR STUDY</span><span>VOL. 01</span></div>
              <h3>{inspirationTitle || 'A study in color'}</h3>
              <div className="inspiration-shapes"><div style={{background:applyPalette[0]}}/><div style={{background:applyPalette[1]}}/><div style={{background:applyPalette[2]}}/></div>
              <div className="inspiration-footer"><span>COLOR AS A LANGUAGE</span><span>{applyPalette.join(' · ')}</span></div>
            </div>
            <p className="wardrobe-caption">A simple art direction board for photography, graphic design or a personal project.</p>
            <div className="apply-color-controls">{applyPalette.map((hex,i)=><label key={i}><span>COLOR 0{i+1}</span><input type="color" value={hex} onChange={e=>setApplyPalette(c=>c.map((v,j)=>j===i?e.target.value.toUpperCase():v))}/><code>{hex}</code></label>)}</div>
          </>}
        </div>
      </section>}
      {active === 'create' && <section className="create-view">
        <div className="create-intro"><p className="eyebrow">CREATE · COLOR LABORATORY</p><h1>Make<br/><i>your color.</i></h1><p className="hero-copy">A space to compose, adjust and keep color relationships that feel like yours.</p></div>
        <div className="creator-panel">
          <div className="section-heading"><div><p className="eyebrow">YOUR CANVAS</p><h2>Build a palette</h2></div><span className="result-count">{draftColors.length} COLORS</span></div>
          <label className="field-label">PALETTE NAME</label>
          <input className="name-input" value={draftName} onChange={e=>setDraftName(e.target.value)} placeholder="Name your palette"/>
          <div className="create-preview">{draftColors.map((hex,i)=><div key={i} style={{background:/^#[0-9A-F]{6}$/i.test(hex)?hex:'#ddd'}}><span>{hex}</span></div>)}</div>
          <div className="editor-list">{draftColors.map((hex,i)=><div className="editor-color" key={i}>
            <span className="editor-index">0{i+1}</span>
            <input aria-label={`Color ${i+1}`} type="color" value={/^#[0-9A-F]{6}$/i.test(hex)?hex:'#A94F3C'} onChange={e=>updateDraftColor(i,e.target.value)}/>
            <input className="hex-input" aria-label={`HEX ${i+1}`} value={hex} maxLength={7} onChange={e=>updateDraftColor(i,e.target.value)} />
            <button className="remove-color" onClick={()=>setDraftColors(colors=>colors.length>2?colors.filter((_,j)=>j!==i):colors)} disabled={draftColors.length<=2} aria-label="Remove color">×</button>
          </div>)}</div>
          <button className="text-action" onClick={()=>setDraftColors(colors=>colors.length<5?[...colors,'#D9A441']:colors)} disabled={draftColors.length>=5}>+ Add a color <span>({draftColors.length}/5)</span></button>
          <div className="harmony-block"><p className="field-label">FIND A HARMONY</p><div className="harmony-actions">
            <button className={harmony==='analogous'?'active':''} onClick={()=>applyHarmony('analogous')}>Analogous</button>
            <button className={harmony==='complementary'?'active':''} onClick={()=>applyHarmony('complementary')}>Complementary</button>
            <button className={harmony==='triadic'?'active':''} onClick={()=>applyHarmony('triadic')}>Triadic</button>
          </div><p className="helper-copy">Harmonies are generated from your first color. You can edit every tone afterwards.</p></div>
          <button className="save-palette" onClick={saveCreation}>Save to MY IRO <span>↗</span></button>
        </div>
        <div className="saved-section"><div className="section-heading"><div><p className="eyebrow">YOUR COLLECTION</p><h2>Saved creations</h2></div><span className="result-count">{savedCreations.length} SAVED</span></div>
          {savedCreations.length===0 ? <p className="empty-note">Your color studies will appear here when you save them.</p> :
          <div className="saved-list">{savedCreations.map(item=><article className="saved-card" key={item.id}><div className="saved-strip">{item.colors.map((hex,i)=><span key={i} style={{background:hex}}/>)}</div><div className="saved-info"><strong>{item.name}</strong><small>{item.colors.length} colors · {new Date(item.createdAt).toLocaleDateString()}</small></div><button onClick={()=>deleteCreation(item.id)} aria-label="Delete saved palette">×</button></article>)}</div>}
        </div>
      </section>}
      {active === 'myiro' && <section className="myiro-view">
        <div className="myiro-intro"><p className="eyebrow">MY IRO · YOUR COLOR COLLECTION</p><h1>Your own<br/><i>color story.</i></h1><p className="hero-copy">A personal archive of palettes, ideas and combinations worth keeping.</p></div>
        <div className="myiro-summary">
          <div><strong>{favorites.length}</strong><span>FAVORITES</span></div>
          <div><strong>{savedCreations.length}</strong><span>CREATIONS</span></div>
          <div><strong>{wardrobe.length}</strong><span>LOOKS</span></div>
        </div>
        <div className="myiro-tabs">
          <button className={mySection==='favorites'?'selected':''} onClick={()=>setMySection('favorites')}>FAVORITES <span>{favorites.length}</span></button>
          <button className={mySection==='creations'?'selected':''} onClick={()=>setMySection('creations')}>MY PALETTES <span>{savedCreations.length}</span></button>
          <button className={mySection==='looks'?'selected':''} onClick={()=>setMySection('looks')}>WARDROBE <span>{wardrobe.length}</span></button>
        </div>
        {mySection==='favorites' && <div className="myiro-content">
          {favorites.length===0 ? <div className="myiro-empty"><p className="eyebrow">A PLACE TO KEEP WHAT YOU LOVE</p><h2>Start collecting.</h2><p>Open any combination in DISCOVER and save it here with the heart.</p><button className="save-palette" onClick={()=>setActive('discover')}>Explore the archive <span>↗</span></button></div> :
          <div className="myiro-palette-list">{favorites.map(p=><article className="myiro-palette" key={p.slug}>
            <button className="myiro-palette-open" onClick={()=>openPalette(p)}><div className="myiro-palette-strip">{swatches(p).map((hex,i)=><span key={i} style={{background:hex}}/>)}</div><div><strong>{p.title || p.slug}</strong><small>{p.color_count} colors · {(p.era||'IRO ARCHIVE').toUpperCase()}</small></div></button>
            <button className="myiro-remove" onClick={()=>toggleFavorite(p)} aria-label="Remove favorite">×</button>
          </article>)}</div>}
        </div>}
        {mySection==='creations' && <div className="myiro-content">
          {savedCreations.length===0 ? <div className="myiro-empty"><p className="eyebrow">YOUR PERSONAL COLOR LAB</p><h2>Nothing saved yet.</h2><p>Create a palette in CREATE and save it to build your collection.</p><button className="save-palette" onClick={()=>setActive('create')}>Open CREATE <span>↗</span></button></div> :
          <div className="myiro-palette-list">{savedCreations.map(item=><article className="myiro-palette" key={item.id}><div className="myiro-palette-strip">{item.colors.map((hex,i)=><span key={i} style={{background:hex}}/>)}</div><div className="myiro-palette-label"><strong>{item.name}</strong><small>{item.colors.length} colors · MY CREATION</small></div></article>)}</div>}
        </div>}
        {mySection==='looks' && <div className="myiro-content">
          {wardrobe.length===0 ? <div className="myiro-empty"><p className="eyebrow">YOUR DIGITAL CLOSET</p><h2>Your looks live here.</h2><p>Save an outfit in APPLY · WARDROBE to see it in this collection.</p><button className="save-palette" onClick={()=>{setActive('apply');setApplyMode('wardrobe')}}>Open WARDROBE <span>↗</span></button></div> :
          <div className="myiro-palette-list">{wardrobe.map(item=><article className="myiro-palette" key={item.id}><div className="myiro-palette-strip">{item.colors.map((hex,i)=><span key={i} style={{background:hex}}/>)}</div><div className="myiro-palette-label"><strong>{item.name}</strong><small>{item.type} · {item.colors.length} colors</small></div></article>)}</div>}
        </div>}
      </section>}
      {active !== 'discover' && active !== 'create' && active !== 'myiro' && <section className="coming-soon"><p className="eyebrow">{currentTab?.[1]}</p><Mark type={active}/><h1>{currentTab?.[2]}</h1><p>Esta sección formará parte de tu espacio de color. Estamos construyendo IRO paso a paso.</p><button onClick={()=>setActive('discover')}>Volver a Discover</button></section>}
    </main>

    <nav className="bottom-nav" aria-label="Navegación principal">
      {tabs.map(([id,label])=><button key={id} className={active===id?'selected':''} onClick={()=>{setActive(id);setSelected(null)}} aria-label={label}>
        <Mark type={id}/><span>{label}</span>
      </button>)}
    </nav>
  </div>;
}
createRoot(document.getElementById('root')).render(<App/>);
