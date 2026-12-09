import { expect, test, vi } from 'vitest'
import { render, screen, fireEvent, act } from '@testing-library/react'
import Home from './Home.jsx'

test('renders the name and every section', () => {
  render(<Home />)
  expect(screen.getByRole('heading', { level: 1, name: 'Evan Gribar' })).toBeInTheDocument()
  for (const label of ['Work', 'Education', 'Projects', 'Elsewhere']) {
    expect(screen.getByRole('heading', { level: 2, name: label })).toBeInTheDocument()
  }
})

test('work rows expand to show details', () => {
  render(<Home />)
  const row = screen.getByRole('button', { name: /Mystical Dream Travel/ })
  expect(row).toHaveAttribute('aria-expanded', 'false')
  fireEvent.click(row)
  expect(row).toHaveAttribute('aria-expanded', 'true')
  expect(document.getElementById(row.getAttribute('aria-controls'))).toHaveAttribute('data-open')
})

test('closed rows keep their details in the page, findable', () => {
  render(<Home />)
  const row = screen.getByRole('button', { name: /Mystical Dream Travel/ })
  const panel = document.getElementById(row.getAttribute('aria-controls'))
  expect(panel).toHaveTextContent(/website modernization/)
  expect(panel).toHaveAttribute('hidden', 'until-found')
})

test('the copy button says what it copies', () => {
  render(<Home />)
  expect(screen.getByRole('button', { name: 'Copy email address' })).toBeInTheDocument()
})

test('bio toggle reveals more about Evan', () => {
  render(<Home />)
  const more = screen.getByRole('button', { name: /information systems student/ })
  fireEvent.click(more)
  expect(more).toHaveAttribute('aria-expanded', 'true')
})

test('header status shows the time and skips weather that fails to load', async () => {
  vi.useFakeTimers()
  const fetchSpy = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('offline'))
  try {
    const { container } = render(<Home />)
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
    const { container } = render(<Home />)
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

test('header status uses the weather the page was built with', async () => {
  vi.useFakeTimers()
  const fetchSpy = vi.spyOn(globalThis, 'fetch')
  const conditions = { weather: '38°F, cloudy', wind: '9 mph NW', sun: { label: 'Sunset', text: '4:58 PM' }, at: Date.now() }
  try {
    const { container } = render(<Home conditions={conditions} />)
    const showing = () => container.querySelector('.status-item[data-active]').textContent
    await act(async () => { vi.advanceTimersByTime(300) })
    await act(async () => { vi.advanceTimersByTime(6000) })
    expect(showing()).toMatch(/38°F, cloudy/)
    expect(fetchSpy).not.toHaveBeenCalled()
  } finally {
    fetchSpy.mockRestore()
    vi.useRealTimers()
  }
})

test('header status drops stale built-in weather that fails to refresh', async () => {
  vi.useFakeTimers()
  const fetchSpy = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('offline'))
  const conditions = { weather: '38°F, cloudy', wind: '9 mph NW', sun: null, at: Date.now() - 60 * 60 * 1000 }
  try {
    const { container } = render(<Home conditions={conditions} />)
    await act(async () => { vi.advanceTimersByTime(300) })
    expect(fetchSpy).toHaveBeenCalledTimes(1)
    expect(container.querySelectorAll('.status-item:not([aria-hidden])')).toHaveLength(1)
    expect(container.textContent).not.toMatch(/38°F/)
  } finally {
    fetchSpy.mockRestore()
    vi.useRealTimers()
  }
})

test('the entrance animation comes off once it has played', async () => {
  vi.useFakeTimers()
  document.documentElement.classList.remove('seen')
  try {
    render(<Home />)
    expect(document.documentElement).not.toHaveClass('seen')
    await act(async () => { vi.advanceTimersByTime(1200) })
    expect(document.documentElement).toHaveClass('seen')
  } finally {
    document.documentElement.classList.remove('seen')
    vi.useRealTimers()
  }
})

test('a project shows its release until it has enough stars', () => {
  const { unmount } = render(<Home repos={{ 'EvanGribar/Callsign': { stars: 3, version: null } }} />)
  expect(screen.getByRole('link', { name: /Callsign/ })).toHaveAttribute('href', 'https://github.com/EvanGribar/Callsign')
  expect(screen.getByText('v0.3.1')).toBeInTheDocument()
  unmount()
  render(<Home repos={{ 'EvanGribar/Callsign': { stars: 42, version: 'v0.4.0' } }} />)
  expect(screen.getByText('★ 42')).toBeInTheDocument()
  expect(screen.queryByText('v0.3.1')).toBeNull()
})

test('a project shows the latest release tag when it has one', () => {
  render(<Home repos={{ 'EvanGribar/Callsign': { stars: 3, version: 'v0.4.0' } }} />)
  expect(screen.getByText('v0.4.0')).toBeInTheDocument()
})
