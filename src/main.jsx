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
  if (type === 'closet') return <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M15 10h18l7 31H8Z" fill="#D8C6A7"/><path d="M18 10a6 6 0 0 1 12 0v5H18Z" fill="#A94F3C"/><path d="M24 15v23" stroke="#78805B" strokeWidth="3"/></svg>;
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

const tabs = [
  ['discover','DISCOVER','DISCOVER'],
  ['create','CREATE','CREATE'],
  ['apply','APPLY','APPLY'],
  ['closet','CLOSET','CLOSET'],
  ['identify','IDENTIFY','IDENTIFY'],
  ['myiro','MY IRO','MY IRO']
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
  const [active,setActive] = React.useState('home');
  const [toast,setToast] = React.useState('');
  const toastTimer = React.useRef(null);
  function showToast(message) {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2600);
  }
  React.useEffect(() => () => { if (toastTimer.current) clearTimeout(toastTimer.current); }, []);
  const [language,setLanguage] = React.useState(() => localStorage.getItem('iro-language') || 'es');
  const es = language === 'es';
  function setAppLanguage(value) { setLanguage(value); localStorage.setItem('iro-language',value); }
  const tr = (en,esText) => es ? esText : en;
  const [palettes,setPalettes] = React.useState([]);
  const [loading,setLoading] = React.useState(true);
  const [error,setError] = React.useState('');
  const [count,setCount] = React.useState('all');
  const [search,setSearch] = React.useState('');
  const [selected,setSelected] = React.useState(null);
  const [mySection,setMySection] = React.useState('favorites');
  const [favorites,setFavorites] = React.useState(() => { try { return JSON.parse(localStorage.getItem('iro-favorites') || '[]'); } catch { return []; } });
  const [total,setTotal] = React.useState(0);
  const [draftName,setDraftName] = React.useState('My color study');
  const [draftColors,setDraftColors] = React.useState(['#A94F3C','#D8C6A7','#78805B']);
  const [harmony,setHarmony] = React.useState('custom');
  const [applyMode,setApplyMode] = React.useState('interiors');
  const [applyPalette,setApplyPalette] = React.useState(['#A94F3C','#D8C6A7','#78805B']);
  const [wardrobe,setWardrobe] = React.useState(() => { try { return JSON.parse(localStorage.getItem('iro-wardrobe') || '[]'); } catch { return []; } });
  const [garmentName,setGarmentName] = React.useState('Everyday look');
  const [garmentType,setGarmentType] = React.useState('Outfit');
  const [closetView,setClosetView] = React.useState('mycloset');
  const [closetItems,setClosetItems] = React.useState(() => { try { return JSON.parse(localStorage.getItem('iro-closet-items') || '[]'); } catch { return []; } });
  const [newGarment,setNewGarment] = React.useState('');
  const [newCategory,setNewCategory] = React.useState('Top');
  const [newGarmentColor,setNewGarmentColor] = React.useState('#A94F3C');
  const [selectedGarments,setSelectedGarments] = React.useState([]);
  const [interiorName,setInteriorName] = React.useState('Living room study');
  const [interiorStyle,setInteriorStyle] = React.useState('Balanced');
  const [inspirationTitle,setInspirationTitle] = React.useState('A study in color');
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
    showToast(tr('Palette saved','Paleta guardada'));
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
    showToast(tr('Look saved','Conjunto guardado'));
  }
  function deleteWardrobe(id) {
    const next=wardrobe.filter(item=>item.id!==id); setWardrobe(next); localStorage.setItem('iro-wardrobe',JSON.stringify(next));
    showToast(tr('Look removed','Conjunto eliminado'));
  }
  function addClosetItem() {
    if (!newGarment.trim()) { showToast(tr('Add a garment name first','Escribe primero el nombre de la prenda')); return; }
    const item={id:Date.now(),name:newGarment.trim(),category:newCategory,color:newGarmentColor,createdAt:new Date().toISOString()};
    const next=[item,...closetItems]; setClosetItems(next); localStorage.setItem('iro-closet-items',JSON.stringify(next)); setNewGarment(''); showToast(tr('Garment added to your closet','Prenda añadida a tu armario'));
  }
  function removeClosetItem(id) { const next=closetItems.filter(item=>item.id!==id); setClosetItems(next); localStorage.setItem('iro-closet-items',JSON.stringify(next)); setSelectedGarments(v=>v.filter(x=>x!==id)); showToast(tr('Garment removed','Prenda eliminada')); }
  function generateClosetLook() {
    const chosen=closetItems.filter(item=>selectedGarments.includes(item.id));
    if (!chosen.length) { showToast(tr('Select garments from your closet','Selecciona prendas de tu armario')); return; }
    const colors=chosen.slice(0,3).map(item=>item.color); setApplyPalette(colors.length>=3?colors:[...colors,...applyPalette].slice(0,3));
    setGarmentName(tr('My closet combination','Mi combinación del armario')); setGarmentType('Outfit'); setClosetView('generator'); showToast(tr('Colors applied to your outfit','Colores aplicados al conjunto'));
  }
  function deleteCreation(id) {
    const next=savedCreations.filter(item=>item.id!==id);
    setSavedCreations(next);
    localStorage.setItem('iro-creations',JSON.stringify(next));
    showToast(tr('Palette removed','Paleta eliminada'));
  }

  function toggleFavorite(palette) {
    const exists=favorites.some(item=>item.slug===palette.slug);
    const next=exists?favorites.filter(item=>item.slug!==palette.slug):[palette,...favorites];
    setFavorites(next);
    localStorage.setItem('iro-favorites',JSON.stringify(next));
    showToast(exists ? tr('Removed from favorites','Eliminado de favoritos') : tr('Added to favorites','Añadido a favoritos'));
  }
  function openPalette(palette) {
    setSelected(palette);
    setActive('discover');
  }

  return <div className="app-shell">
    {toast && <div role="status" aria-live="polite" style={{position:'fixed',left:'50%',bottom:'calc(86px + env(safe-area-inset-bottom, 0px))',transform:'translateX(-50%)',zIndex:1000,background:'#51483E',color:'#F1EBDD',padding:'13px 22px',borderRadius:'3px',fontSize:'13px',letterSpacing:'.04em',boxShadow:'0 8px 28px rgba(0,0,0,.18)',maxWidth:'calc(100vw - 32px)',textAlign:'center',whiteSpace:'nowrap'}}>{toast}</div>}
    <header className="topbar">
      <button className="brand-lockup" onClick={()=>{setActive('home');setSelected(null)}} aria-label="IRO — The Art of Color, home">
        <span className="brand-type">IRO<span className="brand-kanji">色</span></span>
        <svg className="brand-symbol" viewBox="0 0 64 30" aria-hidden="true">
          <circle cx="25" cy="15" r="13" fill="#D8C6A7"/>
          <circle cx="39" cy="15" r="13" fill="#A94F3C"/>
        </svg>
        <span className="brand-descriptor">THE ART OF COLOR</span>
      </button>
      <div className="header-actions">
        <div className="language-switch" role="group" aria-label={tr('Choose language','Elegir idioma')}>
          <button className={language==='es'?'chosen':''} onClick={()=>setAppLanguage('es')} aria-pressed={language==='es'}>ES</button>
          <span>/</span>
          <button className={language==='en'?'chosen':''} onClick={()=>setAppLanguage('en')} aria-pressed={language==='en'}>EN</button>
        </div>
        <button className="top-action" aria-label={tr('Back to archive','Volver al archivo')} onClick={()=>{setActive('home');setSelected(null)}}>{tr('Home','Inicio')}</button>
      </div>
    </header>

    <main className="main-content">
      {active === 'home' && <section className="home-cover">
        <div className="home-emblem"><span>IRO</span><i>色</i><b aria-hidden="true"></b></div>
        <p className="home-kicker">THE ART OF COLOR</p>
        <h1>{tr('A quieter way','Otra forma de')}<br/><i>{tr('seeing color.','mirar el color.')}</i></h1>
        <p className="home-copy">{tr('Discover, create and bring color into everyday life.','Descubre, crea y lleva el color a tu vida cotidiana.')}</p>
        <div className="home-section-label">{tr('EXPLORE IRO','EXPLORA IRO')}</div>
        <div className="home-links">{tabs.map(([id,label])=><button key={id} onClick={()=>{setActive(id);setSelected(null);if(id==='closet')setApplyMode('wardrobe');if(id==='apply')setApplyMode('interiors')}}><Mark type={id}/><span><strong>{id==='closet'?tr('CLOSET','ARMARIO'):label}</strong><small>{id==='discover'?tr('Explore color palettes','Explora paletas de color'):id==='create'?tr('Build your own palettes','Crea tus propias paletas'):id==='apply'?tr('Bring color into spaces','Aplica el color a tus espacios'):id==='closet'?tr('Organize garments and create outfits','Organiza prendas y crea conjuntos'):id==='identify'?tr('Find colors in a photo','Identifica colores en fotos'):tr('Keep your collection','Tu colección personal')}</small></span><b>↗</b></button>)}</div>
      </section>}
      {active === 'discover' && <>
        {selected ? <section className="detail-view">
          <button className="back-link" onClick={()=>setSelected(null)}>{tr('← Back to Discover','← Volver a Discover')}</button>
          <p className="eyebrow">THE COLOR ARCHIVE · {selected.color_count} {tr('COLORS','COLORES')}</p>
          <h1 className="detail-title">{selected.title}</h1>
          {selected.title_ja && <p className="japanese">{selected.title_ja}</p>}
          <button className={`favorite-toggle ${favorites.some(item=>item.slug===selected.slug)?'is-saved':''}`} onClick={()=>toggleFavorite(selected)}>
            <span>{favorites.some(item=>item.slug===selected.slug)?'♥':'♡'}</span>
            {favorites.some(item=>item.slug===selected.slug)?tr('Saved to MY IRO','Guardado en MY IRO'):tr('Save to MY IRO','Guardar en MY IRO')}
          </button>
          <div className="detail-swatches">{swatches(selected).map((hex,i)=><div key={i} style={{background:hex}}><span>{hex}</span></div>)}</div>
          <p className="detail-summary">{selected.summary}</p>
          <div className="detail-meta"><span>ERA</span><strong>{selected.era || '—'}</strong><span>MOOD</span><strong>{(selected.moods || '—').replaceAll('|',' · ')}</strong><span>HUE</span><strong>{selected.dominant_hue || '—'}</strong></div>
          <div className="color-list">{swatches(selected).map((hex,i)=><div className="color-row" key={i}><span className="color-dot" style={{background:hex}}/><div><strong>{selected[`color_${i+1}`] || 'Color'}</strong><small>{selected[`color_${i+1}_ja`] || ''}</small></div><code>{hex}</code></div>)}</div>
          {selected.canonical_url && <a className="source-link" href={selected.canonical_url} target="_blank" rel="noreferrer">View source ↗</a>}
        </section> : <>
          <section className="discover-hero discover-heading">
            <p className="eyebrow">IRO · {tr('THE COLOR ARCHIVE','EL ARCHIVO DE COLOR')}</p>
            <h1>{tr('Discover','Descubre')}<i>.</i></h1>
            <p className="hero-copy">{tr('Explore palettes, tones and color relationships.','Explora paletas, tonos y relaciones cromáticas.')}</p>
          </section>
          <section className="archive">
            <div className="section-heading"><div><p className="eyebrow">{tr('THE ARCHIVE','EL ARCHIVO')}</p><h2>{tr('Color combinations','Combinaciones de color')}</h2></div><span className="result-count">{loading ? '…' : `${total} ${tr('palettes','paletas')}`}</span></div>
            <label className="searchbox"><span>⌕</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder={tr('Search colors, names or moods…','Buscar colores, nombres o matices…')}/>{search && <button onClick={()=>setSearch('')} aria-label={tr("Clear search","Borrar búsqueda")}>×</button>}</label>
            <div className="filter-row">{[['all',tr('All','Todos')],['2',tr('Two colors','Dos colores')],['3',tr('Three colors','Tres colores')],['4',tr('Four colors','Cuatro colores')]].map(([v,l])=><button key={v} onClick={()=>setCount(v)} className={count===v?'active':''}>{l}</button>)}</div>
            {loading ? <p className="status">{tr('Loading the color archive…','Cargando el archivo cromático…')}</p> : error ? <p className="status error"> {tr('Connection:','Conexión:')} {error}</p> : filtered.length===0 ? <p className="status">{tr('No combinations found. Try another search.','No se han encontrado combinaciones. Prueba otra búsqueda.')}</p> :
              <div className="palette-list">{filtered.map(p=><button className="palette-card" key={p.slug} onClick={()=>setSelected(p)}>
                <div className="palette-card-top"><span className="palette-mark"><Mark type="discover"/></span><span className="card-arrow">↗</span></div>
                <div className="palette-card-info"><div className="palette-title-line"><h3>{p.title || p.slug}</h3><span>{p.color_count} {tr('COLORS','COLORES')}</span></div><p>{p.title_ja || ''}</p><small>{(p.dominant_hue || 'COLOR').toUpperCase()} · {(p.era || 'IRO ARCHIVE').toUpperCase()}</small></div>
                <div className="palette-strip">{swatches(p).map((hex,i)=><span key={i} style={{background:hex}} title={hex}/>)}</div>
              </button>)}</div>
            }
          </section>
        </>}
      </>}
      {active === 'identify' && <section className="identify-view">
        <div className="identify-intro"><p className="eyebrow">IDENTIFY · {tr('COLOR SCANNER','ESCÁNER DE COLOR')}</p><h1>{tr('Find the','Encuentra el')}<br/><i>{tr('exact color.','color exacto.')}</i></h1><p className="hero-copy">{tr('Bring a photograph into IRO. Discover its palette and inspect any point in the image.','Añade una fotografía a IRO. Descubre su paleta e identifica cualquier punto de la imagen.')}</p></div>
        <div className="identify-upload">
          <label className="upload-button"><span>＋</span> {tr('Choose a photograph','Elegir una fotografía')}<input type="file" accept="image/*" onChange={handleIdentifyFile}/></label>
          <p className="helper-copy">{tr('Use a JPG, PNG or photograph from your device. Your image is processed in this browser.','Utiliza una imagen JPG, PNG o una fotografía de tu dispositivo. La imagen se procesa en este navegador.')}</p>
        </div>
        {identifyImage ? <>
          <div className="identify-photo-wrap">
            <img className="identify-photo" src={identifyImage} alt={tr('Uploaded photograph for color identification','Fotografía cargada para identificar colores')} onLoad={analyzeImage} onClick={pickImageColor}/>
            <p className="photo-hint">{tr('Tap or click anywhere on the photograph to identify that color.','Toca o haz clic en cualquier punto de la fotografía para identificar ese color.')}</p>
          </div>
          <div className="picked-color-panel"><div className="picked-preview" style={{background:pickedColor}}/><div className="picked-meta"><span className="eyebrow">{tr('SELECTED COLOR','COLOR SELECCIONADO')}</span><strong>{pickedColor}</strong><small>HEX · RGB {pickedColor.match(/[A-Fa-f0-9]{2}/g)?.map(v=>parseInt(v,16)).join(', ')}</small></div><button onClick={()=>{navigator.clipboard?.writeText(pickedColor)}}>{tr('Copy HEX','Copiar HEX')}</button></div>
          <div className="identified-palette"><div className="section-heading"><div><p className="eyebrow">{tr('IMAGE ANALYSIS','ANÁLISIS DE IMAGEN')}</p><h2>{tr('Dominant colors','Colores dominantes')}</h2></div><span className="result-count">{identifyColors.length} {tr('COLORS','COLORES')}</span></div>
            <div className="identified-swatches">{identifyColors.map((hex,i)=><button key={hex} onClick={()=>setPickedColor(hex)} title={`${tr("Select","Seleccionar")} ${hex}`} style={{background:hex}}><span>{hex}</span></button>)}</div>
            <button className="save-palette" onClick={useIdentifiedPalette} disabled={!identifyColors.length}>{tr('Use palette in CREATE','Usar paleta en CREATE')} <span>↗</span></button>
          </div>
          <button className="text-action" onClick={()=>{URL.revokeObjectURL(identifyImage);setIdentifyImage('');setIdentifyColors([]);setIdentifyFileName('')}}>{tr('Remove photograph','Eliminar fotografía')}</button>
        </> : <div className="identify-empty"><div className="scan-frame"><span/><i/><b/><em/></div><p>{tr('Your image will become a color map.','Tu imagen se convertirá en un mapa de color.')}</p></div>}
      </section>}
      {(active === 'apply' || active === 'closet') && <section className="apply-view">
        {active === 'apply' && <>
        <div className="apply-intro"><p className="eyebrow">APPLY · {tr('COLOR IN REAL LIFE','EL COLOR EN LA VIDA REAL')}</p><h1>{tr('Color,','El color,')}<br/><i>{tr('lived in.','hecho vida.')}</i></h1><p className="hero-copy">{tr('Take a palette beyond the screen. Dress, shape a room or create a visual direction.','Lleva una paleta más allá de la pantalla. Viste, transforma un espacio o crea una dirección visual.')}</p></div>
        <div className="apply-tabs">
          <button className={applyMode==='interiors'?'selected':''} onClick={()=>setApplyMode('interiors')}><span>01</span> {tr('INTERIORS','INTERIORES')}</button>
          <button className={applyMode==='inspiration'?'selected':''} onClick={()=>setApplyMode('inspiration')}><span>02</span> {tr('INSPIRATION','INSPIRACIÓN')}</button>
        </div>
        </>}
        <div className="apply-workspace">
          {active === 'closet' && <>
            <p className="eyebrow">CLOSET · {tr('YOUR PERSONAL WARDROBE','TU ARMARIO PERSONAL')}</p>
            <h2>{tr('A wardrobe in color','Un armario en color')}</h2>
            <div className="closet-tabs">
              {[['mycloset',tr('MY CLOSET','MI ARMARIO')],['styles',tr('STYLE PRESETS','ESTILOS')],['generator',tr('OUTFIT GENERATOR','CREAR CONJUNTO')],['guide',tr('COLOR GUIDE','GUÍA DE COLOR')]].map(([id,label])=><button key={id} className={closetView===id?'active':''} onClick={()=>setClosetView(id)}>{label}</button>)}
            </div>
            {closetView==='mycloset' && <>
              <div className="closet-add-panel"><p className="eyebrow">{tr('BUILD YOUR WARDROBE','CONSTRUYE TU ARMARIO')}</p><h3>{tr('Add a garment','Añadir una prenda')}</h3>
                <input className="name-input" placeholder={tr('Garment name','Nombre de la prenda')} value={newGarment} onChange={e=>setNewGarment(e.target.value)}/>
                <div className="closet-add-row"><select value={newCategory} onChange={e=>setNewCategory(e.target.value)}>{['Top','Trousers','Outerwear','Shoes','Accessories','Dress','Skirt'].map(v=><option key={v} value={v}>{({Top:tr('Top','Parte superior'),Trousers:tr('Trousers','Pantalones'),Outerwear:tr('Outerwear','Abrigos'),Shoes:tr('Shoes','Zapatos'),Accessories:tr('Accessories','Accesorios'),Dress:tr('Dress','Vestido'),Skirt:tr('Skirt','Falda')})[v]}</option>)}</select><label className="closet-color-picker"><input type="color" value={newGarmentColor} onChange={e=>setNewGarmentColor(e.target.value.toUpperCase())}/><code>{newGarmentColor}</code></label></div>
                <button className="save-palette" onClick={addClosetItem}>{tr('Add to MY CLOSET','Añadir a MI ARMARIO')} <span>＋</span></button>
              </div>
              <div className="closet-list-heading"><div><p className="eyebrow">{tr('YOUR COLLECTION','TU COLECCIÓN')}</p><h3>{tr('My garments','Mis prendas')}</h3></div><span className="result-count">{closetItems.length} {tr('ITEMS','PRENDAS')}</span></div>
              {closetItems.length===0?<p className="empty-note">{tr('Your garments will appear here. Add a few pieces to start creating outfits.','Tus prendas aparecerán aquí. Añade algunas para empezar a crear conjuntos.')}</p>:<div className="closet-garment-grid">{closetItems.map(item=><article className="closet-garment" key={item.id}><div className="closet-garment-color" style={{background:item.color}}/><div className="closet-garment-info"><strong>{item.name}</strong><small>{tr(({Top:'Top',Trousers:'Trousers',Outerwear:'Outerwear',Shoes:'Shoes',Accessories:'Accessories',Dress:'Dress',Skirt:'Skirt'})[item.category]||item.category,({Top:'Parte superior',Trousers:'Pantalones',Outerwear:'Abrigos',Shoes:'Zapatos',Accessories:'Accesorios',Dress:'Vestido',Skirt:'Falda'})[item.category]||item.category)} · {item.color}</small></div><button onClick={()=>removeClosetItem(item.id)} aria-label={tr('Remove garment','Eliminar prenda')}>×</button></article>)}</div>}
            </>}
            {closetView==='styles' && <div className="closet-style-grid">{[{name:'Smart Casual',colors:['#263B4A','#D8C6A7','#F1EBDD','#8A6B50'],desc:tr('Relaxed, polished and versatile','Relajado, elegante y versátil')},{name:'Old Money',colors:['#263B32','#E8DDC7','#9B8061','#293B50'],desc:tr('Timeless and understated','Clásico y discreto')},{name:'Minimal',colors:['#242321','#B8B4AA','#F2EFE8','#77766F'],desc:tr('Clean lines and quiet tones','Líneas limpias y tonos sobrios')},{name:'Mediterranean',colors:['#31566A','#E9D8B9','#B65C43','#F4EBDD'],desc:tr('Sun-washed and natural','Luminoso y natural')}].map(style=><button className="closet-style-card" key={style.name} onClick={()=>{setApplyPalette(style.colors.slice(0,3));setClosetView('generator');showToast(tr('Style palette selected','Paleta de estilo seleccionada'))}}><div className="closet-style-swatches">{style.colors.map((c,i)=><span key={i} style={{background:c}}/>)}</div><strong>{style.name}</strong><small>{style.desc}</small><em>{tr('Use this palette','Usar esta paleta')} ↗</em></button>)}</div>}
            {closetView==='generator' && <>
              <p className="closet-helper">{tr('Select the garments you want to combine. Their colors will become the basis of your outfit.','Selecciona las prendas que quieres combinar. Sus colores serán la base de tu conjunto.')}</p>
              {closetItems.length===0?<p className="empty-note">{tr('Add garments in MY CLOSET first.','Primero añade prendas en MI ARMARIO.')}</p>:<div className="closet-select-list">{closetItems.map(item=><label key={item.id} className="closet-select-item"><input type="checkbox" checked={selectedGarments.includes(item.id)} onChange={e=>setSelectedGarments(v=>e.target.checked?[...v,item.id]:v.filter(x=>x!==item.id))}/><span className="closet-dot" style={{background:item.color}}/><span><strong>{item.name}</strong><small>{item.category}</small></span></label>)}</div>}
              <button className="save-palette" onClick={generateClosetLook}>{tr('Build outfit color study','Crear combinación de colores')} <span>↗</span></button>
              <h3 className="closet-subtitle">{tr('Outfit color composition','Composición cromática')}</h3><div className="closet-outfit-swatches">{applyPalette.map((c,i)=><label key={i}><input type="color" value={c} onChange={e=>setApplyPalette(v=>v.map((x,j)=>j===i?e.target.value.toUpperCase():x))}/><code>{c}</code></label>)}</div>
              <label className="field-label">{tr('OUTFIT NAME','NOMBRE DEL CONJUNTO')}</label><input className="name-input" value={garmentName} onChange={e=>setGarmentName(e.target.value)}/><label className="field-label">{tr('OCCASION','OCASIÓN')}</label><div className="choice-row">{['Outfit','Work','Weekend','Occasion'].map(v=><button className={garmentType===v?'active':''} onClick={()=>setGarmentType(v)} key={v}>{({Outfit:tr('Everyday','Diario'),Work:tr('Work','Trabajo'),Weekend:tr('Weekend','Fin de semana'),Occasion:tr('Occasion','Ocasión')})[v]}</button>)}</div>
              <button className="save-palette" onClick={saveWardrobe}>{tr('Save outfit to MY IRO','Guardar conjunto en MY IRO')} <span>↗</span></button>
              {wardrobe.length>0&&<div className="saved-list">{wardrobe.map(item=><article className="saved-card" key={item.id}><div className="saved-strip">{item.colors.map((c,i)=><span key={i} style={{background:c}}/>)}</div><div className="saved-info"><strong>{item.name}</strong><small>{item.type} · {item.colors.length} colors</small></div><button onClick={()=>deleteWardrobe(item.id)}>×</button></article>)}</div>}
            </>}
            {closetView==='guide' && <div className="closet-guide"><p className="closet-helper">{tr('A simple guide to building balanced color combinations.','Una guía sencilla para crear combinaciones cromáticas equilibradas.')}</p>{[{name:tr('Analogous','Análoga'),desc:tr('Neighboring hues create a calm, cohesive look.','Los tonos vecinos crean un conjunto tranquilo y coherente.'),colors:['#78805B','#A4A36B','#D8C6A7']},{name:tr('Complementary','Complementaria'),desc:tr('Opposite hues add contrast and energy.','Los tonos opuestos aportan contraste y energía.'),colors:['#A94F3C','#5A8790','#D8C6A7']},{name:tr('Neutral base','Base neutra'),desc:tr('Build around neutrals and add one accent.','Construye sobre neutros y añade un solo acento.'),colors:['#F1EBDD','#B9AA91','#A94F3C']}].map(rule=><article className="closet-guide-row" key={rule.name}><div className="closet-guide-swatches">{rule.colors.map((c,i)=><span key={i} style={{background:c}}/>)}</div><div><strong>{rule.name}</strong><p>{rule.desc}</p></div></article>)}</div>}
          </>}
          {applyMode==='interiors' && <>
            <p className="eyebrow">{tr('INTERIORS','INTERIORES')} · SPACES IN COLOR</p><h2>{tr('Shape a room','Diseñar un espacio')}</h2>
            <div className="room-scene" style={{'--wall':applyPalette[0],'--sofa':applyPalette[1],'--accent':applyPalette[2]}}>
              <div className="room-wall"><div className="room-art"><span/></div><div className="room-window"/></div>
              <div className="room-floor"/><div className="room-sofa"><i/><b/></div><div className="room-plant"><i/><b/></div><div className="room-rug"/>
            </div>
            <p className="wardrobe-caption">A simple color composition for a room. Adjust each surface below.</p>
            <label className="field-label">{tr('PROJECT NAME','NOMBRE DEL PROYECTO')}</label><input className="name-input" value={interiorName} onChange={e=>setInteriorName(e.target.value)}/>
            <div className="apply-color-controls">{applyPalette.map((hex,i)=><label key={i}><span>{[tr('WALL','PARED'),tr('SOFA / LARGE PIECE','SOFÁ / MUEBLE PRINCIPAL'),tr('ACCENTS','ACENTOS')][i]}</span><input type="color" value={hex} onChange={e=>setApplyPalette(c=>c.map((v,j)=>j===i?e.target.value.toUpperCase():v))}/><code>{hex}</code></label>)}</div>
            <label className="field-label">{tr('ATMOSPHERE','ATMÓSFERA')}</label><div className="choice-row">{['Calm','Balanced','Expressive'].map(v=><button className={interiorStyle===v?'active':''} onClick={()=>setInteriorStyle(v)} key={v}>{v}</button>)}</div>
            <p className="helper-copy">{tr('Use the three colors as a starting point: dominant surface, main furniture and small accents.','Utiliza los tres colores como punto de partida: superficie principal, mueble protagonista y pequeños acentos.')}</p>
          </>}
          {applyMode==='inspiration' && <>
            <p className="eyebrow">{tr('INSPIRATION','INSPIRACIÓN')} · VISUAL DIRECTION</p><h2>{tr('Frame an idea','Enmarcar una idea')}</h2>
            <label className="field-label">{tr('TITLE','TÍTULO')}</label><input className="name-input" value={inspirationTitle} onChange={e=>setInspirationTitle(e.target.value)}/>
            <div className="inspiration-board">
              <div className="inspiration-header"><span>IRO / {tr('COLOR STUDY','ESTUDIO CROMÁTICO')}</span><span>VOL. 01</span></div>
              <h3>{inspirationTitle || 'A study in color'}</h3>
              <div className="inspiration-shapes"><div style={{background:applyPalette[0]}}/><div style={{background:applyPalette[1]}}/><div style={{background:applyPalette[2]}}/></div>
              <div className="inspiration-footer"><span>{tr('COLOR AS A LANGUAGE','EL COLOR COMO LENGUAJE')}</span><span>{applyPalette.join(' · ')}</span></div>
            </div>
            <p className="wardrobe-caption">{tr('A simple art direction board for photography, graphic design or a personal project.','Un tablero de dirección visual para fotografía, diseño gráfico o proyectos personales.')}</p>
            <div className="apply-color-controls">{applyPalette.map((hex,i)=><label key={i}><span>COLOR 0{i+1}</span><input type="color" value={hex} onChange={e=>setApplyPalette(c=>c.map((v,j)=>j===i?e.target.value.toUpperCase():v))}/><code>{hex}</code></label>)}</div>
          </>}
        </div>
      </section>}
      {active === 'create' && <section className="create-view">
        <div className="create-intro"><p className="eyebrow">CREATE · {tr('COLOR LABORATORY','LABORATORIO DE COLOR')}</p><h1>{tr('Make','Crea')}<br/><i>{tr('your color.','tu color.')}</i></h1><p className="hero-copy">{tr('A space to compose, adjust and keep color relationships that feel like yours.','Un espacio para componer, ajustar y guardar relaciones cromáticas propias.')}</p></div>
        <div className="creator-panel">
          <div className="section-heading"><div><p className="eyebrow">{tr('YOUR CANVAS','TU LIENZO')}</p><h2>{tr('Build a palette','Crear una paleta')}</h2></div><span className="result-count">{draftColors.length} {tr('COLORS','COLORES')}</span></div>
          <label className="field-label">{tr('PALETTE NAME','NOMBRE DE LA PALETA')}</label>
          <input className="name-input" value={draftName} onChange={e=>setDraftName(e.target.value)} placeholder={tr('Name your palette','Pon nombre a tu paleta')}/>
          <div className="create-preview">{draftColors.map((hex,i)=><div key={i} style={{background:/^#[0-9A-F]{6}$/i.test(hex)?hex:'#ddd'}}><span>{hex}</span></div>)}</div>
          <div className="editor-list">{draftColors.map((hex,i)=><div className="editor-color" key={i}>
            <span className="editor-index">0{i+1}</span>
            <input aria-label={`Color ${i+1}`} type="color" value={/^#[0-9A-F]{6}$/i.test(hex)?hex:'#A94F3C'} onChange={e=>updateDraftColor(i,e.target.value)}/>
            <input className="hex-input" aria-label={`HEX ${i+1}`} value={hex} maxLength={7} onChange={e=>updateDraftColor(i,e.target.value)} />
            <button className="remove-color" onClick={()=>setDraftColors(colors=>colors.length>2?colors.filter((_,j)=>j!==i):colors)} disabled={draftColors.length<=2} aria-label="Remove color">×</button>
          </div>)}</div>
          <button className="text-action" onClick={()=>setDraftColors(colors=>colors.length<5?[...colors,'#D9A441']:colors)} disabled={draftColors.length>=5}>+ {tr('Add a color','Añadir un color')} <span>({draftColors.length}/5)</span></button>
          <div className="harmony-block"><p className="field-label">{tr('FIND A HARMONY','ENCONTRAR UNA ARMONÍA')}</p><div className="harmony-actions">
            <button className={harmony==='analogous'?'active':''} onClick={()=>applyHarmony('analogous')}>{tr('Analogous','Análoga')}</button>
            <button className={harmony==='complementary'?'active':''} onClick={()=>applyHarmony('complementary')}>{tr('Complementary','Complementaria')}</button>
            <button className={harmony==='triadic'?'active':''} onClick={()=>applyHarmony('triadic')}>{tr('Triadic','Triádica')}</button>
          </div><p className="helper-copy">{tr('Harmonies are generated from your first color. You can edit every tone afterwards.','Las armonías se generan a partir del primer color. Después puedes editar cada tono.')}</p></div>
          <button className="save-palette" onClick={saveCreation}>{tr('Save to MY IRO','Guardar en MY IRO')} <span>↗</span></button>
        </div>
        <div className="saved-section"><div className="section-heading"><div><p className="eyebrow">YOUR COLLECTION</p><h2>{tr('Saved creations','Creaciones guardadas')}</h2></div><span className="result-count">{savedCreations.length} {tr('SAVED','GUARDADAS')}</span></div>
          {savedCreations.length===0 ? <p className="empty-note">{tr('Your color studies will appear here when you save them.','Tus estudios de color aparecerán aquí cuando los guardes.')}</p> :
          <div className="saved-list">{savedCreations.map(item=><article className="saved-card" key={item.id}><div className="saved-strip">{item.colors.map((hex,i)=><span key={i} style={{background:hex}}/>)}</div><div className="saved-info"><strong>{item.name}</strong><small>{item.colors.length} colors · {new Date(item.createdAt).toLocaleDateString()}</small></div><button onClick={()=>deleteCreation(item.id)} aria-label={tr("Delete saved palette","Eliminar paleta guardada")}>×</button></article>)}</div>}
        </div>
      </section>}
      {active === 'myiro' && <section className="myiro-view">
        <div className="myiro-intro"><p className="eyebrow">MY IRO · {tr('YOUR COLOR COLLECTION','TU COLECCIÓN DE COLOR')}</p><h1>{tr('Your own','Tu propia')}<br/><i>{tr('color story.','historia de color.')}</i></h1><p className="hero-copy">{tr('A personal archive of palettes, ideas and combinations worth keeping.','Un archivo personal de paletas, ideas y combinaciones que merece la pena conservar.')}</p></div>
        <div className="myiro-summary">
          <div><strong>{favorites.length}</strong><span>{tr('FAVORITES','FAVORITOS')}</span></div>
          <div><strong>{savedCreations.length}</strong><span>{tr('CREATIONS','CREACIONES')}</span></div>
          <div><strong>{wardrobe.length}</strong><span>{tr('LOOKS','CONJUNTOS')}</span></div>
        </div>
        <div className="myiro-tabs">
          <button className={mySection==='favorites'?'selected':''} onClick={()=>setMySection('favorites')}>{tr('FAVORITES','FAVORITOS')} <span>{favorites.length}</span></button>
          <button className={mySection==='creations'?'selected':''} onClick={()=>setMySection('creations')}>{tr('MY PALETTES','MIS PALETAS')} <span>{savedCreations.length}</span></button>
          <button className={mySection==='looks'?'selected':''} onClick={()=>setMySection('looks')}>{tr('WARDROBE','ARMARIO')} <span>{wardrobe.length}</span></button>
        </div>
        {mySection==='favorites' && <div className="myiro-content">
          {favorites.length===0 ? <div className="myiro-empty"><p className="eyebrow">A PLACE TO KEEP WHAT YOU LOVE</p><h2>{tr('Start collecting.','Empieza a coleccionar.')}</h2><p>{tr('Open any combination in DISCOVER and save it here with the heart.','Abre cualquier combinación en DISCOVER y guárdala aquí con el corazón.')}</p><button className="save-palette" onClick={()=>setActive('discover')}>{tr('Explore the archive','Explorar el archivo')} <span>↗</span></button></div> :
          <div className="myiro-palette-list">{favorites.map(p=><article className="myiro-palette" key={p.slug}>
            <button className="myiro-palette-open" onClick={()=>openPalette(p)}><div className="myiro-palette-strip">{swatches(p).map((hex,i)=><span key={i} style={{background:hex}}/>)}</div><div><strong>{p.title || p.slug}</strong><small>{p.color_count} colors · {(p.era||'IRO ARCHIVE').toUpperCase()}</small></div></button>
            <button className="myiro-remove" onClick={()=>toggleFavorite(p)} aria-label={tr("Remove favorite","Quitar de favoritos")}>×</button>
          </article>)}</div>}
        </div>}
        {mySection==='creations' && <div className="myiro-content">
          {savedCreations.length===0 ? <div className="myiro-empty"><p className="eyebrow">YOUR PERSONAL COLOR LAB</p><h2>{tr('Nothing saved yet.','Todavía no hay nada guardado.')}</h2><p>{tr('Create a palette in CREATE and save it to build your collection.','Crea una paleta en CREATE y guárdala para construir tu colección.')}</p><button className="save-palette" onClick={()=>setActive('create')}>{tr('Open CREATE','Abrir CREATE')} <span>↗</span></button></div> :
          <div className="myiro-palette-list">{savedCreations.map(item=><article className="myiro-palette" key={item.id}><div className="myiro-palette-strip">{item.colors.map((hex,i)=><span key={i} style={{background:hex}}/>)}</div><div className="myiro-palette-label"><strong>{item.name}</strong><small>{item.colors.length} colors · MY CREATION</small></div></article>)}</div>}
        </div>}
        {mySection==='looks' && <div className="myiro-content">
          {wardrobe.length===0 ? <div className="myiro-empty"><p className="eyebrow">YOUR DIGITAL CLOSET</p><h2>{tr('Your looks live here.','Tus conjuntos estarán aquí.')}</h2><p>Save an outfit in APPLY · {tr('WARDROBE','ARMARIO')} to see it in this collection.</p><button className="save-palette" onClick={()=>{setActive('closet');setApplyMode('wardrobe')}}>Open {tr('WARDROBE','ARMARIO')} <span>↗</span></button></div> :
          <div className="myiro-palette-list">{wardrobe.map(item=><article className="myiro-palette" key={item.id}><div className="myiro-palette-strip">{item.colors.map((hex,i)=><span key={i} style={{background:hex}}/>)}</div><div className="myiro-palette-label"><strong>{item.name}</strong><small>{item.type} · {item.colors.length} colors</small></div></article>)}</div>}
        </div>}
      </section>}
      {active !== 'home' && active !== 'discover' && active !== 'create' && active !== 'myiro' && active !== 'apply' && active !== 'closet' && active !== 'identify' && <section className="coming-soon"><p className="eyebrow">{currentTab?.[1]}</p><Mark type={active}/><h1>{currentTab?.[2]}</h1><p>Esta sección formará parte de tu espacio de color. Estamos construyendo IRO paso a paso.</p><button onClick={()=>setActive('discover')}>{tr('Back to Discover','Volver a Discover')}</button></section>}
    </main>

    <nav className={`bottom-nav ${active==='home'?'nav-hidden':''}`} aria-label={tr("Main navigation","Navegación principal")}>
      {tabs.map(([id,label])=><button key={id} className={active===id?'selected':''} onClick={()=>{setActive(id);setSelected(null);if(id==='closet')setApplyMode('wardrobe');if(id==='apply')setApplyMode('interiors')}} aria-label={label}>
        <Mark type={id}/><span>{id==='myiro'?'MY IRO':id==='closet'?tr('CLOSET','ARMARIO'):label}</span>
      </button>)}
    </nav>
  </div>;
}
createRoot(document.getElementById('root')).render(<App/>);