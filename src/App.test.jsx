import { beforeAll, expect, test } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from './App.jsx'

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
  const more = screen.getByRole('button', { name: 'More about me' })
  fireEvent.click(more)
  expect(more).toHaveAttribute('aria-expanded', 'true')
})
