import { describe, it, expect } from 'vitest'
import { cn } from '../utils'

describe('cn utility function', () => {
  it('should merge multiple class names', () => {
    const result = cn('foo', 'bar', 'baz')
    expect(result).toBe('foo bar baz')
  })

  it('should handle conditional classes', () => {
    const result = cn('foo', false && 'bar', 'baz')
    expect(result).toBe('foo baz')
  })

  it('should merge and condense conflicting Tailwind classes', () => {
    // Later classes should override earlier ones when they conflict
    const result = cn('px-2 py-1', 'px-4')
    expect(result).toBe('py-1 px-4')
  })

  it('should handle overlapping Tailwind utility classes', () => {
    // text-center should override text-left
    const result = cn('text-left text-center')
    expect(result).toBe('text-center')
  })

  it('should merge non-conflicting Tailwind classes', () => {
    const result = cn('bg-blue-500', 'text-white', 'p-4')
    expect(result).toBe('bg-blue-500 text-white p-4')
  })

  it('should handle arrays of classes', () => {
    const result = cn(['foo', 'bar'], 'baz')
    expect(result).toBe('foo bar baz')
  })

  it('should handle objects with conditional values', () => {
    const result = cn({
      foo: true,
      bar: false,
      baz: true,
    })
    expect(result).toBe('foo baz')
  })

  it('should handle empty or undefined inputs', () => {
    expect(cn()).toBe('')
    expect(cn('')).toBe('')
    expect(cn(undefined)).toBe('')
    expect(cn(null)).toBe('')
  })

  it('should handle duplicate classes', () => {
    // Note: tailwind-merge doesn't deduplicate non-Tailwind classes
    const result = cn('foo', 'bar', 'foo')
    // The exact behavior depends on how clsx and tailwind-merge handle duplicates
    expect(result).toContain('foo')
    expect(result).toContain('bar')
  })

  it('should handle complex Tailwind conflicts with modifiers', () => {
    // hover:bg-blue-500 should not conflict with bg-red-500
    const result = cn('bg-red-500 hover:bg-blue-500', 'bg-green-500')
    expect(result).toBe('hover:bg-blue-500 bg-green-500')
  })

  it('should merge responsive modifiers correctly', () => {
    const result = cn('md:text-left', 'md:text-center')
    expect(result).toBe('md:text-center')
  })
})
