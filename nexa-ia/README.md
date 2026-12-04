# NEXA IA — starter MVP

Primera base de una aplicación web adaptable para NEXA IA. Incluye una interfaz de inicio, chat conectado a la API de OpenAI y endpoint de generación de imágenes. Incluye un esquema SQL inicial para Supabase.

## Requisitos
- Node.js 20 o superior
- Una cuenta de OpenAI API con facturación y acceso a los modelos elegidos
- (Siguiente etapa) Proyecto Supabase

## Ejecutar localmente
1. Instala Node.js desde https://nodejs.org/
2. Descomprime el proyecto y abre una terminal dentro de la carpeta `nexa-ia`.
3. Ejecuta `npm install`.
4. Copia `.env.example` a `.env.local`.
5. Añade tu clave secreta `OPENAI_API_KEY` en `.env.local`. No la compartas ni la pongas en código del navegador.
6. Ejecuta `npm run dev`.
7. Abre http://localhost:3000.

## Configuración de IA
El chat usa `OPENAI_CHAT_MODEL` (por defecto `gpt-4.1-mini`) y las imágenes usan `OPENAI_IMAGE_MODEL` (por defecto `gpt-image-1`). Comprueba en tu cuenta de API qué modelos están disponibles y sus precios. La API se factura por separado de una suscripción de ChatGPT.

## Estado y límites de esta entrega
- Incluido: interfaz adaptable, chat API, endpoint de imagen, esquema SQL inicial.
- Pendiente antes de abrir al público: autenticación real, historial persistente, límites y rate limiting del lado servidor, protección contra abuso, panel administrativo, integración de pagos y webhooks, almacenamiento de imágenes, pruebas, privacidad, términos y despliegue.
- Los botones de ejemplo envían consultas al chat. La generación de imagen requiere clave y acceso habilitado.
- No aceptar pagos hasta implementar verificación de transacciones en servidor mediante webhook. Nunca confiar en una respuesta del navegador para asignar planes o créditos.

## Seguridad antes de producción
Añadir autenticación Supabase en cada endpoint, cuotas por usuario/IP, validación de entradas, límites diarios y alertas de gasto. Las claves privadas solo van en variables de entorno del servidor. No exponer `OPENAI_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY` ni claves privadas de pagos al navegador.
