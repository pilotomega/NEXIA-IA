import OpenAI from 'openai';
import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    if (!process.env.OPENAI_API_KEY) return NextResponse.json({ error: 'Falta configurar OPENAI_API_KEY en .env.local. Consulta el README.' }, { status: 503 });
    const body = await request.json();
    const messages = Array.isArray(body.messages) ? body.messages : [];
    if (!messages.length || messages.length > 12) return NextResponse.json({ error: 'Envía entre 1 y 12 mensajes.' }, { status: 400 });
    const safeMessages = messages.map((m: {role?: string; content?: string}) => ({
      role: m.role === 'assistant' ? 'assistant' as const : 'user' as const,
      content: String(m.content ?? '').slice(0, 6000)
    }));
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const result = await client.chat.completions.create({
      model: process.env.OPENAI_CHAT_MODEL || 'gpt-4.1-mini',
      messages: [
        { role: 'system', content: 'Eres NEXA IA, un asistente útil que responde en español claro. Ayudas a personas, profesionales y empresas. En presupuestos y cálculos, muestra supuestos y operaciones; nunca inventes precios locales ni afirmes que verificaste datos que no consultaste.' },
        ...safeMessages
      ],
      temperature: 0.7,
      max_tokens: 1000
    });
    return NextResponse.json({ reply: result.choices[0]?.message?.content || 'No pude generar una respuesta.' });
  } catch (error) {
    console.error('NEXA chat error:', error);
    return NextResponse.json({ error: 'Error al consultar el servicio de IA. Revisa tu clave y los límites de tu cuenta.' }, { status: 500 });
  }
}
