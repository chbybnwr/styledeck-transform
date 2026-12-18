export { Component }

function Component(props: object) {
  return (
    <div
      data-styledeck-spread
      {...props}
      data-styledeck
      {...stylexAttrs(text.xl)}
    />
  )
}

import { attrs as stylexAttrs } from '@stylexjs/stylex'
import { text } from 'solarwindcss'
//
