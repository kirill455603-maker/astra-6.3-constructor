// REST contract: https://ai.google.dev/gemini-api/docs/omni
const endpoint = 'https://generativelanguage.googleapis.com/v1beta/interactions'
const style =
  'Original vertical 2D hand-drawn slapstick short. Warm expressive big-eyed cartoon characters, confident ink outlines, articulated limbs, squash and stretch, painted dimensional backgrounds, cinematic lighting. Maintain the exact same cast, proportions and costumes throughout. No captions, text, brands, dialogue or narration. Synchronized cartoon foley, footsteps, reaction sounds, delicate musical stings. Show events through action and facial expressions.'
export async function generate(story, key, progress) {
  if (!key.trim()) throw Error('Введите ключ Gemini API.')
  async function request(prompt, previous) {
    const body = {
      model: 'gemini-omni-1.2-flash',
      input: prompt + '\n' + style + '\nComplete plot for context:\n' + story,
      response_format: { type: 'video', aspect_ratio: '9:16', duration: '10s' },
    }
    if (previous) {
      body.previous_interaction_id = previous
      body.generation_config = { video_config: { task: 'extend' } }
    }
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key.trim() },
      signal: AbortSignal.timeout(600000),
      body: JSON.stringify(body),
    })
    if (!response.ok)
      throw Error('Gemini API (' + response.status + '). Проверьте ключ, доступ к Omni, квоту и регион.')
    const result = await response.json()
    const video = result.steps
      ?.filter((step) => step.type === 'model_output')
      .flatMap((step) => step.content)
      .find((part) => part.type === 'video')
    if (!video?.data || !result.id)
      throw Error('Gemini не вернул видео. Проверьте доступность модели и содержание сюжета.')
    return { id: result.id, bytes: Uint8Array.from(atob(video.data), (char) => char.charCodeAt(0)) }
  }
  progress('Gemini · Завязка, 1 из 2')
  const first = await request(
    'Animate ONLY the first half of the plot. 0–3s establish the predicament, 3–4s sudden realization with a visual accent, 4–10s tracking action and a comic complication. Save the resolution for the next clip.',
  )
  progress('Gemini · Развязка, 2 из 2')
  const second = await request(
    'Extend the video by ten seconds. Continue with ONLY the second half of the plot. Cut to the new situation, show the consequences, reveal the payoff in the last four seconds and end on a strong reaction. Do not replay the setup.',
    first.id,
  )
  return [first.bytes, second.bytes]
}
