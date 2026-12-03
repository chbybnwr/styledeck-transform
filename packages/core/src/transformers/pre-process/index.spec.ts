const cases: { options: Options; fixtures: string[] }[] = [
  {
    options: {
      jsxAttributeSchema: 'dom-properties',
    },
    fixtures: [
      'extract/on-element',
      'extract/on-element-with-array',
      'extract/conditional',
      'extract/conditional-named',
      'extract/conditional-mixed',
      'extract/conditional-short-circuit-literal',
      'extract/contextual',
      'extract/custom-properties',
      'extract/dynamic',
      'extract/dynamic-deep',
      'extract/on-component',
      'extract/on-component-with-array',
      'extract/on-component-with-parts',
      'extract/stylex-vars',
      'extract/pseudo-element',
      'extract/nested',
      'extract/nested-short-circuit-literal',
      'extract/on-macro',
      'extract/on-macro-multiple',
    ],
  },
  {
    options: {
      jsxAttributeSchema: 'dom-properties',
      unstyledComponentModules: ['#/test/fixtures/unstyled'],
    },
    fixtures: [
      'extract/on-unstyled-component',
      'extract/on-unstyled-component-aliased',
      'extract/on-unstyled-component-namespaced',
    ],
  },
  {
    options: {
      jsxAttributeSchema: 'dom-properties',
      unstyledComponentModules: ['#/test/fixtures/unstyled/*'],
    },
    fixtures: [
      'extract/on-unstyled-component-from-module-glob',
      //
    ],
  },
  {
    options: {
      jsxAttributeSchema: 'html-attributes',
    },
    fixtures: [
      'reserve-class/attr',
      //
    ],
  },
  {
    options: {
      jsxAttributeSchema: 'dom-properties',
    },
    fixtures: [
      'reserve-class/prop',
      //
    ],
  },
  {
    options: {
      jsxAttributeSchema: 'html-attributes',
    },
    fixtures: [
      'mark-spread/attr',
      //
    ],
  },
  {
    options: {
      jsxAttributeSchema: 'dom-properties',
    },
    fixtures: ['mark-spread/prop'],
  },
  {
    options: { jsxAttributeSchema: 'dom-properties' },
    fixtures: [
      'selector/on-element',
      'selector/with-marker',
      'selector/with-default-marker',
      'selector/with-marker-only',
    ],
  },
]

test.each(
  cases.flatMap(({ options, fixtures }) =>
    fixtures.map((fixture) => ({ options, fixture })),
  ),
)('$label', async ({ options, fixture }) => {
  const transform = createPreProcessFn(options)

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
  { label: 'extract/skip/no-keyword' },
  //
])('$label', async ({ label }) => {
  const transform = createPreProcessFn()
  const id = new URL(`fixtures/${label}.tsx`, import.meta.url).pathname
  const code = await readFile(id, { encoding: 'utf8' })
  const result = transform(code)

  expect(result).toBeNull()
})

const errorCases: { error: RegExp; fixtures: string[] }[] = [
  {
    error: /Spread elements in style objects are not supported/u,
    fixtures: [
      'error/top-level-spread-element',
      'error/nested-spread-element',
      //
    ],
  },
  {
    error: /Dynamic style function body must be an expression/u,
    fixtures: [
      'error/top-level-arrow-function-with-block',
      'error/nested-arrow-function-with-block',
      'error/top-level-non-arrow-function',
      'error/nested-non-arrow-function',
      'error/top-level-object-method',
      'error/nested-object-method',
    ],
  },
  {
    error: /Conditional ternary arguments can not be object literals/u,
    fixtures: [
      'error/conditional-ternary-literal',
      'error/nested-ternary-literal',
    ],
  },
]

test.each(
  errorCases.flatMap(({ error, fixtures }) =>
    fixtures.map((fixture) => ({ error, fixture })),
  ),
)('$label', async ({ error, fixture }) => {
  const transform = createPreProcessFn()
  const id = new URL(`fixtures/${fixture}.tsx`, import.meta.url).pathname
  const code = await readFile(id, { encoding: 'utf8' })

  expect(() => transform(code)).toThrow(error)
})

import { createPreProcessFn } from '#/transformers/pre-process'
import { expect } from 'vitest'
import { format } from '#/test/utils/formatter'
import type { Options } from '#/options.js'
import { readFile } from 'node:fs/promises'
import { test } from 'vitest'
//
