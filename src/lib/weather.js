// Current weather from Open-Meteo, which is free and needs no API key.
// Returns a short line like "38°F, cloudy", or null if it can't load.

const WORDS = [
  [[0], 'clear'],
  [[1], 'mostly clear'],
  [[2], 'partly cloudy'],
  [[3], 'cloudy'],
  [[45, 48], 'foggy'],
  [[51, 53, 55, 56, 57], 'drizzle'],
  [[61, 63, 65, 66, 67, 80, 81, 82], 'rain'],
  [[71, 73, 75, 77, 85, 86], 'snow'],
  [[95, 96, 99], 'storms'],
]

export function describeWeather(temperature, code) {
  if (typeof temperature !== 'number') return null
  const word = WORDS.find(([codes]) => codes.includes(code))?.[1]
  const degrees = `${Math.round(temperature)}°F`
  return word ? `${degrees}, ${word}` : degrees
}

export async function fetchWeather([latitude, longitude], signal) {
  const url = new URL('https://api.open-meteo.com/v1/forecast')
  url.search = new URLSearchParams({
    latitude,
    longitude,
    current: 'temperature_2m,weather_code',
    temperature_unit: 'fahrenheit',
  })
  try {
    const res = await fetch(url, { signal })
    if (!res.ok) return null
    const { current } = await res.json()
    return describeWeather(current?.temperature_2m, current?.weather_code)
  } catch {
    return null
  }
}
