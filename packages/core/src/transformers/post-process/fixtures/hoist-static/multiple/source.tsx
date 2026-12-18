export { Example }

function Example() {
  return (
    <Component
      styleDeck={[text.xl, antialiased]}
      labelStyleDeck={[text.xl, antialiased]}
    />
  )
}

import { antialiased } from 'solarwindcss'
import { Component } from '#/test/fixtures/component'
import { text } from 'solarwindcss'
//
