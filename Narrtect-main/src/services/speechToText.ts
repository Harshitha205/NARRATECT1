export interface TranscriptionResult {
  text: string;
  id: string;
}

const ASSEMBLY_API_BASE = 'https://api.assemblyai.com/v2';

export async function uploadAudioToAssemblyAI(audio: Blob, apiKey: string): Promise<string> {
  const response = await fetch(`${ASSEMBLY_API_BASE}/upload`, {
    method: 'POST',
    headers: {
      authorization: apiKey,
    },
    body: audio,
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Upload failed: ${response.status} ${text}`);
  }

  const data = await response.json();
  if (!data.upload_url) throw new Error('No upload_url returned from AssemblyAI');
  return data.upload_url as string;
}

export async function requestTranscription(audioUrl: string, apiKey: string): Promise<string> {
  const response = await fetch(`${ASSEMBLY_API_BASE}/transcript`, {
    method: 'POST',
    headers: {
      authorization: apiKey,
      'content-type': 'application/json',
    },
    body: JSON.stringify({ audio_url: audioUrl }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Transcription request failed: ${response.status} ${text}`);
  }

  const data = await response.json();
  if (!data.id) throw new Error('No transcription id returned');
  return data.id as string;
}

export async function pollTranscription(id: string, apiKey: string, timeoutMs = 180000): Promise<TranscriptionResult> {
  const start = Date.now();
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const response = await fetch(`${ASSEMBLY_API_BASE}/transcript/${id}`, {
      headers: { authorization: apiKey },
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Polling failed: ${response.status} ${text}`);
    }
    const data = await response.json();
    if (data.status === 'completed') {
      return { text: data.text as string, id };
    }
    if (data.status === 'error') {
      throw new Error(data.error || 'Transcription failed');
    }
    if (Date.now() - start > timeoutMs) {
      throw new Error('Transcription timed out');
    }
    await new Promise((r) => setTimeout(r, 3000));
  }
}

export async function transcribeWithAssemblyAI(audio: Blob, apiKey: string): Promise<TranscriptionResult> {
  const audioUrl = await uploadAudioToAssemblyAI(audio, apiKey);
  const id = await requestTranscription(audioUrl, apiKey);
  return pollTranscription(id, apiKey);
}


