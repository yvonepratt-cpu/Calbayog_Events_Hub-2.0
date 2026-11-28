// The server address is configured per development machine.
export async function fetchEvents(signal) {
  const base = process.env.EXPO_PUBLIC_API_URL;
  if (!base) throw new Error('Server URL not configured');
  const response = await fetch(`${base.replace(/\/$/, '')}/events`, { signal });
  if (!response.ok) throw new Error('Server returned ' + response.status);
  const data = await response.json();
  if (!Array.isArray(data)) throw new Error('Invalid event list');
  return data;
}
