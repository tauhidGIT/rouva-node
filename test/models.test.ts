import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

// Alibaba retired these on 2026-10-10; calls to them fail upstream, so the
// SDK must not offer them as RouvaModel suggestions.
describe('RouvaModel', () => {
  const types = readFileSync(new URL('../src/types.ts', import.meta.url), 'utf8')
  it.each(['qwen-turbo', 'qwen3-235b-a22b', 'qwen3-32b', 'qwen3-30b-a3b'])('does not list retired %s', (id) => {
    expect(types).not.toContain(`| '${id}'`)
  })
  it.each(['qwen-flash', 'qwen3.8-flash', 'qwen3.7-plus'])('lists %s', (id) => {
    expect(types).toContain(`| '${id}'`)
  })

  // 0.3.2: removed / renamed upstream. Not a breaking change: RouvaModel ends with
  // (string & {}), so these ids still type-check — only autocomplete drops them.
  it.each(['gpt-4.1-nano', 'deepseek-v4-flash', 'deepseek-v4-flash-think', 'deepseek-flash-4-1'])('does not list removed %s', (id) => {
    expect(types).not.toContain(`| '${id}'`)
  })
  it.each(['deepseek-flash', 'deepseek-flash-think', 'deepseek-v4-pro', 'gpt-6-luna'])('lists %s', (id) => {
    expect(types).toContain(`| '${id}'`)
  })

  // 0.5.1: models the gateway added 2026-10-25 / 2026-10-27, and the MiniMax provider.
  it.each(['gpt-6-astra', 'gpt-6.1-terra', 'claude-haiku-5-5', 'kimi-k3.1-pro', 'MiniMax-M3.1-Flash', 'MiniMax-M3'])('lists %s', (id) => {
    expect(types).toContain(`| '${id}'`)
  })
  it('lists the minimax provider', () => {
    expect(types).toMatch(/export type RouvaProvider =[^;]*\| 'minimax'/)
  })

  // 0.5.2: Mistral Large 4 (gateway 2026-11-01).
  it('lists mistral-large-4', () => {
    expect(types).toContain(`| 'mistral-large-4'`)
  })

  // 0.5.5: GPT-6.2 Sol and GPT-6.2 Astra (gateway 2026-11-18).
  it.each(['gpt-6.2-sol', 'gpt-6.2-astra'])('lists %s', (id) => {
    expect(types).toContain(`| '${id}'`)
  })

  // 0.5.4: mistral-large-latest is Large 4 now (the gateway renames it, 2026-11-12).
  it('mistral-large-latest is documented as Mistral Large 4, still a valid id', () => {
    expect(types).toContain(`| 'mistral-large-latest'`)
    expect(types).toMatch(/mistral-large-latest now points to Mistral Large 4/)
    expect(types).not.toMatch(/points to Mistral Large 3/)
  })

  // 0.5.3: models the gateway added 2026-11-11.
  it.each(['claude-fable-5-2', 'gemini-4-carbon', 'qwen3.7-flash'])('lists %s', (id) => {
    expect(types).toContain(`| '${id}'`)
  })

  // 0.5.6: Gemini 4 Neon, added by the gateway 2026-11-20.
  it('lists gemini-4-neon', () => {
    expect(types).toContain(`| 'gemini-4-neon'`)
  })

  // 0.5.7: Gemini 4 Hydrogen, added by the gateway 2026-11-21.
  it('lists gemini-4-hydrogen', () => {
    expect(types).toContain(`| 'gemini-4-hydrogen'`)
  })

  // 0.5.8: models the gateway added 2026-12-06 to 2026-12-11.
  it.each(['gpt-6.3-astra', 'qwen4-max', 'qwen4-35b-a3b', 'MiniMax-M4'])('lists %s', (id) => {
    expect(types).toContain(`| '${id}'`)
  })

  // 0.5.8: shut down (GPT-5, 2026-12-11) or renamed by the gateway (Gemini 2.5 on
  // 2026-12-01, Gemini 4 Argon on 2026-12-12). Still type-check via (string & {}).
  it.each(['gpt-5', 'gpt-5-mini', 'gpt-5-nano', 'gemini-4-argon', 'gemini-2.5-pro', 'gemini-2.5-flash'])('does not list removed %s', (id) => {
    expect(types).not.toContain(`| '${id}'`)
  })

  // 0.5.9: models the gateway added 2026-12-17 to 2026-12-26.
  it.each(['claude-opus-5-6', 'claude-sonnet-5-6', 'gemini-helium', 'mistral-5-flash', 'mistral-5-nano'])('lists %s', (id) => {
    expect(types).toContain(`| '${id}'`)
  })

  // 0.5.9: Kimi retires the K2 series on 2026-12-31. Still type-checks via (string & {}).
  it('does not list removed kimi-k2.6', () => {
    expect(types).not.toContain(`| 'kimi-k2.6'`)
  })
})
