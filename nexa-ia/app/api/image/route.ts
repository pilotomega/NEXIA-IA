import OpenAI from 'openai';
import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    if (!process.env.OPENAI_API_KEY) return NextResponse.json({ error: 'Falta configurar OPENAI_API_KEY en .env.local.' }, { status: 503 });
    const body = await request.json();
    const prompt = String(body.prompt ?? '').trim();
    if (!prompt || prompt.length > 1000) return NextResponse.json({ error: 'Describe la imagen en máximo 1.000 caracteres.' }, { status: 400 });
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const result = await client.images.generate({ model: process.env.OPENAI_IMAGE_MODEL || 'gpt-image-1', prompt, size: '1024x1024' });
    const b64 = result.data?.[0]?.b64_json;
    if (!b64) return NextResponse.json({ error: 'El servicio no devolvió una imagen.' }, { status: 502 });
    return NextResponse.json({ imageUrl: `data:image/png;base64,${b64}` });
  } catch (error) {
    console.error('NEXA image error:', error);
    return NextResponse.json({ error: 'No se pudo generar la imagen. Verifica el acceso al modelo y la facturación de la API.' }, { status: 500 });
  }
}
