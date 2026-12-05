'use client';
import { useState } from 'react';

type Message = { role: 'user' | 'assistant'; content: string };

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: '¡Hola! Soy NEXA IA. Puedo ayudarte a crear textos, organizar ideas, preparar cotizaciones y resolver preguntas. ¿Qué necesitas hoy?' }
  ]);
  const [prompt, setPrompt] = useState('');
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const [imagePrompt, setImagePrompt] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  async function sendMessage(text = prompt) {
    const clean = text.trim();
    if (!clean || busy) return;
    const next = [...messages, { role: 'user' as const, content: clean }];
    setMessages(next); setPrompt(''); setBusy(true); setStatus('NEXA está pensando...');
    try {
      const response = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: next.slice(-12) }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'No fue posible completar la consulta.');
      setMessages([...next, { role: 'assistant', content: data.reply }]); setStatus('');
    } catch (error) { setStatus(error instanceof Error ? error.message : 'Ocurrió un error.'); }
    finally { setBusy(false); }
  }

  async function createImage() {
    if (!imagePrompt.trim() || busy) return;
    setBusy(true); setStatus('Preparando la imagen...'); setImageUrl('');
    try {
      const response = await fetch('/api/image', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: imagePrompt }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'No fue posible generar la imagen.');
      setImageUrl(data.imageUrl); setStatus('Imagen generada.');
    } catch (error) { setStatus(error instanceof Error ? error.message : 'Ocurrió un error.'); }
    finally { setBusy(false); }
  }

  return <main className="shell">
    <header className="topbar"><div className="brand"><div className="logo">✳</div><span>NEXA <span style={{color:'var(--mint)'}}>IA</span></span></div><span className="tag">● Primera versión · Beta</span></header>
    <section className="hero"><div className="symbol">äsistente Inteligente <\h3><p>pregunta,analiza,redacta y desarrolla ideas con ayuda de IA .<\p></p>r</div><h1>La inteligencia que impulsa tus ideas.</h1><p>Un espacio para conversar con IA, crear contenido y trabajar mejor. NEXA IA está diseñada para personas, profesionales y empresas.</p></section>
    <section className="grid">
      <article className="card"role=button"tabIndex=(0)stile=((cursor:¨´pointer´´))onclick=[()=document.getelementById(´workspace´)?.scrollIntoview([behavior:´smooth])] className="symbol">✧</div><h3>Asistente inteligente</h3><p>Pregunta, analiza, redacta y desarrolla ideas con ayuda de IA.</p></article>
      <article className="card"><div className="symbol">▦</div><h3>Negocios y costos</h3><p>Prepara presupuestos, cotizaciones y cálculos para tus proyectos.</p></article>
      <article className="card"><div className="symbol">◈</div><h3>Creatividad</h3><p>Genera conceptos, textos publicitarios e imágenes con IA.</p></article>
    </section>
    <section id ="workspace">
      <article className="panel"><h2>Chat inteligente</h2><p className="hint">Escribe una pregunta o utiliza uno de los ejemplos para comenzar.</p>
        <div className="chatbox" aria-live="polite">{messages.map((m,i)=><div key={i} className={`bubble ${m.role}`}>{m.content}</div>)}</div>
        <div className="composer"><textarea value={prompt} onChange={e=>setPrompt(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendMessage();}}} placeholder="Escribe tu mensaje..."/><button className="primary" onClick={()=>sendMessage()} disabled={busy}>Enviar ↑</button></div>
        <div className="toolbuttons"><button className="secondary" onClick={()=>sendMessage('Ayúdame a preparar una cotización profesional para un cliente.')}>▤ Crear cotización</button><button className="secondary" onClick={()=>sendMessage('Ayúdame a calcular costos, gastos y utilidad de un proyecto.')}>▧ Calcular costos</button><button className="secondary" onClick={()=>sendMessage('Escribe un anuncio atractivo para promocionar mi negocio.')}>✎ Crear publicidad</button><button className="secondary" onClick={()=>sendMessage('Ayúdame a estructurar un plan de negocio sencillo.')}>⌘ Plan de negocio</button></div>
        {status && <p className="status">{status}</p>}
      </article>
      <aside className="panel"><h2>Generador de imágenes</h2><p className="hint">Describe la imagen que quieres crear. Esta función requiere configurar la API.</p><textarea style={{width:'100%',minHeight:110,marginTop:14,background:'#0c1626',border:'1px solid var(--line)',borderRadius:12,padding:12,color:'var(--text)'}} value={imagePrompt} onChange={e=>setImagePrompt(e.target.value)} placeholder="Ej.: una imagen publicitaria moderna para una empresa..."/><button className="primary" style={{width:'100%',padding:13,marginTop:10}} onClick={createImage} disabled={busy}>Generar imagen</button>{imageUrl&&<img src={imageUrl} alt="Imagen generada por NEXA IA" style={{width:'100%',borderRadius:12,marginTop:14}}/>}<p className="hint" style={{marginTop:14}}>Próximos módulos: documentos descargables, cuentas de usuario, historial sincronizado, suscripciones y panel administrativo.</p></aside>
    </section>
    <footer className="footer">NEXA IA · Plataforma independiente · Versión inicial de desarrollo</footer>
  </main>;
}
