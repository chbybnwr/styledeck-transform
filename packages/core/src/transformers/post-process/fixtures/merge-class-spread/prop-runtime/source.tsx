export { Component }

function Component(props: object) {
  return (
    <div
      data-styledeck-spread
      {...props}
      data-styledeck
      {...stylexProps(text.xl)}
    />
  )
}

import { props as stylexProps } from '@stylexjs/stylex'
import { text } from 'solarwindcss'
//
