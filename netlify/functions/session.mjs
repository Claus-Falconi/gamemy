export default async (req) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const apiKey = Netlify.env.get('OPENAI_API_KEY');
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'На сервере не задан OPENAI_API_KEY' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const response = await fetch('https://api.openai.com/v1/realtime/client_secrets', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      expires_after: { anchor: 'created_at', seconds: 600 },
      session: {
        type: 'realtime',
        model: 'gpt-realtime-2.1',
        instructions: 'Translate all incoming speech into natural Russian. Output Russian speech only. Preserve meaning, slang, profanity and emotion. Do not answer the speaker; translate what is heard.',
        output_modalities: ['audio'],
        audio: {
          input: { turn_detection: { type: 'server_vad' } },
          output: { voice: 'marin' }
        }
      }
    })
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    return new Response(JSON.stringify({ error: data.error?.message || `OpenAI API: ${response.status}` }), {
      status: response.status,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  return new Response(JSON.stringify({
    client_secret: data.value,
    client_secret_url: 'https://api.openai.com/v1/realtime/calls'
  }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
};
