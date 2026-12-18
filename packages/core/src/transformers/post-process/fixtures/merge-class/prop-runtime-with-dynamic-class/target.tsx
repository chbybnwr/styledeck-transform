export { Component }

function Component(className: string) {
  return (
    <div {...__styledeck_mergeClassName(className, stylexProps(text.xl))} />
  )
}

import { props as stylexProps } from '@stylexjs/stylex'
import { text } from 'solarwindcss'
//

import { '~mergeClassName' as __styledeck_mergeClassName } from 'styledeck'
