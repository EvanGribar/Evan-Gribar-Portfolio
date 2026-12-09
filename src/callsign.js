// Copy for the Callsign page (app/callsign/page.jsx). It lives apart from
// content.js so the home page's script never carries it.
// Written for readers who don't
// write code. The example code and file names are illustrative.
export const callsign = {
  path: '/callsign',
  repo: 'https://github.com/EvanGribar/Callsign',
  title: 'Callsign',
  description: 'Callsign gives every error in an app its own permanent code, so anyone can trace a problem back to the exact spot in the software. Open source, by Evan Gribar.',
  intro:
    'When something breaks in an app, the error message rarely says where. Callsign gives every error its own permanent code, so anyone can trace a problem back to the exact spot in the software.',
  sections: [
    {
      label: 'The problem',
      text: [
        'Picture a customer paying for an order. It fails, and all they see is "Something went wrong." Support has nothing to go on, and neither does the engineer who gets a screenshot.',
        'Finding the cause turns into a hunt through logs and files for a message that may have been reworded since.',
      ],
    },
    {
      label: 'The idea',
      text: [
        'Callsign gives each error a short code that belongs to that error alone. The customer sees it next to the message, and support can paste it into the ticket.',
      ],
      demo: 'code',
    },
    {
      label: 'Finding it',
      text: [
        'A registry keeps a record of every code: where in the software it lives and what it means. Looking a code up takes one command, and it points straight at the file and line.',
      ],
      demo: 'lookup',
    },
    {
      label: 'Staying put',
      text: [
        'Software changes constantly: files move, functions get renamed, messages get reworded. The code stays with its error through all of it, so a code from an old ticket still leads to the right place. Callsign also keeps codes unique, so two different errors never share one.',
      ],
      demo: 'stable',
    },
    {
      label: 'Who runs it',
      text: [
        "You don't run Callsign yourself. Your AI coding assistant does: it adds codes as it writes software, looks them up when a bug report comes in, and keeps the registry correct.",
        'It is open source, works on JavaScript and TypeScript projects, and runs entirely on your own machine, with no account or hosted service.',
      ],
    },
  ],
  demos: {
    code: {
      window: 'Checkout',
      message: 'Something went wrong. Please try again later.',
      codeLabel: 'Error code',
      code: 'APP-8F29C2A1',
      button: 'Pay now',
    },
    lookup: {
      ticket: 'Support ticket',
      said: 'Payment fails at checkout. Error code',
      code: 'APP-8F29C2A1',
      command: 'callsign inspect APP-8F29C2A1',
      rows: [
        ['File', 'src/payments/checkout.ts:84'],
        ['Function', 'processPayment'],
        ['Message', 'Payment processing failed'],
      ],
    },
    stable: {
      code: 'APP-8F29C2A1',
      before: { file: 'src/payments/checkout.ts', message: 'Payment processing failed' },
      after: { file: 'src/billing/pay.ts', message: "Couldn't process payment" },
      note: 'same code',
    },
  },
}
