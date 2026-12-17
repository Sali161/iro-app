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

const tabs = [
  ['discover','DISCOVER','DISCOVER'],
  ['create','CREATE','CREATE'],
  ['apply','APPLY','APPLY'],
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
  const [applyMode,setApplyMode] = React.useState('wardrobe');
  const [applyPalette,setApplyPalette] = React.useState(['#A94F3C','#D8C6A7','#78805B']);
  const [wardrobe,setWardrobe] = React.useState(() => { try { return JSON.parse(localStorage.getItem('iro-wardrobe') || '[]'); } catch { return []; } });
  const [garmentName,setGarmentName] = React.useState('Everyday look');
  const [garmentType,setGarmentType] = React.useState('Outfit');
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
      <button className="brand-lockup" onClick={()=>{setActive('home');setSelected(null)}} aria-label="IRO — The Art of Color, inicio">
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
        <button className="top-action" aria-label={tr('Back to home','Volver al inicio')} onClick={()=>{setActive('home');setSelected(null)}}>{tr('Home','Inicio')}</button>
      </div>
    </header>

    <main className="main-content">
      {active === 'home' && <section className="home-cover">
        <div className="home-art home-art-left" aria-hidden="true"></div>
        <div className="home-art home-art-right" aria-hidden="true"></div>
        <div className="home-brand">
          <span className="home-enso" aria-hidden="true"></span>
          <div className="home-wordmark">IRO</div>
          <div className="home-kanji">色</div>
          <div className="home-tagline">The Art of Color</div>
        </div>
        <div className="home-rule"></div>
        <p className="home-statement">{tr('Discover, create and bring color into your everyday life.','Descubre, crea y aplica el color en tu vida cotidiana.')}</p>
        <div className="home-sections">
          {[
            ['discover',tr('Explore palettes','Explora paletas'),tr('Find inspiration in color','Encuentra inspiración en el color')],
            ['create',tr('Create your own','Crea las tuyas'),tr('Compose your own palettes','Compón tus propias paletas')],
            ['apply',tr('Bring color to life','Lleva el color a tu vida'),tr('Fashion, interiors and ideas','Moda, interiores e ideas')],
            ['identify',tr('Identify color','Identifica colores'),tr('Discover colors in images','Descubre colores en imágenes')],
            ['myiro',tr('Your collection','Tu colección'),tr('Palettes, favorites and looks','Paletas, favoritos y conjuntos')]
          ].map(([id,title,desc])=><button className="home-section-card" key={id} onClick={()=>{setActive(id);setSelected(null)}}>
            <span className="home-section-icon"><Mark type={id}/></span>
            <strong>{id==='myiro'?'MY IRO':id.toUpperCase()}</strong>
            <span className="home-section-title">{title}</span>
            <span className="home-section-desc">{desc}</span>
            <span className="home-section-arrow">↗</span>
          </button>)}
        </div>
        <p className="home-footer">IRO · 色 · A PERSONAL ATLAS OF COLOR</p>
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
          <section className="discover-hero">
            <p className="eyebrow">IRO · THE COLOR ARCHIVE</p>
            <h1>{tr('Discover','Descubre')}<br/><i>{tr('the harmony of color.','la armonía del color.')}</i></h1>
            <p className="hero-copy">{tr('Explore palettes, moods and visual worlds.','Explora paletas, matices y universos visuales.')}</p>
          </section>
          <section className="archive">
            <div className="section-heading"><div><p className="eyebrow">{tr('THE ARCHIVE','EL ARCHIVO')}</p><h2>{tr('Color palettes','Paletas de color')}</h2></div><span className="result-count">{loading ? '…' : `${total} ${tr('palettes','paletas')}`}</span></div>
            <label className="searchbox"><span>⌕</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder={tr('Search colors, names or moods…','Buscar colores, nombres o matices…')}/>{search && <button onClick={()=>setSearch('')} aria-label={tr("Clear search","Borrar búsqueda")}>×</button>}</label>
            <div className="filter-row">{[['all',tr('All','Todas')],['2',tr('Two colors','Dos colores')],['3',tr('Three colors','Tres colores')],['4',tr('Four colors','Cuatro colores')]].map(([v,l])=><button key={v} onClick={()=>setCount(v)} className={count===v?'active':''}>{l}</button>)}</div>
            {loading ? <p className="status">{tr('Loading the color archive…','Cargando el archivo cromático…')}</p> : error ? <p className="status error">{tr('Connection:','Conexión:')} {error}</p> : filtered.length===0 ? <p className="status">{tr('No combinations found. Try another search.','No se han encontrado combinaciones. Prueba otra búsqueda.')}</p> :
              <div className="palette-gallery">{filtered.map((p,index)=>{
                const photos=['photo-1474979266404-7eaacbcd87c5','photo-1500530855697-b586d89ba3ee','photo-1511818966892-d7d671e672a2','photo-1490750967868-88aa4486c946','photo-1579783902614-a3fb3927b6a5','photo-1464822759023-fed622ff2c3b'];
                return <article className="gallery-card" key={p.slug}>
                  <button className="gallery-open" onClick={()=>setSelected(p)} aria-label={`${tr('Open palette','Abrir paleta')} ${p.title || p.slug}`}>
                    <div className="gallery-card-heading"><span className="gallery-mark"><Mark type={['discover','create','apply','identify','myiro'][index%5]}/></span><span className="gallery-title-wrap"><strong>{p.title || p.slug}</strong><small>{(p.dominant_hue || p.title_ja || 'IRO PALETTE').toUpperCase()}</small></span><span className="gallery-open-arrow">↗</span></div>
                    <div className="gallery-photo" style={{backgroundImage:`url(https://images.unsplash.com/${photos[index%photos.length]}?auto=format&fit=crop&w=900&q=82)`}}></div>
                    <div className="gallery-swatches">{swatches(p).map((hex,i)=><span key={i} style={{background:hex}} title={hex}/>)}</div>
                    <div className="gallery-card-footer"><span>{p.color_count} {tr('COLORS','COLORES')}</span><span>{(p.era || 'IRO ARCHIVE').toUpperCase()}</span></div>
                  </button>
                  <button className={`gallery-favorite ${favorites.some(item=>item.slug===p.slug)?'is-saved':''}`} onClick={()=>toggleFavorite(p)} aria-label={favorites.some(item=>item.slug===p.slug)?tr('Remove favorite','Quitar favorito'):tr('Add favorite','Añadir favorito')}>{favorites.some(item=>item.slug===p.slug)?'♥':'♡'}</button>
                </article>;
              })}</div>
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
      {active === 'apply' && <section className="apply-view">
        <div className="apply-intro"><p className="eyebrow">APPLY · {tr('COLOR IN REAL LIFE','EL COLOR EN LA VIDA REAL')}</p><h1>{tr('Color,','El color,')}<br/><i>{tr('lived in.','hecho vida.')}</i></h1><p className="hero-copy">{tr('Take a palette beyond the screen. Dress, shape a room or create a visual direction.','Lleva una paleta más allá de la pantalla. Viste, transforma un espacio o crea una dirección visual.')}</p></div>
        <div className="apply-tabs">
          <button className={applyMode==='wardrobe'?'selected':''} onClick={()=>setApplyMode('wardrobe')}><span>01</span> {tr('WARDROBE','ARMARIO')}</button>
          <button className={applyMode==='interiors'?'selected':''} onClick={()=>setApplyMode('interiors')}><span>02</span> {tr('INTERIORS','INTERIORES')}</button>
          <button className={applyMode==='inspiration'?'selected':''} onClick={()=>setApplyMode('inspiration')}><span>03</span> {tr('INSPIRATION','INSPIRACIÓN')}</button>
        </div>
        <div className="apply-workspace">
          {applyMode==='wardrobe' && <>
            <p className="eyebrow">{tr('WARDROBE','ARMARIO')} · YOUR DIGITAL CLOSET</p><h2>{tr('Compose a look','Crear un conjunto')}</h2>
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
            <p className="wardrobe-caption">{tr('A color study for an everyday outfit','Un estudio cromático para un conjunto diario')}</p>
            <div className="apply-color-controls">{applyPalette.map((hex,i)=><label key={i}><span>{[tr('SHOES','ZAPATOS'),tr('TROUSERS','PANTALÓN'),tr('TOP','PARTE SUPERIOR')][i]}</span><input type="color" value={hex} onChange={e=>setApplyPalette(c=>c.map((v,j)=>j===i?e.target.value.toUpperCase():v))}/><code>{hex}</code></label>)}</div>
            <label className="field-label">{tr('LOOK NAME','NOMBRE DEL CONJUNTO')}</label><input className="name-input" value={garmentName} onChange={e=>setGarmentName(e.target.value)}/>
            <label className="field-label">{tr('TYPE','TIPO')}</label><div className="choice-row">{['Outfit','Work','Weekend','Occasion'].map(v=><button className={garmentType===v?'active':''} onClick={()=>setGarmentType(v)} key={v}>{v}</button>)}</div>
            <button className="save-palette" onClick={saveWardrobe}>{tr('Save look to MY IRO','Guardar conjunto en MY IRO')} <span>↗</span></button>
            <div className="saved-section"><div className="section-heading"><div><p className="eyebrow">YOUR {tr('WARDROBE','ARMARIO')}</p><h2>{tr('Saved looks','Conjuntos guardados')}</h2></div><span className="result-count">{wardrobe.length} {tr('SAVED','GUARDADOS')}</span></div>
              {wardrobe.length===0?<p className="empty-note">{tr('Your saved looks will appear here.','Tus conjuntos guardados aparecerán aquí.')}</p>:<div className="saved-list">{wardrobe.map(item=><article className="saved-card" key={item.id}><div className="saved-strip">{item.colors.map((c,i)=><span key={i} style={{background:c}}/>)}</div><div className="saved-info"><strong>{item.name}</strong><small>{item.type} · {item.colors.length} colors</small></div><button onClick={()=>deleteWardrobe(item.id)}>×</button></article>)}</div>}
            </div>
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
          {wardrobe.length===0 ? <div className="myiro-empty"><p className="eyebrow">YOUR DIGITAL CLOSET</p><h2>{tr('Your looks live here.','Tus conjuntos estarán aquí.')}</h2><p>Save an outfit in APPLY · {tr('WARDROBE','ARMARIO')} to see it in this collection.</p><button className="save-palette" onClick={()=>{setActive('apply');setApplyMode('wardrobe')}}>Open {tr('WARDROBE','ARMARIO')} <span>↗</span></button></div> :
          <div className="myiro-palette-list">{wardrobe.map(item=><article className="myiro-palette" key={item.id}><div className="myiro-palette-strip">{item.colors.map((hex,i)=><span key={i} style={{background:hex}}/>)}</div><div className="myiro-palette-label"><strong>{item.name}</strong><small>{item.type} · {item.colors.length} colors</small></div></article>)}</div>}
        </div>}
      </section>}
      {!['home','discover','create','myiro','apply','identify'].includes(active) && <section className="coming-soon"><p className="eyebrow">{currentTab?.[1]}</p><Mark type={active}/><h1>{currentTab?.[2]}</h1><p>{tr('This section is not available yet.','Esta sección todavía no está disponible.')}</p><button onClick={()=>setActive('home')}>{tr('Back to home','Volver al inicio')}</button></section>}
    </main>

    {active !== 'home' && <nav className="bottom-nav" aria-label="Navegación principal">
      {tabs.map(([id,label])=><button key={id} className={active===id?'selected':''} onClick={()=>{setActive(id);setSelected(null)}} aria-label={label}>
        <Mark type={id}/><span>{label}</span>
      </button>)}
    </nav>}
  </div>;
}
createRoot(document.getElementById('root')).render(<App/>);