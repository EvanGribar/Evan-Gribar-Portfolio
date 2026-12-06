import { act, render, screen } from '@testing-library/react'
import { createAgent } from '@ui-sdk/react/agent'
import { expect, test } from 'vitest'
import Experience from './experience'

test('UI SDK exposes all three roles and opens their details by company name', async () => {
  const agent = createAgent()
  render(<Experience />)

  const accordion = agent.snapshot().find((entry) => entry.component === 'accordion')
  expect(accordion?.label).toBe('Professional experience')

  const companies = ['The University of Alabama', 'Mystical Dream Travel', 'Target']
  expect(accordion.items.map((item) => item.value)).toEqual(companies)

  for (const { value: company } of accordion.items) {
    const button = screen.getByRole('button', { name: new RegExp(company) })
    expect(button).toHaveAttribute('aria-expanded', 'false')
    await act(async () => {
      const result = await agent.act({
        steps: [{ ref: accordion.ref, action: 'open', args: [company] }],
      })
      expect(result.ok, result.error?.message).toBe(true)
    })
    expect(button).toHaveAttribute('aria-expanded', 'true')
  }
})
