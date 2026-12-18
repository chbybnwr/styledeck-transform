export { Component }

function Component() {
  return (
    <div {...__styledeck_mergeClassName('foo bar', stylexProps(text.xl))} />
  )
}

import { props as stylexProps } from '@stylexjs/stylex'
import { text } from 'solarwindcss'
//

import { '~mergeClassName' as __styledeck_mergeClassName } from 'styledeck'
