import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import Lost from './Lost.jsx'

test('says the page is missing and links back home', () => {
  render(<Lost />)
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/page not found/)
  expect(screen.getByRole('link', { name: /Back home/ })).toHaveAttribute('href', '/')
})

test('keeps the dotted 404 out of the accessibility tree', () => {
  const { container } = render(<Lost />)
  expect(container.querySelector('.dots')).toHaveAttribute('aria-hidden', 'true')
})
