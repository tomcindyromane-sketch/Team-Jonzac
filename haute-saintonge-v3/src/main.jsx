import React, {useMemo, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {motion, AnimatePresence} from 'framer-motion';
import {Coffee, Dice5, Gift, Newspaper, Trophy, Shield, HeartPulse, Lock, PiggyBank, Hourglass, Users, Sparkles, MapPinned, Home, Star} from 'lucide-react';
import './style.css';

const towns = [
  {id:'pons', name:'Pons', emoji:'🏰', x:50, y:12, lore:'Marché médiéval et défis d’équipe'},
  {id:'archiac', name:'Archiac', emoji:'🍇', x:17, y:39, lore:'Vignes, épargne et projets d’avenir'},
  {id:'jonzac', name:'Jonzac', emoji:'💧', x:80, y:41, lore:'Thermes, santé et prévoyance'},
  {id:'montguyon', name:'Montguyon', emoji:'🚜', x:25, y:77, lore:'Challenge, entraide et tracteurs improbables'},
  {id:'montendre', name:'Montendre', emoji:'🌲', x:73, y:75, lore:'Forêt, surprises et événements'}
];

const players = [
  ['Julie','🦊','#ff6b6b',0], ['Cindy','🦋','#4dabf7',2], ['Sophie','🐝','#ffd43b',1], ['Marie','🦉','#9775fa',4], ['Élodie','🐨','#63e6be',3],
  ['Nathalie','🐼','#f06595',0], ['Amandine','🐸','#94d82d',2], ['Caroline','🦄','#ffa94d',1], ['Isabelle','🐬','#22b8cf',4], ['Thomas','🐌','#e9ecef',3]
].map((p,i)=>({id:i,name:p[0],avatar:p[1],color:p[2],pos:p[3],title:['Gardienne de la Santé','Baronne du Pineau','Sentinelle GBH','Architecte Retraite','Visionnaire Épargne'][p[3]], cards: 8+i}));

const cards = [
  {cat:'Épargne', icon:'🍇', title:'Visionnaire de l’Épargne', text:'Tu transformes un projet client en avenir concret.', rarity:'Épique', pts:12, gradient:'grape'},
  {cat:'Retraite', icon:'⏳', title:'Architecte du Temps', text:'Tu rends demain moins flou et beaucoup moins stressant.', rarity:'Rare', pts:10, gradient:'gold'},
  {cat:'Prévoyance', icon:'🛡️', title:'Gardien Invisible', text:'Tu protèges avant même que le besoin existe.', rarity:'Épique', pts:12, gradient:'shield'},
  {cat:'Santé', icon:'❤️', title:'Ange du Quotidien', text:'Tu trouves la solution qui rassure sans faire un roman.', rarity:'Rare', pts:10, gradient:'heart'},
  {cat:'GBH', icon:'🔐', title:'Sentinelle Nocturne', text:'Pendant que tout le monde dort, la maison reste tranquille.', rarity:'Rare', pts:10, gradient:'night'},
  {cat:'Entraide', icon:'🤝', title:'Sauvetage de Dossier', text:'Tu as débloqué une situation sans demander de médaille.', rarity:'Commune', pts:6, gradient:'team'},
  {cat:'Humour', icon:'☕', title:'Café d’Or', text:'Tu as rendu la matinée plus supportable. C’est déjà énorme.', rarity:'Commune', pts:5, gradient:'coffee'},
  {cat:'Haute-Saintonge', icon:'🐌', title:'Cagouille Turbo', text:'Avance lentement, mais avance toujours. Sauf devant l’imprimante.', rarity:'Légendaire', pts:18, gradient:'legend'}
];

const missions = ['Faire sourire un collègue avant 10h30','Offrir une carte Merci avec un vrai message','Partager une astuce métier utile','Féliciter une réussite Épargne/Retraite/Santé/GBH','Trouver une bonne nouvelle à mettre dans la gazette'];

function randomDice(){ return Math.floor(Math.random()*6)+1; }

function App(){
  const [me,setMe]=useState(players[1]);
  const [all,setAll]=useState(players);
  const [dice,setDice]=useState(null);
  const [draw,setDraw]=useState(cards.slice(0,3));
  const [feed,setFeed]=useState(['Bienvenue dans la V3 : la Haute-Saintonge commence à se reconstruire.','Le Café de Pons est ouvert : première tournée de cartes disponible.']);
  const [burst,setBurst]=useState(false);
  const mission = useMemo(()=>missions[new Date().getDate()%missions.length],[]);
  const gauges = {team:78,dev:64,mood:86};
  function roll(){
    const d=randomDice(); setDice(d); setBurst(true); setTimeout(()=>setBurst(false),1400);
    setAll(prev=>prev.map(p=>p.id===me.id?{...p,pos:(p.pos+d)%towns.length,cards:p.cards+1}:p));
    const newPos=(me.pos+d)%towns.length; const updated={...me,pos:newPos,cards:me.cards+1}; setMe(updated);
    setDraw([...cards].sort(()=>Math.random()-.5).slice(0,3));
    setFeed(prev=>[`🎲 ${me.name} fait ${d} et rejoint ${towns[newPos].name}. Une nouvelle carte apparaît dans son album.`,...prev].slice(0,6));
  }
  return <div className="app">
    <div className="aurora a1"/><div className="aurora a2"/><div className="aurora a3"/>
    <header className="hero">
      <div><span className="pill"><Sparkles size={16}/> V3 premium démo</span><h1>Les Chroniques de Haute-Saintonge</h1><p>Un rituel café de 3 minutes : lancer, avancer, offrir une carte, construire le territoire ensemble.</p></div>
      <div className="profile"><div className="bigAvatar">{me.avatar}</div><div><b>{me.name}</b><span>{me.title}</span><small>📍 {towns[me.pos].name}</small></div></div>
    </header>

    <main className="grid">
      <section className="panel morning">
        <h2><Coffee/> Café du matin</h2>
        <p className="mission">🎯 {mission}</p>
        <button className="roll" onClick={roll}><Dice5/> Lancer le dé du jour</button>
        <AnimatePresence>{dice&&<motion.div className="dice" initial={{scale:.2,rotate:-120,opacity:0}} animate={{scale:1,rotate:0,opacity:1}} exit={{opacity:0}}>{dice}</motion.div>}</AnimatePresence>
        <div className="miniStats"><span><Gift/> 3 cartes à offrir</span><span><Trophy/> {me.cards} cartes album</span></div>
      </section>

      <section className="panel mapPanel">
        <div className="panelHead"><h2><MapPinned/> Carte vivante</h2><span>pions visibles en direct*</span></div>
        <Board players={all}/>
        <small className="hint">*Mode démo local. La structure est prête pour Supabase temps réel.</small>
      </section>

      <section className="panel cardsPanel">
        <div className="panelHead"><h2><Gift/> Cartes à offrir</h2><span>performance + reconnaissance</span></div>
        <div className="cards">{draw.map((c,i)=><Card c={c} key={c.title} delay={i}/>)}</div>
      </section>

      <section className="panel village">
        <h2><Home/> Haute-Saintonge à reconstruire</h2>
        <Gauge icon={<Users/>} label="Esprit d’équipe" value={gauges.team}/>
        <Gauge icon={<PiggyBank/>} label="Développement" value={gauges.dev}/>
        <Gauge icon={<HeartPulse/>} label="Bonne humeur" value={gauges.mood}/>
        <div className="buildings"><span>☕ Café</span><span>🍇 Vignes</span><span>🏥 Santé</span><span>🚨 Tour GBH</span><span className="locked">🎆 Festival</span></div>
      </section>

      <section className="panel gazette">
        <h2><Newspaper/> Le Petit Haute-Saintonge</h2>
        {feed.map((f,i)=><motion.p key={f+i} initial={{x:-10,opacity:0}} animate={{x:0,opacity:1}}> {f}</motion.p>)}
      </section>
    </main>
    {burst&&<div className="confetti">{Array.from({length:28}).map((_,i)=><i key={i} style={{left:`${Math.random()*100}%`,animationDelay:`${Math.random()*0.5}s`}}/> )}</div>}
  </div>
}

function Board({players}){
  return <div className="board">
    <svg className="roads" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M50 12 C35 20 22 28 17 39 C18 55 20 68 25 77 C45 86 60 86 73 75 C83 62 86 50 80 41 C70 27 60 18 50 12Z"/><path d="M17 39 C38 42 58 42 80 41"/><path d="M50 12 C54 34 52 56 73 75"/></svg>
    {towns.map(t=><div key={t.id} className="town" style={{left:`${t.x}%`,top:`${t.y}%`}}><b>{t.emoji}</b><span>{t.name}</span><small>{t.lore}</small></div>)}
    {players.map((p,idx)=>{const t=towns[p.pos]; const same=players.filter(x=>x.pos===p.pos); const offset=same.findIndex(x=>x.id===p.id); return <motion.div key={p.id} className="pawn" layout transition={{type:'spring',stiffness:90}} style={{left:`calc(${t.x}% + ${(offset-1)*18}px)`,top:`calc(${t.y}% + 48px)`,borderColor:p.color}} title={p.name}><span>{p.avatar}</span></motion.div>})}
  </div>
}
function Card({c,delay}){return <motion.div className={`card ${c.gradient}`} initial={{y:28,opacity:0,rotate:-2}} animate={{y:0,opacity:1,rotate:0}} transition={{delay:delay*.12}} whileHover={{y:-8,scale:1.02}}><div className="rarity"><Star size={14}/>{c.rarity}</div><div className="cardIcon">{c.icon}</div><h3>{c.title}</h3><p>{c.text}</p><div className="cardFoot"><span>{c.cat}</span><b>+{c.pts} prestige</b></div></motion.div>}
function Gauge({icon,label,value}){return <div className="gauge"><div>{icon}<span>{label}</span><b>{value}%</b></div><em><i style={{width:value+'%'}}/></em></div>}

createRoot(document.getElementById('root')).render(<App/>);
