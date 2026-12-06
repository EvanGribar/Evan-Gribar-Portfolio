import { expect, test } from 'vitest'
import { describeSun, describeWeather, describeWind } from './weather.js'

test('weather reads as a short line', () => {
  expect(describeWeather(37.6, 3)).toBe('38°F, cloudy')
  expect(describeWeather(70, 1234)).toBe('70°F')
  expect(describeWeather(undefined, 0)).toBe(null)
  expect(describeWind(8.6, 310)).toBe('9 mph NW')
  expect(describeWind(0.3, 90)).toBe('calm')
  const daily = { sunrise: ['2026-12-06T07:31', '2026-12-07T07:32'], sunset: ['2026-12-06T16:58', '2026-12-07T16:58'] }
  expect(describeSun('2026-12-06T12:00', daily)).toEqual({ label: 'Sunset', text: '4:58 PM' })
  expect(describeSun('2026-12-06T19:00', daily)).toEqual({ label: 'Sunrise', text: '7:32 AM' })
})
