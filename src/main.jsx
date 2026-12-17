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
function colorName(hex, language = 'en') {
  const [h, s, l] = hexToHsl(hex);
  const es = language === 'es';
  const words = {
    black: es ? 'Negro' : 'Black',
    charcoal: es ? 'Carbón' : 'Charcoal',
    gray: es ? 'Gris' : 'Gray',
    silver: es ? 'Gris claro' : 'Silver',
    white: es ? 'Blanco' : 'White',
    ivory: es ? 'Marfil' : 'Ivory',
    brown: es ? 'Marrón' : 'Brown',
    burgundy: es ? 'Burdeos' : 'Burgundy',
    red: es ? 'Rojo' : 'Red',
    orange: es ? 'Naranja' : 'Orange',
    yellow: es ? 'Amarillo' : 'Yellow',
    green: es ? 'Verde' : 'Green',
    teal: es ? 'Verde azulado' : 'Teal',
    cyan: es ? 'Cian' : 'Cyan',
    blue: es ? 'Azul' : 'Blue',
    violet: es ? 'Violeta' : 'Violet',
    purple: es ? 'Morado' : 'Purple',
    pink: es ? 'Rosa' : 'Pink',
    light: es ? 'Claro' : 'Light',
    dark: es ? 'Oscuro' : 'Dark',
    muted: es ? 'Apagado' : 'Muted'
  };
  if (l <= 9) return words.black;
  if (s < 12) {
    if (l >= 94) return words.white;
    if (l >= 83) return words.ivory;
    if (l >= 68) return words.silver;
    if (l <= 22) return words.charcoal;
    return words.gray;
  }
  let base;
  if (h < 15 || h >= 345) base = l < 34 ? words.burgundy : words.red;
  else if (h < 40) base = (l < 43 && s < 72) ? words.brown : words.orange;
  else if (h < 68) base = words.yellow;
  else if (h < 155) base = words.green;
  else if (h < 190) base = words.teal;
  else if (h < 215) base = words.cyan;
  else if (h < 255) base = words.blue;
  else if (h < 285) base = words.violet;
  else if (h < 320) base = words.purple;
  else base = words.pink;
  if (l < 27 && base !== words.brown && base !== words.burgundy) return `${words.dark} ${base.toLowerCase()}`;
  if (l > 77) return `${words.light} ${base.toLowerCase()}`;
  if (s < 38) return `${words.muted} ${base.toLowerCase()}`;
  return base;
}


// Complete Spanish catalogue titles, generated from each palette's actual color slots.
// Original Supabase titles and records remain untouched.
const PALETTE_TITLES_ES = {
  "Crimson & Navy": "Carmesí y azul marino",
  "Cherry Blossom & Young Bamboo": "Flor de cerezo y bambú joven",
  "Pale Blue & Vermillion": "Azul pálido y bermellón",
  "Grass Yellow & Rikyū Grey": "Amarillo hierba y gris Rikyū",
  "Ultramarine & Chalk White": "Ultramar y blanco tiza",
  "Persimmon & Burnt Brown": "Caqui y marrón tostado",
  "Royal Purple & Silver": "Púrpura real y plateado",
  "Spring Green & Ink": "Verde primavera y tinta",
  "Bitter Orange & Navy": "Naranja amarga y azul marino",
  "Celadon & Unbleached": "Celadón y crudo",
  "Madder Red & Evergreen": "Rojo de granza y verde perenne",
  "Lapis & Chalk": "Lapislázuli y tiza",
  "Pink Dianthus & Water": "Rosa clavel y azul agua",
  "Matcha & Raw Silk": "Verde matcha y seda cruda",
  "Red Lead & Ink": "Rojo plomo y tinta",
  "Kerria Gold & Chestnut": "Amarillo kerria y castaño",
  "Wisteria & Indigo": "Glicinia e índigo",
  "Kite Brown & Gold": "Marrón cometa y dorado",
  "Ao & White": "Azul y blanco",
  "Bellflower & Ink": "Campanilla y tinta",
  "Light Pink & Tea": "Rosa claro y té",
  "Scorched Brown & Unbleached": "Marrón tostado y crudo",
  "Sky Blue & Vermillion": "Azul cielo y bermellón",
  "Indigo Blue & Silver": "Azul índigo y plateado",
  "Deep Indigo & Cream": "Índigo profundo y crema",
  "Vermillion, Black, Gold": "Bermellón, negro y dorado",
  "Valerian Yellow & Pale Blue": "Amarillo valeriana y azul pálido",
  "Crimson Lake & Pine": "Laca carmesí y pino",
  "Edo Purple & Mouse Grey": "Púrpura de Edo y gris ratón",
  "Turmeric & Indigo": "Cúrcuma e índigo",
  "English Red & Cerulian Blue": "Rojo inglés y azul cerúleo",
  "Yellow Orange & Dark Tyrian Blue": "Naranja amarillento y azul tirio oscuro",
  "Raw Sienna & Pale Lemon Yellow": "Siena natural y amarillo limón pálido",
  "Isabella Color & Red Violet": "Color Isabela y rojo violáceo",
  "Cossack Green & Vandar Poel's Blue": "Verde cosaco y azul Vandar Poel",
  "Grenadine Pink & Deep Indigo": "Rosa granadina y índigo profundo",
  "Orange & Glaucous Green": "Naranja y verde glauco",
  "Cinnamon Rufous & Grayish Lavender - A": "Rufo canela y lavanda grisáceo A",
  "Violet Red & Dull Blue Violet": "Violeta rojizo y violeta azulado apagado",
  "Cinnamon Rufous & Dark Citrine": "Rufo canela y citrino oscuro",
  "Ivory Buff & Mineral Gray": "Ante marfil y gris mineral",
  "Isabella Color & Green Blue": "Color Isabela y azul verdoso",
  "Raw Sienna & Veronia Purple": "Siena natural y púrpura Veronia",
  "Spinel Red & Naples Yellow": "Rojo espinela y amarillo de Nápoles",
  "Benzol Green & Grayish Lavender - A": "Verde benzol y lavanda grisáceo A",
  "Vandyke Red & Pale King's Blue": "Rojo Van Dyke y azul real pálido",
  "Eugenia Red B & Sea Green": "Rojo Eugenia B y verde mar",
  "Fawn & Dusky Madder Violet": "Cervato y violeta granza sombrío",
  "Mars Brown Tobacco & Night Green": "Marrón Marte tabaco y verde noche",
  "Calamine Blue & Laelia Pink": "Azul calamina y rosa Laelia",
  "Grenadine Pink & Sea Green": "Rosa granadina y verde mar",
  "Yellow & Deep Lyons Blue": "Amarillo y azul Lyon profundo",
  "Cinnamon Buff & Light Mauve": "Ante canela y malva claro",
  "Sepia & Veronia Purple": "Sepia y púrpura Veronia",
  "Etruscan Red & Nile Blue": "Rojo etrusco y azul Nilo",
  "Golden Yellow & Pale Raw Umber": "Amarillo dorado y tierra de sombra pálida",
  "Corinthian Pink & Slate Color": "Rosa corintio y color pizarra",
  "Madder Brown & Deep Indigo": "Marrón granza y índigo profundo",
  "Krongbergs Green & Salvia Blue": "Verde Krongberg y azul salvia",
  "Pompeian Red & Mineral Gray": "Rojo pompeyano y gris mineral",
  "Red Orange & Pale Lemon Yellow": "Rojo anaranjado y amarillo limón pálido",
  "Ochraceous Salmon & Night Green": "Salmón ocráceo y verde noche",
  "Raw Sienna & Slate Color": "Siena natural y color pizarra",
  "Eosine Pink & Neutral Gray": "Rosa eosina y gris neutro",
  "Light Brown Drab & Carmine Red": "Pardo grisáceo claro y rojo carmín",
  "Sulphine Yellow & Turquoise Green": "Amarillo sulfíneo y verde turquesa",
  "Brick Red & Red Violet": "Rojo ladrillo y rojo violáceo",
  "Diamine Green & Deep Lyons Blue": "Verde diamina y azul Lyon profundo",
  "Carmine & Helvetia Blue": "Carmín y azul Helvecia",
  "Vinaceous Tawny & Citron Yellow": "Leonado vináceo y amarillo cidra",
  "Dark Citrine & Calamine Blue": "Citrino oscuro y azul calamina",
  "Yellow Ocher & Violet": "Ocre amarillo y violeta",
  "Corinthian Pink & Aconite Violet": "Rosa corintio y violeta acónito",
  "Light Porcelain Green & Olympic Blue": "Verde porcelana claro y azul olímpico",
  "Seashell Pink & Lemon Yellow": "Rosa concha y amarillo limón",
  "Orange & Black": "Naranja y negro",
  "Etruscan Red & Grayish Lavender - B": "Rojo etrusco y lavanda grisáceo B",
  "Rosolanc Purple & Helvetia Blue": "Púrpura Rosolanc y azul Helvecia",
  "Pale King's Blue & Blue": "Azul real pálido y azul",
  "Ivory Buff & Dusky Madder Violet": "Ante marfil y violeta granza sombrío",
  "Carmine Red & Blue": "Rojo carmín y azul",
  "Sulpher Yellow & Black": "Amarillo azufre y negro",
  "Yellow Orange & Dusky Madder Violet": "Naranja amarillento y violeta granza sombrío",
  "Benzol Green & Light Glaucous Blue": "Verde benzol y azul glauco claro",
  "Old Rose & White": "Rosa viejo y blanco",
  "Grayish Lavender - B & Violet": "Lavanda grisáceo B y violeta",
  "Taupe Brown & Slate Color": "Marrón topo y color pizarra",
  "Hay's Russet & Sea Green": "Rojizo de Hay y verde mar",
  "Eosine Pink & Citrine": "Rosa eosina y citrino",
  "Pale Lemon Yellow & Dark Tyrian Blue": "Amarillo limón pálido y azul tirio oscuro",
  "Light Green Yellow & Cotinga Purple": "Amarillo verdoso claro y púrpura Cotinga",
  "Yellow & Black": "Amarillo y negro",
  "Vistoris Lake & Cerulian Blue": "Laca Vistoris y azul cerúleo",
  "Aconite Violet & Dark Soft Violet": "Violeta acónito y violeta suave oscuro",
  "Sulphine Yellow & Calamine Blue": "Amarillo sulfíneo y azul calamina",
  "Olive Ocher & Olive Green": "Ocre oliva y verde oliva",
  "Olympic Blue & Dark Tyrian Blue": "Azul olímpico y azul tirio oscuro",
  "Light Brown Drab & Yellow": "Pardo grisáceo claro y amarillo",
  "Warm Gray & Black": "Gris cálido y negro",
  "Raw Sienna & Lincoln Green": "Siena natural y verde Lincoln",
  "Pompeian Red & Ochraceous Salmon": "Rojo pompeyano y salmón ocráceo",
  "Sulpher Yellow & Pale King's Blue": "Amarillo azufre y azul real pálido",
  "Pale Raw Umber & Rainette Green": "Tierra de sombra pálida y verde ranita",
  "Turquoise Green & Green Blue": "Verde turquesa y azul verdoso",
  "Pale King's Blue & Violet Blue": "Azul real pálido y azul violáceo",
  "Pale Lemon Yellow & Warm Gray": "Amarillo limón pálido y gris cálido",
  "Eugenia Red B & Vandar Poel's Blue": "Rojo Eugenia B y azul Vandar Poel",
  "Pinkish Cinnamon & Venice Green": "Canela rosado y verde Venecia",
  "Madder Brown & Green Blue": "Marrón granza y azul verdoso",
  "Sulpher Yellow & Light Mauve": "Amarillo azufre y malva claro",
  "Golden Yellow & Warm Gray": "Amarillo dorado y gris cálido",
  "Hay's Russet & Dusky Madder Violet": "Rojizo de Hay y violeta granza sombrío",
  "Olive Buff & Violet Blue": "Ante oliva y azul violáceo",
  "Seashell Pink & Deep Slate Green": "Rosa concha y verde pizarra profundo",
  "Vinaceous Tawny & Antwarp Blue": "Leonado vináceo y azul de Amberes",
  "Raw Sienna & Sea Green": "Siena natural y verde mar",
  "Corinthian Pink & Citron Yellow": "Rosa corintio y amarillo cidra",
  "Seashell Pink & Blue": "Rosa concha y azul",
  "Yellow Orange & Violet Blue": "Naranja amarillento y azul violáceo",
  "Eosine Pink & Aconite Violet": "Rosa eosina y violeta acónito",
  "Vistoris Lake & Orange Rufous": "Laca Vistoris y rufo anaranjado",
  "Coral Red & Benzol Green": "Rojo coral y verde benzol",
  "Citrine & Light Glaucous Blue": "Citrino y azul glauco claro",
  "Ivory Buff & Dusky Green": "Ante marfil y verde sombrío",
  "Hay's Russet & Dull Violet Black": "Rojizo de Hay y negro violáceo apagado",
  "Yellow Ocher & Olive": "Ocre amarillo y oliva",
  "Corinthian Pink & Etruscan Red": "Rosa corintio y rojo etrusco",
  "Madder Brown & Violet Blue": "Marrón granza y azul violáceo",
  "Pale Lemon Yellow & Cerulian Blue": "Amarillo limón pálido y azul cerúleo",
  "Buffy Citrine & Dull Blue Violet": "Citrino ante y violeta azulado apagado",
  "Cameo Pink & Deep Lyons Blue": "Rosa camafeo y azul Lyon profundo",
  "Ivory Buff & Orange Rufous": "Ante marfil y rufo anaranjado",
  "Cinnamon Rufous & Dusky Madder Violet": "Rufo canela y violeta granza sombrío",
  "Carmine Red & Sulpher Yellow": "Rojo carmín y amarillo azufre",
  "Cameo Pink & Chromium Green": "Rosa camafeo y verde cromo",
  "Antwarp Blue & Dull Violet Black": "Azul de Amberes y negro violáceo apagado",
  "Apricot Yellow & Light Grayish Olive": "Amarillo albaricoque y oliva grisáceo claro",
  "Eosine Pink & Brick Red": "Rosa eosina y rojo ladrillo",
  "Pale Lemon Yellow & Blackish Olive": "Amarillo limón pálido y oliva negruzco",
  "Brown & Vandyke Brown": "Marrón y marrón Van Dyke",
  "Pale Lemon Yellow & Yellow Green": "Amarillo limón pálido y verde amarillento",
  "Grenadine Pink & Black": "Rosa granadina y negro",
  "Seashell Pink & Vandyke Brown": "Rosa concha y marrón Van Dyke",
  "Orange Yellow & Antwarp Blue": "Naranja amarillento y azul de Amberes",
  "Naples Yellow & Peach Red": "Amarillo de Nápoles y rojo durazno",
  "Cameo Pink & Blue Violet": "Rosa camafeo y violeta azulado",
  "Carmine & Black": "Carmín y negro",
  "Yellow Ocher & Vandyke Brown": "Ocre amarillo y marrón Van Dyke",
  "Light Glaucous Blue & Dark Tyrian Blue": "Azul glauco claro y azul tirio oscuro",
  "Cameo Pink & Pompeian Red": "Rosa camafeo y rojo pompeyano",
  "Brown & Ochraceous Salmon +1": "Marrón y salmón ocráceo +1",
  "Carmine & Cream Yellow +1": "Carmín y amarillo crema +1",
  "Coral Red & Lemon Yellow +1": "Rojo coral y amarillo limón +1",
  "Pale Burnt Lake & Yellow Ocher +1": "Laca tostada pálida y ocre amarillo +1",
  "Fawn & Cerulian Blue +1": "Cervato y azul cerúleo +1",
  "Ivory Buff & Yellow Ocher +1": "Ante marfil y ocre amarillo +1",
  "Cinnamon Buff & Pistachio Green +1": "Ante canela y verde pistacho +1",
  "Corinthian Pink & Venice Green +1": "Rosa corintio y verde Venecia +1",
  "Apricot Yellow & Khaki +1": "Amarillo albaricoque y caqui +1",
  "Raw Sienna & Carmine Red +1": "Siena natural y rojo carmín +1",
  "Raw Sienna & English Red +1": "Siena natural y rojo inglés +1",
  "Sulpher Yellow & Golden Yellow +1": "Amarillo azufre y amarillo dorado +1",
  "Vandyke Red & Citrine +1": "Rojo Van Dyke y citrino +1",
  "Eosine Pink & Light Mauve +1": "Rosa eosina y malva claro +1",
  "Sulpher Yellow & Cossack Green +1": "Amarillo azufre y verde cosaco +1",
  "Scarlet & Dull Viridian Green +1": "Escarlata y verde viridián apagado +1",
  "Etruscan Red & Cinnamon Buff +1": "Rojo etrusco y ante canela +1",
  "Golden Yellow & Lemon Yellow +1": "Amarillo dorado y amarillo limón +1",
  "Salvia Blue & Deep Indigo +1": "Azul salvia y índigo profundo +1",
  "Golden Yellow & Antwarp Blue +1": "Amarillo dorado y azul de Amberes +1",
  "Orange & Yellow Green +1": "Naranja y verde amarillento +1",
  "Hydrangea Red & Sulphine Yellow +1": "Rojo hortensia y amarillo sulfíneo +1",
  "Blue & Lilac +1": "Azul y lila +1",
  "Rosolanc Purple & Orange +1": "Púrpura Rosolanc y naranja +1",
  "Brown & Citron Yellow +1": "Marrón y amarillo cidra +1",
  "Khaki & Deep Grayish Olive +1": "Caqui y oliva grisáceo profundo +1",
  "Spinel Red & Vandyke Red +1": "Rojo espinela y rojo Van Dyke +1",
  "Olive Ocher & Orange Yellow +1": "Ocre oliva y naranja amarillento +1",
  "Olive Ocher & Orange +1": "Ocre oliva y naranja +1",
  "Seashell Pink & Citron Yellow +1": "Rosa concha y amarillo cidra +1",
  "Sulpher Yellow & Yellow Orange +1": "Amarillo azufre y naranja amarillento +1",
  "Etruscan Red & Hay's Russet +1": "Rojo etrusco y rojizo de Hay +1",
  "Eosine Pink & Orange Yellow +1": "Rosa eosina y naranja amarillento +1",
  "Carmine & Yellow +1": "Carmín y amarillo +1",
  "Jasper Red & Benzol Green +1": "Rojo jaspe y verde benzol +1",
  "Olive Ocher & Cobalt Green +1": "Ocre oliva y verde cobalto +1",
  "Pansy Purple & Olive Ocher +1": "Púrpura pensamiento y ocre oliva +1",
  "Lemon Yellow & Cinnamon Rufous +1": "Amarillo limón y rufo canela +1",
  "Khaki & Calamine Blue +1": "Caqui y azul calamina +1",
  "Sulphine Yellow & Pale Raw Umber +1": "Amarillo sulfíneo y tierra de sombra pálida +1",
  "Brown & Pinkish Cinnamon +1": "Marrón y canela rosado +1",
  "Old Rose & Rainette Green +1": "Rosa viejo y verde ranita +1",
  "Apricot Yellow & Turquoise Green +1": "Amarillo albaricoque y verde turquesa +1",
  "Red Orange & Orange Yellow +1": "Rojo anaranjado y naranja amarillento +1",
  "Cameo Pink & Spinel Red +1": "Rosa camafeo y rojo espinela +1",
  "Grenadine Pink, Naples Yellow & Deep Slate Green": "Rosa granadina, amarillo de Nápoles y verde pizarra profundo",
  "Ecru & Pale King's Blue +1": "Crudo y azul real pálido +1",
  "Lemon Yellow & Vandar Poel's Blue +1": "Amarillo limón y azul Vandar Poel +1",
  "Corinthian Pink & Pale Lemon Yellow +1": "Rosa corintio y amarillo limón pálido +1",
  "Rosolanc Purple & Orange Yellow +1": "Púrpura Rosolanc y naranja amarillento +1",
  "Pale Burnt Lake & Yellow Orange +1": "Laca tostada pálida y naranja amarillento +1",
  "Cinnamon Rufous & Antwarp Blue +1": "Rufo canela y azul de Amberes +1",
  "Lemon Yellow & Madder Brown +1": "Amarillo limón y marrón granza +1",
  "Corinthian Pink & Grayish Lavender - B +1": "Rosa corintio y lavanda grisáceo B +1",
  "Pinkish Cinnamon & Olive Buff +1": "Canela rosado y ante oliva +1",
  "Hermosa Pink & Seashell Pink +1": "Rosa Hermosa y rosa concha +1",
  "Pale Burnt Lake & Buffy Citrine +1": "Laca tostada pálida y citrino ante +1",
  "Ivory Buff & Light Glaucous Blue +1": "Ante marfil y azul glauco claro +1",
  "Red Orange & Golden Yellow +1": "Rojo anaranjado y amarillo dorado +1",
  "Cinnamon Buff & Light Mauve +1": "Ante canela y malva claro +1",
  "Carmine Red & Violet +1": "Rojo carmín y violeta +1",
  "Raw Sienna & Vandyke Brown +1": "Siena natural y marrón Van Dyke +1",
  "Deep Violet / Plumbeous & Veronia Purple +1": "Violeta profundo / plomizo y púrpura Veronia +1",
  "Spinel Red & Ivory Buff +1": "Rojo espinela y ante marfil +1",
  "Light Brown Drab & Etruscan Red +1": "Pardo grisáceo claro y rojo etrusco +1",
  "Hay's Russet & Ochraceous Salmon +1": "Rojizo de Hay y salmón ocráceo +1",
  "Helvetia Blue & Grayish Lavender - B +1": "Azul Helvecia y lavanda grisáceo B +1",
  "Rainette Green & Salvia Blue +1": "Verde ranita y azul salvia +1",
  "Lemon Yellow & Deep Slate Olive +1": "Amarillo limón y oliva pizarra profundo +1",
  "Ivory Buff & English Red +1": "Ante marfil y rojo inglés +1",
  "Light Brown Drab & Yellow Ocher +1": "Pardo grisáceo claro y ocre amarillo +1",
  "Cream Yellow & Vandyke Brown +1": "Amarillo crema y marrón Van Dyke +1",
  "Grenadine Pink, Naples Yellow & Light Porcelain Green": "Rosa granadina, amarillo de Nápoles y verde porcelana claro",
  "Jasper Red & Seashell Pink +1": "Rojo jaspe y rosa concha +1",
  "Spinel Red & Pale Lemon Yellow +1": "Rojo espinela y amarillo limón pálido +1",
  "Citron Yellow & Pale King's Blue +1": "Amarillo cidra y azul real pálido +1",
  "Eosine Pink & Dark Soft Violet +1": "Rosa eosina y violeta suave oscuro +1",
  "Burnt Sienna & Apricot Yellow +1": "Siena tostada y amarillo albaricoque +1",
  "Ochre Red & Light Brownish Olive +1": "Rojo ocre y oliva parduzco claro +1",
  "Carmine Red & Olive Buff +1": "Rojo carmín y ante oliva +1",
  "Grenadine Pink & Olive +1": "Rosa granadina y oliva +1",
  "Turquoise Green & Cobalt Green +1": "Verde turquesa y verde cobalto +1",
  "Pale Lemon Yellow & Vinaceous Cinnamon +1": "Amarillo limón pálido y canela vináceo +1",
  "Rosolanc Purple & Cinnamon Rufous +1": "Púrpura Rosolanc y rufo canela +1",
  "Pale Burnt Lake & Vinaceous Cinnamon +1": "Laca tostada pálida y canela vináceo +1",
  "Corinthian Pink & Golden Yellow +1": "Rosa corintio y amarillo dorado +1",
  "Sudan Brown & Glaucous Green +1": "Marrón Sudán y verde glauco +1",
  "Sulpher Yellow & Green Blue +1": "Amarillo azufre y azul verdoso +1",
  "Ivory Buff, Yellow Orange & Salvia Blue": "Ante marfil, naranja amarillento y azul salvia",
  "Cinnamon Buff & Lemon Yellow +1": "Ante canela y amarillo limón +1",
  "Apricot Orange & Olive Yellow +1": "Naranja albaricoque y amarillo oliva +1",
  "Pompeian Red & Orange Citrine +1": "Rojo pompeyano y citrino anaranjado +1",
  "Vinaceous Cinnamon & Apricot Yellow +1": "Canela vináceo y amarillo albaricoque +1",
  "Ivory Buff & Sudan Brown +1": "Ante marfil y marrón Sudán +1",
  "Cream Yellow & Blue +1": "Amarillo crema y azul +1",
  "Jasper Red & Green +1": "Rojo jaspe y verde +1",
  "Pale Burnt Lake & Ochraceous Salmon +1": "Laca tostada pálida y salmón ocráceo +1",
  "Helvetia Blue & Grayish Lavender - A +1": "Azul Helvecia y lavanda grisáceo A +1",
  "Jasper Red & Chromium Green +1": "Rojo jaspe y verde cromo +1",
  "Pomegranite Purple & Ochraceous Salmon +1": "Púrpura granada y salmón ocráceo +1",
  "Carmine Red & Neutral Gray +1": "Rojo carmín y gris neutro +1",
  "Yellow Ocher & Yellow Orange +1": "Ocre amarillo y naranja amarillento +1",
  "Light Brown Drab & Ochraceous Salmon +1": "Pardo grisáceo claro y salmón ocráceo +1",
  "Spinel Red & Dark Medici Blue +1": "Rojo espinela y azul Médici oscuro +1",
  "Carmine & Dusky Green +1": "Carmín y verde sombrío +1",
  "Vistoris Lake & Cream Yellow +1": "Laca Vistoris y amarillo crema +1",
  "Hermosa Pink & Light Glaucous Blue +1": "Rosa Hermosa y azul glauco claro +1",
  "Carmine Red & Pale Lemon Yellow +1": "Rojo carmín y amarillo limón pálido +1",
  "Golden Yellow & Deep Slate Olive +1": "Amarillo dorado y oliva pizarra profundo +1",
  "Grenadine Pink & Turquoise Green +1": "Rosa granadina y verde turquesa +1",
  "Cameo Pink & Hay's Russet +1": "Rosa camafeo y rojizo de Hay +1",
  "Carmine & Pinkish Cinnamon +1": "Carmín y canela rosado +1",
  "Carmine Red & Buffy Citrine +1": "Rojo carmín y citrino ante +1",
  "Cinnamon Buff & Pale Raw Umber +1": "Ante canela y tierra de sombra pálida +1",
  "Ivory Buff, Yellow Orange & Grayish Lavender - B": "Ante marfil, naranja amarillento y lavanda grisáceo B",
  "Khaki & Deep Lyons Blue +1": "Caqui y azul Lyon profundo +1",
  "Carmine Red & Madder Brown +1": "Rojo carmín y marrón granza +1",
  "Ochraceous Salmon & Cotinga Purple +1": "Salmón ocráceo y púrpura Cotinga +1",
  "Light Brown Drab & Pyrite Yellow +1": "Pardo grisáceo claro y amarillo pirita +1",
  "Fresh Color & Yellow +1": "Color fresco y amarillo +1",
  "Red Orange & Pale Lemon Yellow +2": "Rojo anaranjado y amarillo limón pálido +2",
  "Eosine Pink & Burnt Sienna +2": "Rosa eosina y siena tostada +2",
  "Raw Sienna & Ivory Buff +2": "Siena natural y ante marfil +2",
  "Light Brown Drab & Vinaceous Tawny +2": "Pardo grisáceo claro y leonado vináceo +2",
  "Carmine Red & Oil Green +2": "Rojo carmín y verde aceite +2",
  "Corinthian Pink & Brick Red +2": "Rosa corintio y rojo ladrillo +2",
  "Raw Sienna, Apricot Yellow, Benzol Green & Deep Lyons Blue": "Siena natural, amarillo albaricoque, verde benzol y azul Lyon profundo",
  "Eosine Pink & Khaki +2": "Rosa eosina y caqui +2",
  "Hay's Russet & Ecru +2": "Rojizo de Hay y crudo +2",
  "Pyrite Yellow & Peach Red +2": "Amarillo pirita y rojo durazno +2",
  "Red & Yellow +2": "Rojo y amarillo +2",
  "Eugenia Red B & Raw Sienna +2": "Rojo Eugenia B y siena natural +2",
  "Lemon Yellow & Apricot Orange +2": "Amarillo limón y naranja albaricoque +2",
  "Corinthian Pink & Sulpher Yellow +2": "Rosa corintio y amarillo azufre +2",
  "Raw Sienna & Pyrite Yellow +2": "Siena natural y amarillo pirita +2",
  "Vinaceous Cinnamon & Orange +2": "Canela vináceo y naranja +2",
  "Spectrum Red & Orange Yellow +2": "Rojo espectro y naranja amarillento +2",
  "Pale Burnt Lake & Pinkish Cinnamon +2": "Laca tostada pálida y canela rosado +2",
  "Lemon Yellow & Green Blue +2": "Amarillo limón y azul verdoso +2",
  "Old Rose & Vinaceous Cinnamon +2": "Rosa viejo y canela vináceo +2",
  "Red & Pale Lemon Yellow +2": "Rojo y amarillo limón pálido +2",
  "Eugenia Red B & Ivory Buff +2": "Rojo Eugenia B y ante marfil +2",
  "Burnt Sienna & Pinkish Cinnamon +2": "Siena tostada y canela rosado +2",
  "Corinthian Pink & Red Orange +2": "Rosa corintio y rojo anaranjado +2",
  "Old Rose & Apricot Yellow +2": "Rosa viejo y amarillo albaricoque +2",
  "Spectrum Red, Ivory Buff, Rainette Green & Benzol Green": "Rojo espectro, ante marfil, verde ranita y verde benzol",
  "Cream Yellow & Yellow Orange +2": "Amarillo crema y naranja amarillento +2",
  "Light Brown Drab & Raw Sienna +2": "Pardo grisáceo claro y siena natural +2",
  "Raw Sienna & Pale Burnt Lake +2": "Siena natural y laca tostada pálida +2",
  "Eugenia Red B & Sulpher Yellow +2": "Rojo Eugenia B y amarillo azufre +2",
  "Pomegranite Purple & Cobalt Green +2": "Púrpura granada y verde cobalto +2",
  "Pale Lemon Yellow & Orange +2": "Amarillo limón pálido y naranja +2",
  "Hermosa Pink & Pansy Purple +2": "Rosa Hermosa y púrpura pensamiento +2",
  "Peach Red & Dark Citrine +2": "Rojo durazno y citrino oscuro +2",
  "Etruscan Red & Ecru +2": "Rojo etrusco y crudo +2",
  "Eosine Pink & Seashell Pink +2": "Rosa eosina y rosa concha +2",
  "Spinel Red & Rosolanc Purple +2": "Rojo espinela y púrpura Rosolanc +2",
  "Cream Yellow & Olive Ocher +2": "Amarillo crema y ocre oliva +2",
  "Raw Sienna & Vinaceous Cinnamon +2": "Siena natural y canela vináceo +2",
  "Eugenia Red B & Lincoln Green +2": "Rojo Eugenia B y verde Lincoln +2",
  "Pale Lemon Yellow & Benzol Green +2": "Amarillo limón pálido y verde benzol +2",
  "Eugenia Red B & Maple +2": "Rojo Eugenia B y arce +2",
  "Ochre Red & Pale Burnt Lake +2": "Rojo ocre y laca tostada pálida +2",
  "Eugenia Red A & Apricot Yellow +2": "Rojo Eugenia A y amarillo albaricoque +2",
  "Light Brown Drab & Burnt Sienna +2": "Pardo grisáceo claro y siena tostada +2",
  "Burnt Sienna & Orange Yellow +2": "Siena tostada y naranja amarillento +2",
  "Eosine Pink & Pyrite Yellow +2": "Rosa eosina y amarillo pirita +2",
  "Yellow Orange & Sepia +2": "Naranja amarillento y sepia +2",
  "Lemon Yellow & Light Green Yellow +2": "Amarillo limón y amarillo verdoso claro +2",
  "Vistoris Lake & Pale Lemon Yellow +2": "Laca Vistoris y amarillo limón pálido +2",
  "Light Green Yellow & Sea Green +2": "Amarillo verdoso claro y verde mar +2",
  "Pale Lemon Yellow & Pinkish Cinnamon +2": "Amarillo limón pálido y canela rosado +2",
  "Raw Sienna & Turquoise Green +2": "Siena natural y verde turquesa +2",
  "Sulpher Yellow & Cream Yellow +2": "Amarillo azufre y amarillo crema +2",
  "Cream Yellow & Yellow +2": "Amarillo crema y amarillo +2",
  "Sulpher Yellow & Ochraceous Salmon +2": "Amarillo azufre y salmón ocráceo +2",
  "Burnt Sienna, Yellow Orange, Olive Green & Violet Blue": "Siena tostada, naranja amarillento, verde oliva y azul violáceo",
  "Raw Sienna & Lemon Yellow +2": "Siena natural y amarillo limón +2",
  "Indian Lake & Vinaceous Cinnamon +2": "Laca india y canela vináceo +2",
  "Grenadine Pink & Cream Yellow +2": "Rosa granadina y amarillo crema +2",
  "Spectrum Red, Ivory Buff, Rainette Green & Aconite Violet": "Rojo espectro, ante marfil, verde ranita y violeta acónito",
  "Cream Yellow & Ecru +2": "Amarillo crema y crudo +2",
  "Naples Yellow & Peach Red +2": "Amarillo de Nápoles y rojo durazno +2",
  "Hay's Russet & Cream Yellow +2": "Rojizo de Hay y amarillo crema +2",
  "Pinkish Cinnamon & Apricot Yellow +2": "Canela rosado y amarillo albaricoque +2",
  "Lemon Yellow & Benzol Green +2": "Amarillo limón y verde benzol +2",
  "Carmine & Grayish Lavender - A +2": "Carmín y lavanda grisáceo A +2",
  "Fawn & Scarlet +2": "Cervato y escarlata +2",
  "Golden Yellow & Apricot Orange +2": "Amarillo dorado y naranja albaricoque +2",
  "Sulpher Yellow & Pinkish Cinnamon +2": "Amarillo azufre y canela rosado +2",
  "Pompeian Red & Cream Yellow +2": "Rojo pompeyano y amarillo crema +2",
  "Burnt Sienna, Yellow Orange, Artemesia Green & Helvetia Blue": "Siena tostada, naranja amarillento, verde artemisa y azul Helvecia",
  "Carmine & Yellow +2": "Carmín y amarillo +2",
  "Eosine Pink, Hay's Russet, Deep Lyons Blue & Dusky Madder Violet": "Rosa eosina, rojizo de Hay, azul Lyon profundo y violeta granza sombrío",
  "Grenadine Pink & Sulpher Yellow +2": "Rosa granadina y amarillo azufre +2",
  "Vandyke Red & Dull Viridian Green +2": "Rojo Van Dyke y verde viridián apagado +2",
  "Light Pinkish Cinnamon & Ecru +2": "Canela rosado claro y crudo +2",
  "Light Brownish Olive & Blackish Olive +2": "Oliva parduzco claro y oliva negruzco +2",
  "Raw Sienna, Apricot Yellow, Yellow Orange & Cossack Green": "Siena natural, amarillo albaricoque, naranja amarillento y verde cosaco",
  "Coral Red & Sulpher Yellow +2": "Rojo coral y amarillo azufre +2",
  "Light Brown Drab & Sulpher Yellow +2": "Pardo grisáceo claro y amarillo azufre +2",
  "Spectrum Red & Brick Red +2": "Rojo espectro y rojo ladrillo +2",
  "Cinnamon Buff & Citron Yellow +2": "Ante canela y amarillo cidra +2",
  "Pompeian Red & Olympic Blue +2": "Rojo pompeyano y azul olímpico +2",
  "Eugenia Red B & Naples Yellow +2": "Rojo Eugenia B y amarillo de Nápoles +2",
  "Sulpher Yellow & Peach Red +2": "Amarillo azufre y rojo durazno +2",
  "Eosine Pink & Raw Sienna +2": "Rosa eosina y siena natural +2",
  "Brick Red & Apricot Orange +2": "Rojo ladrillo y naranja albaricoque +2",
  "Cream Yellow & Grayish Lavender - B +2": "Amarillo crema y lavanda grisáceo B +2",
  "Olive Buff & Nile Blue +2": "Ante oliva y azul Nilo +2",
  "Indian Lake & Dull Violet Black +2": "Laca india y negro violáceo apagado +2",
  "Coral Red & Scarlet +2": "Rojo coral y escarlata +2",
  "Burnt Sienna & Lemon Yellow +2": "Siena tostada y amarillo limón +2",
  "Seashell Pink & Olive +2": "Rosa concha y oliva +2",
  "Vandyke Red & Yellow Orange +2": "Rojo Van Dyke y naranja amarillento +2",
  "Eosine Pink, Hay's Russet, Pale Lemon Yellow & Blackish Olive": "Rosa eosina, rojizo de Hay, amarillo limón pálido y oliva negruzco",
  "Vistoris Lake & Laelia Pink +2": "Laca Vistoris y rosa Laelia +2",
  "Carmine Red & Orange Yellow +2": "Rojo carmín y naranja amarillento +2",
  "Ochraceous Salmon & English Red +2": "Salmón ocráceo y rojo inglés +2",
  "Peach Red & Sea Green +2": "Rojo durazno y verde mar +2",
  "Grenadine Pink & Cossack Green +2": "Rosa granadina y verde cosaco +2",
  "Corinthian Pink & Cream Yellow +2": "Rosa corintio y amarillo crema +2",
  "Burnt Sienna & Ivory Buff +2": "Siena tostada y ante marfil +2",
  "Cinnamon Buff & Deep Lyons Blue +2": "Ante canela y azul Lyon profundo +2",
  "Hay's Russet & Nile Blue +2": "Rojizo de Hay y azul Nilo +2",
  "Rosolanc Purple & Turquoise Green +2": "Púrpura Rosolanc y verde turquesa +2",
  "Olive Yellow & Sea Green +2": "Amarillo oliva y verde mar +2",
  "Olive Buff & Cossack Green +2": "Ante oliva y verde cosaco +2"
};
function paletteTitle(title, language = 'en') {
  if (!title) return '';
  const original = String(title);
  if (language !== 'es') return original;
  return PALETTE_TITLES_ES[original] || original;
}

function createHarmony(hex, kind) {
  const [h,s,l]=hexToHsl(hex);
  const shifts = kind==='complementary' ? [0,180] : kind==='triadic' ? [0,120,240] : [-30,0,30];
  return shifts.map(shift=>hslToHex((h+shift+360)%360,Math.max(28,s),Math.min(78,Math.max(24,l))));
}

const translations = { es: {
"Back to Discover": "Volver a Discover",
"THE COLOR ARCHIVE · {selected.color_count} COLORS": "EL ARCHIVO DEL COLOR · {selected.color_count} COLORES",
"Saved to MY IRO": "Guardado en MY IRO",
"Save to MY IRO": "Guardar en MY IRO",
"View source ↗": "Ver fuente ↗",
"DISCOVER · EXPLORE · CREATE": "DESCUBRE · EXPLORA · CREA",
"A world": "Un mundo",
"of color.": "de color.",
"An atlas of color relationships, moods and possibilities.": "Un atlas de relaciones cromáticas, atmósferas y posibilidades.",
"THE ARCHIVE": "EL ARCHIVO",
"Color combinations": "Combinaciones de color",
"Search colors, names or moods…": "Buscar colores, nombres o estilos…",
"Clear search": "Borrar búsqueda",
"All": "Todos",
"Two colors": "Dos colores",
"Three colors": "Tres colores",
"Four colors": "Cuatro colores",
"Loading the color archive…": "Cargando el archivo de color…",
"No combinations found. Try another search.": "No se han encontrado combinaciones. Prueba otra búsqueda.",
"Find the": "Encuentra el",
"exact color.": "color exacto.",
"Bring a photograph into IRO. Discover its palette and inspect any point in the image.": "Añade una fotografía a IRO. Descubre su paleta e identifica cualquier punto de la imagen.",
"Choose a photograph": "Elegir una fotografía",
"Use a JPG, PNG or photograph from your device. Your image is processed in this browser.": "Utiliza una imagen JPG, PNG o una fotografía de tu dispositivo. La imagen se procesa en este navegador.",
"Uploaded photograph for color identification": "Fotografía cargada para identificar colores",
"Tap or click anywhere on the photograph to identify that color.": "Pulsa o haz clic en cualquier punto de la fotografía para identificar ese color.",
"SELECTED COLOR": "COLOR SELECCIONADO",
"Copy HEX": "Copiar HEX",
"IMAGE ANALYSIS": "ANÁLISIS DE IMAGEN",
"Dominant colors": "Colores dominantes",
"Use palette in CREATE": "Usar la paleta en CREATE",
"Remove photograph": "Eliminar fotografía",
"Your image will become a color map.": "Tu imagen se convertirá en un mapa de color.",
"Color,": "El color,",
"lived in.": "en tu vida.",
"Take a palette beyond the screen. Dress, shape a room or create a visual direction.": "Lleva una paleta más allá de la pantalla. Viste, diseña un espacio o crea una dirección visual.",
"Compose a look": "Compón un conjunto",
"A color study for an everyday outfit": "Un estudio de color para un conjunto diario",
"LOOK NAME": "NOMBRE DEL CONJUNTO",
"TYPE": "TIPO",
"Save look to MY IRO": "Guardar conjunto en MY IRO",
"YOUR WARDROBE": "TU ARMARIO",
"Saved looks": "Conjuntos guardados",
"Your saved looks will appear here.": "Tus conjuntos guardados aparecerán aquí.",
"Shape a room": "Diseña un espacio",
"A simple color composition for a room. Adjust each surface below.": "Una composición de color para una estancia. Ajusta cada superficie a continuación.",
"PROJECT NAME": "NOMBRE DEL PROYECTO",
"ATMOSPHERE": "ATMÓSFERA",
"Use the three colors as a starting point: dominant surface, main furniture and small accents.": "Utiliza los tres colores como punto de partida: superficie dominante, mueble principal y pequeños acentos.",
"Frame an idea": "Da forma a una idea",
"TITLE": "TÍTULO",
"A study in color": "Un estudio de color",
"A simple art direction board for photography, graphic design or a personal project.": "Un panel de dirección artística para fotografía, diseño gráfico o un proyecto personal.",
"Make": "Crea",
"your color.": "tu color.",
"A space to compose, adjust and keep color relationships that feel like yours.": "Un espacio para componer, ajustar y guardar relaciones cromáticas que sientas tuyas.",
"YOUR CANVAS": "TU LIENZO",
"Build a palette": "Crea una paleta",
"PALETTE NAME": "NOMBRE DE LA PALETA",
"Name your palette": "Pon nombre a tu paleta",
"FIND A HARMONY": "ENCUENTRA UNA ARMONÍA",
"Analogous": "Análoga",
"Complementary": "Complementaria",
"Triadic": "Triádica",
"Harmonies are generated from your first color. You can edit every tone afterwards.": "Las armonías se generan a partir de tu primer color. Después puedes editar cada tono.",
"YOUR COLLECTION": "TU COLECCIÓN",
"Saved creations": "Creaciones guardadas",
"Your color studies will appear here when you save them.": "Tus estudios de color aparecerán aquí cuando los guardes.",
"Delete saved palette": "Eliminar paleta guardada",
"Your own": "Tu propia",
"color story.": "historia de color.",
"A personal archive of palettes, ideas and combinations worth keeping.": "Un archivo personal de paletas, ideas y combinaciones que merece la pena conservar.",
"FAVORITES": "FAVORITOS",
"CREATIONS": "CREACIONES",
"LOOKS": "CONJUNTOS",
"MY PALETTES": "MIS PALETAS",
"A PLACE TO KEEP WHAT YOU LOVE": "UN LUGAR PARA GUARDAR LO QUE TE GUSTA",
"Start collecting.": "Empieza a coleccionar.",
"Open any combination in DISCOVER and save it here with the heart.": "Abre cualquier combinación en DISCOVER y guárdala aquí con el corazón.",
"Explore the archive": "Explorar el archivo",
"YOUR PERSONAL COLOR LAB": "TU LABORATORIO DE COLOR",
"Nothing saved yet.": "Todavía no hay nada guardado.",
"Create a palette in CREATE and save it to build your collection.": "Crea una paleta en CREATE y guárdala para construir tu colección.",
"Open CREATE": "Abrir CREATE",
"YOUR DIGITAL CLOSET": "TU ARMARIO DIGITAL",
"Your looks live here.": "Tus conjuntos estarán aquí.",
"Save an outfit in APPLY · WARDROBE to see it in this collection.": "Guarda un conjunto en APPLY · WARDROBE para verlo en esta colección.",
"Open WARDROBE": "Abrir WARDROBE",
"Esta sección formará parte de tu espacio de color. Estamos construyendo IRO paso a paso.": "Esta sección formará parte de tu espacio de color. Estamos construyendo IRO paso a paso.",
"Volver a Discover": "Volver a Discover",
"Archive": "Archivo",
"Back to the archive": "Volver al archivo",
"No se han configurado las variables de conexión.": "No se han configurado las variables de conexión.",
"Outfit": "Conjunto",
"Work": "Trabajo",
"Weekend": "Fin de semana",
"Occasion": "Ocasión",
"Calm": "Serena",
"Balanced": "Equilibrada",
"Expressive": "Expresiva",
"SHOES": "ZAPATOS",
"TROUSERS": "PANTALONES",
"TOP": "PARTE SUPERIOR",
"WALL": "PARED",
"SOFA / LARGE PIECE": "SOFÁ / PIEZA PRINCIPAL",
"ACCENTS": "ACENTOS",
"COLOR AS A LANGUAGE": "EL COLOR COMO LENGUAJE",
"COLOR 01": "COLOR 01",
"COLOR 02": "COLOR 02",
"COLOR 03": "COLOR 03",
"Color": "Color",
"Remove color": "Eliminar color",
"+ Add a color": "＋ Añadir un color",
"Delete favorite": "Eliminar favorito",
"Remove favorite": "Eliminar favorito",
"Your color archive": "Tu archivo de color",
"Color scanner": "Escáner de color",
"Colors": "Colores",
"Saved": "Guardado",
"palettes": "paletas",
"colors": "colores",
"saved": "guardados",
"← Volver a Discover": "← Volver a Discover",
"ERA": "ÉPOCA",
"MOOD": "ESTILO",
"HUE": "TONO",
"Connection:": "Conexión:",
"colors": "colores",
"COLORS": "COLORES",
"IDENTIFY · COLOR SCANNER": "IDENTIFY · ESCÁNER DE COLOR",
"APPLY · COLOR IN REAL LIFE": "APPLY · EL COLOR EN LA VIDA REAL",
"WARDROBE · YOUR DIGITAL CLOSET": "ARMARIO · TU ARMARIO DIGITAL",
"INTERIORS · SPACES IN COLOR": "INTERIORES · ESPACIOS EN COLOR",
"INSPIRATION · VISUAL DIRECTION": "INSPIRACIÓN · DIRECCIÓN VISUAL",
"CREATE · COLOR LABORATORY": "CREATE · LABORATORIO DE COLOR",
"MY IRO · YOUR COLOR COLLECTION": "MY IRO · TU COLECCIÓN DE COLOR",
"YOUR DIGITAL CLOSET": "TU ARMARIO DIGITAL",
"SAVED": "GUARDADOS",
"WALL": "PARED",
"SOFA / LARGE PIECE": "SOFÁ / PIEZA PRINCIPAL",
"ACCENTS": "ACENTOS",
"SHOES": "ZAPATOS",
"TROUSERS": "PANTALONES",
"TOP": "PARTE SUPERIOR",
"Wardrobe": "Armario",
"Interiors": "Interiores",
"Inspiration": "Inspiración",
"Color": "Color",
"COLOR": "COLOR",
"Shoes": "Zapatos",
"This section is part of your color space. We are building IRO step by step.": "Esta sección forma parte de tu espacio de color. Estamos construyendo IRO paso a paso.",
"Back to Discover": "Volver a Discover",
"MY PALETTES": "MIS PALETAS",
"Outfit": "Conjunto",
"Work": "Trabajo",
"Weekend": "Fin de semana",
"Occasion": "Ocasión",
"Calm": "Serena",
"Balanced": "Equilibrada",
"Expressive": "Expresiva",
"MY CREATION": "MI CREACIÓN",
"IRO / COLOR STUDY": "IRO / ESTUDIO DE COLOR",
"VOL. 01": "VOL. 01",
"COLOR STUDY": "ESTUDIO DE COLOR",
"Color family": "Familia cromática",
"Red": "Rojo",
"Orange": "Naranja",
"Yellow": "Amarillo",
"Green": "Verde",
"Blue": "Azul",
"Purple": "Morado",
"Pink": "Rosa",
"Brown": "Marrón",
"Gray": "Gris",
"Grey": "Gris",
"Neutral": "Neutro",
"Warm": "Cálido",
"Cool": "Frío",
"Multicolor": "Multicolor"
} };

function App() {
  const [language, setLanguage] = React.useState(() => { try { return localStorage.getItem('iro-language') || 'es'; } catch { return 'es'; } });
  const t = (value) => language === 'es' ? (translations.es[value] ?? value) : value;
  React.useEffect(() => { try { localStorage.setItem('iro-language', language); } catch {} document.documentElement.lang = language; }, [language]);
  const [active,setActive] = React.useState('discover');
  const [palettes,setPalettes] = React.useState([]);
  const [loading,setLoading] = React.useState(true);
  const [error,setError] = React.useState('');
  const [count,setCount] = React.useState('all');
  const [search,setSearch] = React.useState('');
  const [selected,setSelected] = React.useState(null);
  const [mySection,setMySection] = React.useState('favorites');
  const [favorites,setFavorites] = React.useState(() => { try { return JSON.parse(localStorage.getItem('iro-favorites') || '[]'); } catch { return []; } });
  const [total,setTotal] = React.useState(0);
  const [draftName,setDraftName] = React.useState(() => language === 'es' ? 'Mi estudio de color' : 'My color study');
  const [draftColors,setDraftColors] = React.useState(['#A94F3C','#D8C6A7','#78805B']);
  const [harmony,setHarmony] = React.useState('custom');
  const [applyMode,setApplyMode] = React.useState('wardrobe');
  const [applyPalette,setApplyPalette] = React.useState(['#A94F3C','#D8C6A7','#78805B']);
  const [wardrobe,setWardrobe] = React.useState(() => { try { return JSON.parse(localStorage.getItem('iro-wardrobe') || '[]'); } catch { return []; } });
  const [garmentName,setGarmentName] = React.useState(() => language === 'es' ? 'Conjunto diario' : 'Everyday look');
  const [garmentType,setGarmentType] = React.useState('Outfit');
  const [interiorName,setInteriorName] = React.useState(() => language === 'es' ? 'Estudio de salón' : 'Living room study');
  const [interiorStyle,setInteriorStyle] = React.useState('Balanced');
  const [inspirationTitle,setInspirationTitle] = React.useState(() => language === 'es' ? 'Un estudio de color' : 'A study in color');
  // Keep only untouched starter names in sync with the selected language.
  const previousLanguage = React.useRef(language);
  React.useEffect(() => {
    const previous = previousLanguage.current;
    if (previous === language) return;
    const defaults = {
      draftName: { es: 'Mi estudio de color', en: 'My color study' },
      garmentName: { es: 'Conjunto diario', en: 'Everyday look' },
      interiorName: { es: 'Estudio de salón', en: 'Living room study' },
      inspirationTitle: { es: 'Un estudio de color', en: 'A study in color' }
    };
    if (draftName === defaults.draftName[previous]) setDraftName(defaults.draftName[language]);
    if (garmentName === defaults.garmentName[previous]) setGarmentName(defaults.garmentName[language]);
    if (interiorName === defaults.interiorName[previous]) setInteriorName(defaults.interiorName[language]);
    if (inspirationTitle === defaults.inspirationTitle[previous]) setInspirationTitle(defaults.inspirationTitle[language]);
    previousLanguage.current = language;
  }, [language, draftName, garmentName, interiorName, inspirationTitle]);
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
      if (!supabase) { setError(t('No se han configurado las variables de conexión.')); setLoading(false); return; }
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

  const filtered = palettes.filter(p => [p.title, paletteTitle(p.title, language), p.title_ja,p.summary,p.dominant_hue,p.moods,p.color_1,p.color_2,p.color_3,p.color_4].filter(Boolean).join(' ').toLowerCase().includes(search.toLowerCase()));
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
    const item={id:Date.now(),name:draftName.trim()||(language==='es'?'Paleta sin título':'Untitled palette'),colors:draftColors,createdAt:new Date().toISOString()};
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
    const item={id:Date.now(),name:garmentName.trim()||(language==='es'?'Conjunto sin título':'Untitled look'),type:garmentType,colors:applyPalette,createdAt:new Date().toISOString()};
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

  return <div className="app-shell">
    <header className="topbar">
      <button className="brand-lockup" onClick={()=>{setActive('discover');setSelected(null)}} aria-label={language==='es'?'IRO — El arte del color, inicio':'IRO — The Art of Color, home'}>
        <span className="brand-type">IRO<span className="brand-kanji">色</span></span>
        <svg className="brand-symbol" viewBox="0 0 64 30" aria-hidden="true">
          <circle cx="25" cy="15" r="13" fill="#D8C6A7"/>
          <circle cx="39" cy="15" r="13" fill="#A94F3C"/>
        </svg>
        <span className="brand-descriptor">THE ART OF COLOR</span>
      </button>
      <div className="language-switch" role="group" aria-label={language==='es'?'Idioma':'Language'}>
        <button type="button" className={language==='es'?'active':''} aria-pressed={language==='es'} onClick={()=>setLanguage('es')}>ES</button>
        <span aria-hidden="true">/</span>
        <button type="button" className={language==='en'?'active':''} aria-pressed={language==='en'} onClick={()=>setLanguage('en')}>EN</button>
      </div>
      <button className="top-action" aria-label={t('Back to the archive')} onClick={()=>{setActive('discover');setSelected(null)}}>{t('Archive')}</button>
    </header>

    <main className="main-content">
      {active === 'discover' && <>
        {selected ? <section className="detail-view">
          <button className="back-link" onClick={()=>setSelected(null)}>{t('Back to Discover')}</button>
          <p className="eyebrow">{language==='es' ? `EL ARCHIVO DEL COLOR · ${selected.color_count} COLORES` : `THE COLOR ARCHIVE · ${selected.color_count} COLORS`}</p>
          <h1 className="detail-title">{paletteTitle(selected.title, language)}</h1>
          {selected.title_ja && <p className="japanese">{selected.title_ja}</p>}
          <button className={`favorite-toggle ${favorites.some(item=>item.slug===selected.slug)?'is-saved':''}`} onClick={()=>toggleFavorite(selected)}>
            <span>{favorites.some(item=>item.slug===selected.slug)?'♥':'♡'}</span>
            {favorites.some(item=>item.slug===selected.slug)?t('Saved to MY IRO'):t('Save to MY IRO')}
          </button>
          <div className="detail-swatches">{swatches(selected).map((hex,i)=><div key={i} style={{background:hex}}><span>{hex}</span></div>)}</div>
          <p className="detail-summary">{selected.summary}</p>
          <div className="detail-meta"><span>{t("ERA")}</span><strong>{selected.era || '—'}</strong><span>{t("MOOD")}</span><strong>{(selected.moods || '—').replaceAll('|',' · ')}</strong><span>{t("HUE")}</span><strong>{selected.dominant_hue || '—'}</strong></div>
          <div className="color-list">{swatches(selected).map((hex,i)=><div className="color-row" key={i}><span className="color-dot" style={{background:hex}}/><div><strong>{colorName(hex, language)}</strong><small>{language === 'es' ? (selected[`color_${i+1}_ja`] || '') : [selected[`color_${i+1}`], selected[`color_${i+1}_ja`]].filter(Boolean).join(' · ')}</small></div><code>{hex}</code></div>)}</div>
          {selected.canonical_url && <a className="source-link" href={selected.canonical_url} target="_blank" rel="noreferrer">{t('View source ↗')}</a>}
        </section> : <>
          <section className="discover-hero">
            <p className="eyebrow">{t("DISCOVER · EXPLORE · CREATE")}</p>
            <h1>{t("A world")}<br/><i>{t("of color.")}</i></h1>
            <p className="hero-copy">{t("An atlas of color relationships, moods and possibilities.")}</p>
          </section>
          <section className="archive">
            <div className="section-heading"><div><p className="eyebrow">{t("THE ARCHIVE")}</p><h2>{t("Color combinations")}</h2></div><span className="result-count">{loading ? '…' : `${total} ${t('palettes')}`}</span></div>
            <label className="searchbox"><span>⌕</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder={t("Search colors, names or moods…")}/>{search && <button onClick={()=>setSearch('')} aria-label={t("Clear search")}>×</button>}</label>
            <div className="filter-row">{[['all',t('All')],['2',t('Two colors')],['3',t('Three colors')],['4',t('Four colors')]].map(([v,l])=><button key={v} onClick={()=>setCount(v)} className={count===v?'active':''}>{l}</button>)}</div>
            {loading ? <p className="status">{t("Loading the color archive…")}</p> : error ? <p className="status error">{t('Connection:')} {error}</p> : filtered.length===0 ? <p className="status">{t("No combinations found. Try another search.")}</p> :
              <div className="palette-list">{filtered.map(p=><button className="palette-card" key={p.slug} onClick={()=>setSelected(p)}>
                <div className="palette-strip">{swatches(p).map((hex,i)=><span key={i} style={{background:hex}}/>)}</div>
                <div className="palette-card-info"><div className="palette-title-line"><h3>{paletteTitle(p.title || p.slug, language)}</h3><span>{p.color_count}C</span></div><p>{p.title_ja || ''}</p><small>{(p.dominant_hue || 'COLOR').toUpperCase()} · {(p.era || 'IRO ARCHIVE').toUpperCase()}</small></div>
                <span className="card-arrow">↗</span>
              </button>)}</div>
            }
          </section>
        </>}
      </>}
      {active === 'identify' && <section className="identify-view">
        <div className="identify-intro"><p className="eyebrow">{t("IDENTIFY · COLOR SCANNER")}</p><h1>{t("Find the")}<br/><i>{t("exact color.")}</i></h1><p className="hero-copy">{t("Bring a photograph into IRO. Discover its palette and inspect any point in the image.")}</p></div>
        <div className="identify-upload">
          <label className="upload-button"><span>＋</span> {t("Choose a photograph")}<input type="file" accept="image/*" onChange={handleIdentifyFile}/></label>
          <p className="helper-copy">{t("Use a JPG, PNG or photograph from your device. Your image is processed in this browser.")}</p>
        </div>
        {identifyImage ? <>
          <div className="identify-photo-wrap">
            <img className="identify-photo" src={identifyImage} alt={t("Uploaded photograph for color identification")} onLoad={analyzeImage} onClick={pickImageColor}/>
            <p className="photo-hint">{t("Tap or click anywhere on the photograph to identify that color.")}</p>
          </div>
          <div className="picked-color-panel"><div className="picked-preview" style={{background:pickedColor}}/><div className="picked-meta"><span className="eyebrow">{t("SELECTED COLOR")}</span><strong>{colorName(pickedColor, language)}</strong><small>{pickedColor} · RGB {pickedColor.match(/[A-Fa-f0-9]{2}/g)?.map(v=>parseInt(v,16)).join(', ')}</small></div><button onClick={()=>{navigator.clipboard?.writeText(pickedColor)}}>{t("Copy HEX")}</button></div>
          <div className="identified-palette"><div className="section-heading"><div><p className="eyebrow">{t("IMAGE ANALYSIS")}</p><h2>{t("Dominant colors")}</h2></div><span className="result-count">{identifyColors.length} {t('COLORS')}</span></div>
            <div className="identified-swatches">{identifyColors.map((hex,i)=><button key={hex} onClick={()=>setPickedColor(hex)} title={language==='es'?`Seleccionar ${hex}`:`Select ${hex}`} style={{background:hex}}><span><b>{colorName(hex, language)}</b><small>{hex}</small></span></button>)}</div>
            <button className="save-palette" onClick={useIdentifiedPalette} disabled={!identifyColors.length}>{t("Use palette in CREATE")} <span>↗</span></button>
          </div>
          <button className="text-action" onClick={()=>{URL.revokeObjectURL(identifyImage);setIdentifyImage('');setIdentifyColors([]);setIdentifyFileName('')}}>{t("Remove photograph")}</button>
        </> : <div className="identify-empty"><div className="scan-frame"><span/><i/><b/><em/></div><p>{t("Your image will become a color map.")}</p></div>}
      </section>}
      {active === 'apply' && <section className="apply-view">
        <div className="apply-intro"><p className="eyebrow">{t("APPLY · COLOR IN REAL LIFE")}</p><h1>{t("Color,")}<br/><i>{t("lived in.")}</i></h1><p className="hero-copy">{t("Take a palette beyond the screen. Dress, shape a room or create a visual direction.")}</p></div>
        <div className="apply-tabs">
          <button className={applyMode==='wardrobe'?'selected':''} onClick={()=>setApplyMode('wardrobe')}><span>01</span> {t('Wardrobe')}</button>
          <button className={applyMode==='interiors'?'selected':''} onClick={()=>setApplyMode('interiors')}><span>02</span> {t('Interiors')}</button>
          <button className={applyMode==='inspiration'?'selected':''} onClick={()=>setApplyMode('inspiration')}><span>03</span> {t('Inspiration')}</button>
        </div>
        <div className="apply-workspace">
          {applyMode==='wardrobe' && <>
            <p className="eyebrow">{t("WARDROBE · YOUR DIGITAL CLOSET")}</p><h2>{t("Compose a look")}</h2>
            <div className="wardrobe-figure">
              <div className="wardrobe-top" style={{background:applyPalette[2]}}/>
              <div className="wardrobe-trousers" style={{background:applyPalette[1]}}/>
              <div className="wardrobe-shoes" style={{color:applyPalette[0]}} aria-label={t('Shoes')}>
                <svg viewBox="0 0 150 42" role="img" aria-hidden="true">
                  <path d="M8 24c8-1 16-6 22-15l8 2c5 8 12 12 22 14l10 2c5 1 8 4 8 8v2H8c-5 0-7-2-7-6 0-4 2-6 7-7Z" fill="currentColor"/>
                  <path d="M81 24c8-1 16-6 22-15l8 2c5 8 12 12 22 14l10 2c5 1 8 4 8 8v2H81c-5 0-7-2-7-6 0-4 2-6 7-7Z" fill="currentColor"/>
                  <path d="M27 21l8 2m-3-7 8 7m53-2 8 2m-3-7 8 7" fill="none" stroke="#F1EBDD" strokeWidth="1.8" strokeLinecap="round" opacity=".8"/>
                  <path d="M7 34h66m2 0h66" fill="none" stroke="#51483E" strokeWidth="1.2" opacity=".28"/>
                </svg>
              </div>
            </div>
            <p className="wardrobe-caption">{t("A color study for an everyday outfit")}</p>
            <div className="apply-color-controls">{applyPalette.map((hex,i)=><label key={i}><span>{t(['SHOES','TROUSERS','TOP'][i])}</span><input type="color" value={hex} onChange={e=>setApplyPalette(c=>c.map((v,j)=>j===i?e.target.value.toUpperCase():v))}/><code>{hex}</code><small className="color-name">{colorName(hex, language)}</small></label>)}</div>
            <label className="field-label">{t("LOOK NAME")}</label><input className="name-input" value={garmentName} onChange={e=>setGarmentName(e.target.value)}/>
            <label className="field-label">{t("TYPE")}</label><div className="choice-row">{['Outfit','Work','Weekend','Occasion'].map(v=><button className={garmentType===v?'active':''} onClick={()=>setGarmentType(v)} key={v}>{t(v)}</button>)}</div>
            <button className="save-palette" onClick={saveWardrobe}>{t('Save look to MY IRO')} <span>↗</span></button>
            <div className="saved-section"><div className="section-heading"><div><p className="eyebrow">{t("YOUR WARDROBE")}</p><h2>{t("Saved looks")}</h2></div><span className="result-count">{wardrobe.length} {t('SAVED')}</span></div>
              {wardrobe.length===0?<p className="empty-note">{t("Your saved looks will appear here.")}</p>:<div className="saved-list">{wardrobe.map(item=><article className="saved-card" key={item.id}><div className="saved-strip">{item.colors.map((c,i)=><span key={i} style={{background:c}}/>)}</div><div className="saved-info"><strong>{item.name}</strong><small>{item.type} · {item.colors.length} {t('colors')}</small></div><button onClick={()=>deleteWardrobe(item.id)}>×</button></article>)}</div>}
            </div>
          </>}
          {applyMode==='interiors' && <>
            <p className="eyebrow">{t("INTERIORS · SPACES IN COLOR")}</p><h2>{t("Shape a room")}</h2>
            <div className="room-scene" style={{'--wall':applyPalette[0],'--sofa':applyPalette[1],'--accent':applyPalette[2]}}>
              <div className="room-wall"><div className="room-art"><span/></div><div className="room-window"/></div>
              <div className="room-floor"/><div className="room-sofa"><i/><b/></div><div className="room-plant"><i/><b/></div><div className="room-rug"/>
            </div>
            <p className="wardrobe-caption">{t("A simple color composition for a room. Adjust each surface below.")}</p>
            <label className="field-label">{t("PROJECT NAME")}</label><input className="name-input" value={interiorName} onChange={e=>setInteriorName(e.target.value)}/>
            <div className="apply-color-controls">{applyPalette.map((hex,i)=><label key={i}><span>{t(['WALL','SOFA / LARGE PIECE','ACCENTS'][i])}</span><input type="color" value={hex} onChange={e=>setApplyPalette(c=>c.map((v,j)=>j===i?e.target.value.toUpperCase():v))}/><code>{hex}</code><small className="color-name">{colorName(hex, language)}</small></label>)}</div>
            <label className="field-label">{t("ATMOSPHERE")}</label><div className="choice-row">{['Calm','Balanced','Expressive'].map(v=><button className={interiorStyle===v?'active':''} onClick={()=>setInteriorStyle(v)} key={v}>{t(v)}</button>)}</div>
            <p className="helper-copy">{t("Use the three colors as a starting point: dominant surface, main furniture and small accents.")}</p>
          </>}
          {applyMode==='inspiration' && <>
            <p className="eyebrow">{t("INSPIRATION · VISUAL DIRECTION")}</p><h2>{t("Frame an idea")}</h2>
            <label className="field-label">{t("TITLE")}</label><input className="name-input" value={inspirationTitle} onChange={e=>setInspirationTitle(e.target.value)}/>
            <div className="inspiration-board">
              <div className="inspiration-header"><span>{t("IRO / COLOR STUDY")}</span><span>{t("VOL. 01")}</span></div>
              <h3>{inspirationTitle || t('A study in color')}</h3>
              <div className="inspiration-shapes"><div style={{background:applyPalette[0]}}/><div style={{background:applyPalette[1]}}/><div style={{background:applyPalette[2]}}/></div>
              <div className="inspiration-footer"><span>{t("COLOR AS A LANGUAGE")}</span><span>{applyPalette.join(' · ')}</span></div>
            </div>
            <p className="wardrobe-caption">{t("A simple art direction board for photography, graphic design or a personal project.")}</p>
            <div className="apply-color-controls">{applyPalette.map((hex,i)=><label key={i}><span>{t(`COLOR 0${i+1}`)}</span><input type="color" value={hex} onChange={e=>setApplyPalette(c=>c.map((v,j)=>j===i?e.target.value.toUpperCase():v))}/><code>{hex}</code><small className="color-name">{colorName(hex, language)}</small></label>)}</div>
          </>}
        </div>
      </section>}
      {active === 'create' && <section className="create-view">
        <div className="create-intro"><p className="eyebrow">{t("CREATE · COLOR LABORATORY")}</p><h1>{t("Make")}<br/><i>{t("your color.")}</i></h1><p className="hero-copy">{t("A space to compose, adjust and keep color relationships that feel like yours.")}</p></div>
        <div className="creator-panel">
          <div className="section-heading"><div><p className="eyebrow">{t("YOUR CANVAS")}</p><h2>{t("Build a palette")}</h2></div><span className="result-count">{draftColors.length} {t('COLORS')}</span></div>
          <label className="field-label">{t("PALETTE NAME")}</label>
          <input className="name-input" value={draftName} onChange={e=>setDraftName(e.target.value)} placeholder={t("Name your palette")}/>
          <div className="create-preview">{draftColors.map((hex,i)=><div key={i} style={{background:/^#[0-9A-F]{6}$/i.test(hex)?hex:'#ddd'}}><span>{hex}</span></div>)}</div>
          <div className="editor-list">{draftColors.map((hex,i)=><div className="editor-color" key={i}>
            <span className="editor-index">0{i+1}</span>
            <input aria-label={`Color ${i+1}`} type="color" value={/^#[0-9A-F]{6}$/i.test(hex)?hex:'#A94F3C'} onChange={e=>updateDraftColor(i,e.target.value)}/>
            <input className="hex-input" aria-label={`HEX ${i+1}`} value={hex} maxLength={7} onChange={e=>updateDraftColor(i,e.target.value)} />
            <small className="color-name">{colorName(hex, language)}</small>
            <button className="remove-color" onClick={()=>setDraftColors(colors=>colors.length>2?colors.filter((_,j)=>j!==i):colors)} disabled={draftColors.length<=2} aria-label={t('Remove color')}>×</button>
          </div>)}</div>
          <button className="text-action" onClick={()=>setDraftColors(colors=>colors.length<5?[...colors,'#D9A441']:colors)} disabled={draftColors.length>=5}>{t("+ Add a color")} <span>({draftColors.length}/5)</span></button>
          <div className="harmony-block"><p className="field-label">{t("FIND A HARMONY")}</p><div className="harmony-actions">
            <button className={harmony==='analogous'?'active':''} onClick={()=>applyHarmony('analogous')}>{t("Analogous")}</button>
            <button className={harmony==='complementary'?'active':''} onClick={()=>applyHarmony('complementary')}>{t("Complementary")}</button>
            <button className={harmony==='triadic'?'active':''} onClick={()=>applyHarmony('triadic')}>{t("Triadic")}</button>
          </div><p className="helper-copy">{t("Harmonies are generated from your first color. You can edit every tone afterwards.")}</p></div>
          <button className="save-palette" onClick={saveCreation}>{t("Save to MY IRO")} <span>↗</span></button>
        </div>
        <div className="saved-section"><div className="section-heading"><div><p className="eyebrow">{t("YOUR COLLECTION")}</p><h2>{t("Saved creations")}</h2></div><span className="result-count">{savedCreations.length} {t('SAVED')}</span></div>
          {savedCreations.length===0 ? <p className="empty-note">{t("Your color studies will appear here when you save them.")}</p> :
          <div className="saved-list">{savedCreations.map(item=><article className="saved-card" key={item.id}><div className="saved-strip">{item.colors.map((hex,i)=><span key={i} style={{background:hex}}/>)}</div><div className="saved-info"><strong>{item.name}</strong><small>{item.colors.length} {t('colors')} · {new Date(item.createdAt).toLocaleDateString()}</small></div><button onClick={()=>deleteCreation(item.id)} aria-label={t("Delete saved palette")}>×</button></article>)}</div>}
        </div>
      </section>}
      {active === 'myiro' && <section className="myiro-view">
        <div className="myiro-intro"><p className="eyebrow">{t("MY IRO · YOUR COLOR COLLECTION")}</p><h1>{t("Your own")}<br/><i>{t("color story.")}</i></h1><p className="hero-copy">{t("A personal archive of palettes, ideas and combinations worth keeping.")}</p></div>
        <div className="myiro-summary">
          <div><strong>{favorites.length}</strong><span>{t("FAVORITES")}</span></div>
          <div><strong>{savedCreations.length}</strong><span>{t("CREATIONS")}</span></div>
          <div><strong>{wardrobe.length}</strong><span>{t("LOOKS")}</span></div>
        </div>
        <div className="myiro-tabs">
          <button className={mySection==='favorites'?'selected':''} onClick={()=>setMySection('favorites')}>{t("FAVORITES")} <span>{favorites.length}</span></button>
          <button className={mySection==='creations'?'selected':''} onClick={()=>setMySection('creations')}>{t('MY PALETTES')} <span>{savedCreations.length}</span></button>
          <button className={mySection==='looks'?'selected':''} onClick={()=>setMySection('looks')}>{t('Wardrobe')} <span>{wardrobe.length}</span></button>
        </div>
        {mySection==='favorites' && <div className="myiro-content">
          {favorites.length===0 ? <div className="myiro-empty"><p className="eyebrow">{t("A PLACE TO KEEP WHAT YOU LOVE")}</p><h2>{t("Start collecting.")}</h2><p>{t("Open any combination in DISCOVER and save it here with the heart.")}</p><button className="save-palette" onClick={()=>setActive('discover')}>{t("Explore the archive")} <span>↗</span></button></div> :
          <div className="myiro-palette-list">{favorites.map(p=><article className="myiro-palette" key={p.slug}>
            <button className="myiro-palette-open" onClick={()=>openPalette(p)}><div className="myiro-palette-strip">{swatches(p).map((hex,i)=><span key={i} style={{background:hex}}/>)}</div><div><strong>{paletteTitle(p.title || p.slug, language)}</strong><small>{p.color_count} {t('colors')} · {(p.era||'IRO ARCHIVE').toUpperCase()}</small></div></button>
            <button className="myiro-remove" onClick={()=>toggleFavorite(p)} aria-label={t('Remove favorite')}>×</button>
          </article>)}</div>}
        </div>}
        {mySection==='creations' && <div className="myiro-content">
          {savedCreations.length===0 ? <div className="myiro-empty"><p className="eyebrow">{t("YOUR PERSONAL COLOR LAB")}</p><h2>{t("Nothing saved yet.")}</h2><p>{t("Create a palette in CREATE and save it to build your collection.")}</p><button className="save-palette" onClick={()=>setActive('create')}>{t("Open CREATE")} <span>↗</span></button></div> :
          <div className="myiro-palette-list">{savedCreations.map(item=><article className="myiro-palette" key={item.id}><div className="myiro-palette-strip">{item.colors.map((hex,i)=><span key={i} style={{background:hex}}/>)}</div><div className="myiro-palette-label"><strong>{item.name}</strong><small>{item.colors.length} {t('colors')} · {t('MY CREATION')}</small></div></article>)}</div>}
        </div>}
        {mySection==='looks' && <div className="myiro-content">
          {wardrobe.length===0 ? <div className="myiro-empty"><p className="eyebrow">{t("YOUR DIGITAL CLOSET")}</p><h2>{t("Your looks live here.")}</h2><p>{t("Save an outfit in APPLY · WARDROBE to see it in this collection.")}</p><button className="save-palette" onClick={()=>{setActive('apply');setApplyMode('wardrobe')}}>{t("Open WARDROBE")} <span>↗</span></button></div> :
          <div className="myiro-palette-list">{wardrobe.map(item=><article className="myiro-palette" key={item.id}><div className="myiro-palette-strip">{item.colors.map((hex,i)=><span key={i} style={{background:hex}}/>)}</div><div className="myiro-palette-label"><strong>{item.name}</strong><small>{item.type} · {item.colors.length} {t('colors')}</small></div></article>)}</div>}
        </div>}
      </section>}
      {active !== 'discover' && active !== 'create' && active !== 'apply' && active !== 'identify' && active !== 'myiro' && <section className="coming-soon"><p className="eyebrow">{currentTab?.[1]}</p><Mark type={active}/><h1>{currentTab?.[2]}</h1><p>{t('This section is part of your color space. We are building IRO step by step.')}</p><button onClick={()=>setActive('discover')}>{t('Back to Discover')}</button></section>}
    </main>

    <nav className="bottom-nav" aria-label={language==='es'?'Navegación principal':'Main navigation'}>
      {tabs.map(([id,label])=><button key={id} className={active===id?'selected':''} onClick={()=>{setActive(id);setSelected(null)}} aria-label={language==='es'?({DISCOVER:'Descubrir',CREATE:'Crear',APPLY:'Aplicar',IDENTIFY:'Identificar','MY IRO':'Mi espacio'}[label]||label):label}>
        <Mark type={id}/><span>{label}</span>
      </button>)}
    </nav>
  </div>;
}
createRoot(document.getElementById('root')).render(<App/>);
