// Copy for the Callsign page (app/callsign/page.jsx). It lives apart from
// content.js so the home page's script never carries it.
// Written for readers who don't
// write code. The example code and file names are illustrative.
export const callsign = {
  path: '/callsign',
  repo: 'https://github.com/EvanGribar/Callsign',
  title: 'Callsign',
  description: 'Callsign gives every error in an app its own permanent code, so anyone can trace a problem back to the exact spot in the software. Open source, by Evan Gribar.',
  author: { name: 'Evan Gribar', href: '/' },
  date: { text: 'December 9, 2026', iso: '2026-12-09' },
  intro:
    "Callsign gives every error in an app its own permanent code, so anyone can trace a problem back to the exact spot in the software. I built it to make bugs easier to find, and it's open source.",
  hero: { demo: 'code', caption: 'What a customer sees when a payment fails.', mark: '1' },
  sections: [
    {
      label: 'The problem',
      text: [
        'When something breaks in an app, the message rarely says where. Picture a customer paying for an order. It fails, and all they see is "Something went wrong."',
        'Support has nothing to go on, and neither does the engineer who gets the screenshot. Finding the cause turns into a hunt through logs and files for a message that may have been reworded since.',
      ],
    },
    {
      label: 'The idea',
      text: [
        'Callsign gives each error a short code that belongs to that error alone. The customer sees it next to the message, and support can paste it into the ticket.',
      ],
    },
    {
      label: 'Finding it',
      text: [
        'A registry keeps a record of every code: where in the software it lives and what it means. Looking a code up takes one command, and it points straight at the file and line.',
      ],
      demo: 'lookup',
      caption: 'A code from a ticket, traced to its place.',
    },
    {
      label: 'Staying put',
      text: [
        'Software changes constantly: files move, functions get renamed, messages get reworded. The code stays with its error through all of it, so a code from an old ticket still leads to the right place.',
        'Callsign also keeps codes unique, so two different errors never share one.',
      ],
      demo: 'stable',
      caption: 'The file moves and the message changes. The code does not.',
    },
    {
      label: 'Who runs it',
      text: [
        "You don't run Callsign yourself. Your AI coding assistant does: it adds codes as it writes software, looks them up when a bug report comes in, and keeps the registry correct.",
        'It is open source, works on JavaScript and TypeScript projects, and runs entirely on your own machine, with no account or hosted service.',
      ],
    },
    {
      label: 'Getting started',
      text: [
        'Install the plugin in Claude Code, then ask your assistant to set it up. Other agents are covered in the README.',
      ],
      code: {
        label: 'Claude Code',
        lines: ['/plugin marketplace add EvanGribar/Callsign', '/plugin install callsign@callsign'],
      },
      after: ['Then ask: "Set up Callsign and maintain error codes throughout this project."'],
    },
  ],
  // How the page ends: a sentence, two buttons, then the footnote the hero's
  // caption points to.
  closing: { text: 'The source, install steps for other agents and the full documentation are on GitHub.', github: 'Callsign on GitHub', home: 'Back to Evan Gribar' },
  footnote: { mark: '1', text: 'The codes, file names and functions in these demos are made up to show the idea.' },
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
