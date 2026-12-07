// Current conditions from Open-Meteo, which is free and needs no API key.
// fetchConditions returns short lines for the header status, keyed by kind:
//   weather  "38°F, cloudy"
//   wind     "9 mph NW" (or "calm")
//   sun      { label: 'Sunset', text: '4:58 PM' }, or tomorrow's sunrise once
//            the sun has set
// Any of them can be missing; the whole thing is null if it can't load. at is
// when they were fetched (ms since the epoch).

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

const COMPASS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']

export function describeWeather(temperature, code) {
  if (typeof temperature !== 'number') return null
  const word = WORDS.find(([codes]) => codes.includes(code))?.[1]
  const degrees = `${Math.round(temperature)}°F`
  return word ? `${degrees}, ${word}` : degrees
}

export function describeWind(speed, direction) {
  if (typeof speed !== 'number') return null
  const mph = Math.round(speed)
  if (mph < 1) return 'calm'
  if (typeof direction !== 'number') return `${mph} mph`
  return `${mph} mph ${COMPASS[Math.round(direction / 45) % 8]}`
}

// Open-Meteo gives local times like "2026-12-06T16:58" when asked for a time
// zone, so they compare as strings and format without a Date.
function clock(local) {
  const [h, m] = local.slice(11, 16).split(':').map(Number)
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`
}

export function describeSun(now, daily) {
  const sunsets = daily?.sunset ?? []
  const sunrises = daily?.sunrise ?? []
  if (!now || !sunsets[0]) return null
  if (now < sunsets[0]) return { label: 'Sunset', text: clock(sunsets[0]) }
  if (sunrises[1]) return { label: 'Sunrise', text: clock(sunrises[1]) }
  return null
}

export async function fetchConditions([latitude, longitude], timeZone, signal) {
  const url = new URL('https://api.open-meteo.com/v1/forecast')
  url.search = new URLSearchParams({
    latitude,
    longitude,
    current: 'temperature_2m,weather_code,wind_speed_10m,wind_direction_10m',
    daily: 'sunrise,sunset',
    forecast_days: 2,
    timezone: timeZone,
    temperature_unit: 'fahrenheit',
    wind_speed_unit: 'mph',
  })
  try {
    const res = await fetch(url, { signal })
    if (!res.ok) return null
    const { current, daily } = await res.json()
    return {
      weather: describeWeather(current?.temperature_2m, current?.weather_code),
      wind: describeWind(current?.wind_speed_10m, current?.wind_direction_10m),
      sun: describeSun(current?.time, daily),
      at: Date.now(),
    }
  } catch {
    return null
  }
}
