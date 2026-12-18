export { Example }

function Example() {
  return <Component styleDeck={[text.xl, Math.random() > 0.8 && antialiased]} />
}

import { antialiased } from 'solarwindcss'
import { Component } from '#/test/fixtures/component'
import { text } from 'solarwindcss'
//
