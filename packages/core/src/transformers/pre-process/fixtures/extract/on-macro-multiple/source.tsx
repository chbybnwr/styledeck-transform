export { styleDeck }

const styleDeck = defineStyleDeck([
  text.xl,
  {
    color: 'red',
  },
] satisfies StyleDeck)

import { defineStyleDeck } from 'styledeck'
import type { StyleDeck } from 'styledeck'
import { text } from 'solarwindcss'
//
