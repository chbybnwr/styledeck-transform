export { Component }

function Component(className: string) {
  return (
    <div
      data-styledeck-class={className}
      data-styledeck
      {...stylexProps(text.xl)}
    />
  )
}

import { props as stylexProps } from '@stylexjs/stylex'
import { text } from 'solarwindcss'
//
