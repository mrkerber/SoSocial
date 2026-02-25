import { describe, it, expect } from 'vitest'
import { generatePost, templates, platformLimits } from '../utils/postGenerator'

describe('generatePost', () => {
  it('generates a share post', () => {
    const result = generatePost('share', 'this cool article')
    expect(result).toContain('this cool article')
    expect(result.length).toBeGreaterThan('this cool article'.length)
  })

  it('generates an experience post', () => {
    const result = generatePost('experience', 'the concert last night')
    expect(result).toContain('the concert last night')
  })

  it('generates a recommendation post', () => {
    const result = generatePost('recommendation', 'this new restaurant')
    expect(result).toContain('this new restaurant')
  })

  it('generates a life update post', () => {
    const result = generatePost('update', 'I got a new job')
    expect(result).toContain('I got a new job')
  })

  it('generates a question post', () => {
    const result = generatePost('question', 'what is your favourite movie')
    expect(result).toContain('what is your favourite movie')
  })

  it('generates an appreciation post', () => {
    const result = generatePost('appreciation', 'my amazing friends')
    expect(result).toContain('my amazing friends')
  })

  it('trims leading/trailing whitespace from input', () => {
    const result = generatePost('share', '  cool news  ')
    expect(result).toContain('cool news')
    expect(result).not.toContain('  cool news  ')
  })

  it('returns the input as-is for an unknown template id', () => {
    const result = generatePost('unknown-id', 'some text')
    expect(result).toBe('some text')
  })
})

describe('templates', () => {
  it('has at least one template', () => {
    expect(templates.length).toBeGreaterThan(0)
  })

  it('each template has required fields', () => {
    for (const t of templates) {
      expect(t.id).toBeTruthy()
      expect(t.label).toBeTruthy()
      expect(t.emoji).toBeTruthy()
      expect(t.prompt).toBeTruthy()
      expect(typeof t.generate).toBe('function')
    }
  })

  it('all template ids are unique', () => {
    const ids = templates.map((t) => t.id)
    const uniqueIds = new Set(ids)
    expect(uniqueIds.size).toBe(ids.length)
  })
})

describe('platformLimits', () => {
  it('includes X/Twitter with limit 280', () => {
    const twitter = platformLimits.find((p) => p.name === 'X / Twitter')
    expect(twitter).toBeDefined()
    expect(twitter!.limit).toBe(280)
  })

  it('includes Instagram', () => {
    const instagram = platformLimits.find((p) => p.name === 'Instagram')
    expect(instagram).toBeDefined()
    expect(instagram!.limit).toBeGreaterThan(280)
  })

  it('includes Facebook', () => {
    const facebook = platformLimits.find((p) => p.name === 'Facebook')
    expect(facebook).toBeDefined()
    expect(facebook!.limit).toBeGreaterThan(2200)
  })
})
