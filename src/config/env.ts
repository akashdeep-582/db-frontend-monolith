const getEnv = (key: string, fallback = '') => (import.meta.env[key] as string | undefined) ?? fallback

export const env = {
  apiUrl: getEnv('VITE_API_URL'),
  googleMapsApiKey: getEnv('VITE_GOOGLE_MAPS_API_KEY'),
}
