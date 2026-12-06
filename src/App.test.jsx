import { beforeAll, expect, test, vi } from 'vitest'
import { render, screen, fireEvent, act } from '@testing-library/react'
import App from './App.jsx'
import { describeSun, describeWeather, describeWind } from './lib/weather.js'

beforeAll(() => {
  window.matchMedia = window.matchMedia || (() => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
})

test('renders the name and every section', () => {
  render(<App />)
  expect(screen.getByRole('heading', { level: 1, name: 'Evan Gribar' })).toBeInTheDocument()
  for (const label of ['Work', 'Education', 'Leadership', 'Elsewhere']) {
    expect(screen.getByRole('heading', { level: 2, name: label })).toBeInTheDocument()
  }
})

test('work rows expand to show details', () => {
  render(<App />)
  const row = screen.getByRole('button', { name: /Mystical Dream Travel/ })
  expect(row).toHaveAttribute('aria-expanded', 'false')
  fireEvent.click(row)
  expect(row).toHaveAttribute('aria-expanded', 'true')
  expect(document.getElementById(row.getAttribute('aria-controls'))).toHaveAttribute('data-open')
})

test('bio toggle reveals more about Evan', () => {
  render(<App />)
  const more = screen.getByRole('button', { name: /MIS student/ })
  fireEvent.click(more)
  expect(more).toHaveAttribute('aria-expanded', 'true')
})

test('header status shows the time and skips weather that fails to load', async () => {
  vi.useFakeTimers()
  const fetchSpy = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('offline'))
  try {
    const { container } = render(<App />)
    const showing = () => container.querySelector('.status-item[data-active]').textContent
    await act(async () => { vi.advanceTimersByTime(300) })
    expect(showing()).toMatch(/Pittsburgh, PA/)
    await act(async () => { vi.advanceTimersByTime(6000) })
    // the conditions couldn't load, so the time is the only item left
    expect(showing()).toMatch(/Pittsburgh, PA/)
    expect(container.querySelectorAll('.status-item:not([aria-hidden])')).toHaveLength(1)
  } finally {
    fetchSpy.mockRestore()
    vi.useRealTimers()
  }
})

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

test('header status cycles through time, weather, wind and sunset', async () => {
  vi.useFakeTimers()
  const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
    ok: true,
    json: async () => ({
      current: { time: '2026-12-06T16:45', temperature_2m: 37.6, weather_code: 3, wind_speed_10m: 8.6, wind_direction_10m: 310 },
      daily: { sunrise: ['2026-12-06T07:31', '2026-12-07T07:32'], sunset: ['2026-12-06T16:58', '2026-12-07T16:58'] },
    }),
  })
  try {
    const { container } = render(<App />)
    const showing = () => container.querySelector('.status-item[data-active]').textContent
    await act(async () => { vi.advanceTimersByTime(300) })
    expect(showing()).toMatch(/Pittsburgh, PA/)
    await act(async () => { vi.advanceTimersByTime(6000) })
    expect(showing()).toMatch(/38°F, cloudy/)
    await act(async () => { vi.advanceTimersByTime(3600) })
    expect(showing()).toMatch(/Wind.*9 mph NW/)
    await act(async () => { vi.advanceTimersByTime(3600) })
    expect(showing()).toMatch(/Sunset.*4:58 PM/)
    await act(async () => { vi.advanceTimersByTime(3600) })
    expect(showing()).toMatch(/Pittsburgh, PA/)
  } finally {
    fetchSpy.mockRestore()
    vi.useRealTimers()
  }
})
