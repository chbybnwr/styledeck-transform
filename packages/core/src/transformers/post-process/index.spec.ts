const cases: {
  options: Options & {
    isHoistingStaticStyles?: boolean
  }
  fixtures: string[]
}[] = [
  {
    options: {
      jsxAttributeSchema: 'html-attributes',
    },
    fixtures: [
      'merge-class/attr',
      'merge-class/attr-logical',
      'merge-class/attr-runtime',
    ],
  },
  {
    options: {
      jsxAttributeSchema: 'html-attributes',
    },
    fixtures: [
      'merge-class-spread/attr',
      'merge-class-spread/attr-logical',
      'merge-class-spread/attr-runtime',
    ],
  },
  {
    options: {
      jsxAttributeSchema: 'dom-properties',
    },
    fixtures: [
      'merge-class/prop',
      'merge-class/prop-logical',
      'merge-class/prop-runtime',
      'merge-class/prop-with-dynamic-class',
      'merge-class/prop-runtime-with-dynamic-class',
    ],
  },
  {
    options: {
      jsxAttributeSchema: 'dom-properties',
    },
    fixtures: [
      'merge-class-spread/prop',
      'merge-class-spread/prop-logical',
      // 'merge-class-spread/prop-runtime',
    ],
  },
  {
    options: {
      jsxAttributeSchema: 'html-attributes',
    },
    fixtures: [
      'swap-attrs/standalone',
      'swap-attrs/merged',
      //
    ],
  },
  {
    options: {
      isHoistingStaticStyles: true,
    },
    fixtures: [
      'hoist-static/single',
      'hoist-static/multiple',
      'hoist-static/mixed',
    ],
  },
]

test.each(
  cases.flatMap(({ options, fixtures }) =>
    fixtures.map((fixture) => ({ options, fixture })),
  ),
)('$label', async ({ options, fixture }) => {
  const transform = createPostProcessFn(options)

  const source = await readFile(
    new URL(`fixtures/${fixture}/source.tsx`, import.meta.url),
    {
      encoding: 'utf8',
    },
  )

  const result = await (async () => {
    let x

    x = transform(source)
    x = x?.code ?? ''
    x = await format(x)

    return x
  })()

  const target = new URL(`fixtures/${fixture}/target.tsx`, import.meta.url)
    .pathname

  await expect(result).toMatchFileSnapshot(target)
})

test.each([
  { fixture: 'merge-class/skip/no-relevant-props' },
  { fixture: 'hoist-static/skip/logical' },
  { fixture: 'hoist-static/skip/dynamic' },
])('$label', async ({ fixture }) => {
  const transform = createPostProcessFn()
  const id = new URL(`fixtures/${fixture}.tsx`, import.meta.url).pathname
  const code = await readFile(id, { encoding: 'utf8' })
  const result = transform(code)

  expect(result).toBeNull()
})

import { createPostProcessFn } from '#/transformers/post-process'
import { expect } from 'vitest'
import { format } from '#/test/utils/formatter'
import type { Options } from '#/options.js'
import { readFile } from 'node:fs/promises'
import { test } from 'vitest'
//
