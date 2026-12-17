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
  const [palettes,setPalettes] = React.useState([]);
  const [loading,setLoading] = React.useState(true);
  const [error,setError] = React.useState('');
  const [count,setCount] = React.useState('all');
  const [search,setSearch] = React.useState('');
  const [selected,setSelected] = React.useState(null);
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
  const [savedCreations,setSavedCreations] = React.useState(() => {
    try { return JSON.parse(localStorage.getItem('iro-creations') || '[]'); } catch { return []; }
  });
  const [toast,setToast] = React.useState(null);
  const toastTimer = React.useRef(null);

  React.useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  function showToast(title, subtitle, isError=false) {
    setToast({title, subtitle, isError});
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2800);
  }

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
    try {
      localStorage.setItem('iro-creations',JSON.stringify(next));
      setSavedCreations(next);
      showToast('Palette saved', 'Paleta guardada correctamente');
    } catch {
      showToast('Could not save palette', 'No se ha podido guardar la paleta', true);
    }
  }
  function saveWardrobe() {
    const item={id:Date.now(),name:garmentName.trim()||'Untitled look',type:garmentType,colors:applyPalette,createdAt:new Date().toISOString()};
    const next=[item,...wardrobe];
    try {
      localStorage.setItem('iro-wardrobe',JSON.stringify(next));
      setWardrobe(next);
      showToast('Look saved to MY IRO', 'Conjunto guardado correctamente en MY IRO');
    } catch {
      showToast('Could not save look', 'No se ha podido guardar el conjunto', true);
    }
  }
  function deleteWardrobe(id) {
    const next=wardrobe.filter(item=>item.id!==id); setWardrobe(next); localStorage.setItem('iro-wardrobe',JSON.stringify(next));
  }
  function deleteCreation(id) {
    const next=savedCreations.filter(item=>item.id!==id);
    setSavedCreations(next);
    localStorage.setItem('iro-creations',JSON.stringify(next));
  }

  return <div className="app-shell">
    <style>{`@keyframes iroToastIn { from { opacity:0; transform:translate(-50%, 8px); } to { opacity:1; transform:translate(-50%, 0); } }`}</style>
    <header className="topbar">
      <button className="brand-lockup" onClick={()=>{setActive('discover');setSelected(null)}} aria-label="IRO — The Art of Color, inicio">
        <span className="brand-type">IRO<span className="brand-kanji">色</span></span>
        <svg className="brand-symbol" viewBox="0 0 64 30" aria-hidden="true">
          <circle cx="25" cy="15" r="13" fill="#D8C6A7"/>
          <circle cx="39" cy="15" r="13" fill="#A94F3C"/>
        </svg>
        <span className="brand-descriptor">THE ART OF COLOR</span>
      </button>
      <button className="top-action" aria-label="Volver al archivo" onClick={()=>{setActive('discover');setSelected(null)}}>Archive</button>
    </header>

    {toast && <div
      role={toast.isError ? 'alert' : 'status'}
      aria-live="polite"
      style={{
        position:'fixed', left:'50%', bottom:'104px', transform:'translateX(-50%)',
        zIndex:1000, width:'min(calc(100% - 32px), 360px)',
        display:'flex', alignItems:'flex-start', gap:'12px',
        padding:'14px 18px', borderRadius:'3px',
        background:toast.isError ? '#6E352D' : '#34352F',
        color:'#F7F3EA', boxShadow:'0 8px 28px rgba(0,0,0,.18)',
        animation:'iroToastIn .22s ease-out'
      }}
    >
      <span aria-hidden="true" style={{
        flex:'0 0 22px', width:'22px', height:'22px', borderRadius:'50%',
        display:'grid', placeItems:'center', border:'1px solid rgba(247,243,234,.7)',
        fontSize:'13px', lineHeight:1
      }}>{toast.isError ? '!' : '✓'}</span>
      <span style={{display:'flex', flexDirection:'column', gap:'3px'}}>
        <strong style={{fontSize:'13px', fontWeight:600, letterSpacing:'.02em'}}>{toast.title}</strong>
        <small style={{fontSize:'11px', opacity:.78}}>{toast.subtitle}</small>
      </span>
    </div>}

    <main className="main-content">
      {active === 'discover' && <>
        {selected ? <section className="detail-view">
          <button className="back-link" onClick={()=>setSelected(null)}>← Volver a Discover</button>
          <p className="eyebrow">THE COLOR ARCHIVE · {selected.color_count} COLORS</p>
          <h1 className="detail-title">{selected.title}</h1>
          {selected.title_ja && <p className="japanese">{selected.title_ja}</p>}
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
              <div className="wardrobe-shoes" style={{background:applyPalette[0]}}/>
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
      {active !== 'discover' && active !== 'create' && <section className="coming-soon"><p className="eyebrow">{currentTab?.[1]}</p><Mark type={active}/><h1>{currentTab?.[2]}</h1><p>Esta sección formará parte de tu espacio de color. Estamos construyendo IRO paso a paso.</p><button onClick={()=>setActive('discover')}>Volver a Discover</button></section>}
    </main>

    <nav className="bottom-nav" aria-label="Navegación principal">
      {tabs.map(([id,label])=><button key={id} className={active===id?'selected':''} onClick={()=>{setActive(id);setSelected(null)}} aria-label={label}>
        <Mark type={id}/><span>{label}</span>
      </button>)}
    </nav>
  </div>;
}
createRoot(document.getElementById('root')).render(<App/>);
