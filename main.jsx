import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = url && key ? createClient(url, key) : null;

function App() {
  const [palettes, setPalettes] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');
  const [count, setCount] = React.useState('all');
  const [search, setSearch] = React.useState('');

  React.useEffect(() => {
    let alive = true;
    async function load() {
      if (!supabase) { setError('Falta configurar la conexión con Supabase.'); setLoading(false); return; }
      setLoading(true); setError('');
      let query = supabase.from('palettes').select('*').order('title', {ascending:true}).limit(500);
      if (count !== 'all') query = query.eq('color_count', Number(count));
      const {data, error} = await query;
      if (!alive) return;
      if (error) setError(error.message);
      else setPalettes(data || []);
      setLoading(false);
    }
    load();
    return () => { alive = false; };
  }, [count]);

  const shown = palettes.filter(p => [p.title,p.title_ja,p.summary,p.dominant_hue,p.color_1,p.color_2,p.color_3,p.color_4].filter(Boolean).join(' ').toLowerCase().includes(search.toLowerCase()));
  return <main>
    <header><div className="brand">IRO<span>色</span></div><div className="descriptor">THE ART OF COLOR</div><nav><a className="active">DISCOVER</a><a>CREATE</a><a>APPLY</a><a>IDENTIFY</a><a>MY IRO</a></nav></header>
    <section className="intro"><p className="eyebrow">DISCOVER · EXPLORE · CREATE</p><h1>A world<br/><i>of color.</i></h1><p className="lead">An atlas of color relationships, moods and possibilities.</p></section>
    <section className="catalog">
      <div className="catalog-head"><div><p className="eyebrow">THE ARCHIVE</p><h2>Color combinations</h2></div><span>{shown.length} palettes</span></div>
      <div className="controls"><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search colors, names or moods…"/><div className="filters">{[['all','All'],['2','Two colors'],['3','Three colors'],['4','Four colors']].map(([v,l])=><button className={count===v?'selected':''} onClick={()=>setCount(v)} key={v}>{l}</button>)}</div></div>
      {loading ? <p className="notice">Loading the color archive…</p> : error ? <p className="notice error">Connection: {error}<br/>Check the Supabase URL, public key and table permissions.</p> :
      <div className="grid">{shown.map(p=><article className="palette" key={p.slug}>
        <div className="swatches">{[1,2,3,4].slice(0,p.color_count).map(n=><div key={n} style={{background:p['hex_'+n]}} title={p['hex_'+n]}><small>{p['hex_'+n]}</small></div>)}</div>
        <div className="palette-info"><div><h3>{p.title || p.slug}</h3><span>{p.title_ja || ''}</span></div><p>{p.summary || ''}</p><small>{p.color_count} COLORS · {(p.era || 'IRO ARCHIVE').toUpperCase()}</small></div>
      </article>)}</div>}
    </section>
    <footer><span>IRO 色</span><span>THE ART OF COLOR</span></footer>
  </main>;
}
createRoot(document.getElementById('root')).render(<App/>);
