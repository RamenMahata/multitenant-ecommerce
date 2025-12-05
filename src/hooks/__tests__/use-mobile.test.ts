import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useIsMobile } from '../use-mobile'

describe('useIsMobile hook', () => {
  const MOBILE_BREAKPOINT = 768

  // Store original window properties
  let originalInnerWidth: number

  beforeEach(() => {
    originalInnerWidth = window.innerWidth
  })

  afterEach(() => {
    // Restore original window width
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: originalInnerWidth,
    })
  })

  it('should return true when screen width is below mobile breakpoint', () => {
    // Set window width to mobile size
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 375, // Mobile width
    })

    const { result } = renderHook(() => useIsMobile())

    expect(result.current).toBe(true)
  })

  it('should return false when screen width is at or above mobile breakpoint', () => {
    // Set window width to desktop size
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1024, // Desktop width
    })

    const { result } = renderHook(() => useIsMobile())

    expect(result.current).toBe(false)
  })

  it('should return false when screen width is exactly at the breakpoint', () => {
    // Set window width to exactly the breakpoint
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: MOBILE_BREAKPOINT,
    })

    const { result } = renderHook(() => useIsMobile())

    expect(result.current).toBe(false)
  })

  it('should return true when screen width is one pixel below the breakpoint', () => {
    // Set window width to one pixel below breakpoint
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: MOBILE_BREAKPOINT - 1,
    })

    const { result } = renderHook(() => useIsMobile())

    expect(result.current).toBe(true)
  })

  it('should update when screen size changes from desktop to mobile', () => {
    // Create a custom matchMedia implementation that we can control
    const listeners: Array<() => void> = []
    let currentMatches = false

    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1024,
    })

    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => ({
        matches: currentMatches,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: (_: string, listener: () => void) => {
          listeners.push(listener)
        },
        removeEventListener: () => {},
        dispatchEvent: () => true,
      }),
    })

    const { result } = renderHook(() => useIsMobile())
    expect(result.current).toBe(false)

    // Change to mobile size
    act(() => {
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 375,
      })
      currentMatches = true
      // Trigger all registered listeners
      listeners.forEach(listener => listener())
    })

    expect(result.current).toBe(true)
  })

  it('should update when screen size changes from mobile to desktop', () => {
    // Create a custom matchMedia implementation that we can control
    const listeners: Array<() => void> = []
    let currentMatches = true

    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 375,
    })

    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => ({
        matches: currentMatches,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: (_: string, listener: () => void) => {
          listeners.push(listener)
        },
        removeEventListener: () => {},
        dispatchEvent: () => true,
      }),
    })

    const { result } = renderHook(() => useIsMobile())
    expect(result.current).toBe(true)

    // Change to desktop size
    act(() => {
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 1024,
      })
      currentMatches = false
      // Trigger all registered listeners
      listeners.forEach(listener => listener())
    })

    expect(result.current).toBe(false)
  })

  it('should clean up event listener on unmount', () => {
    const removeEventListenerMock = vi.fn()

    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: removeEventListenerMock,
        dispatchEvent: () => true,
      }),
    })

    const { unmount } = renderHook(() => useIsMobile())

    unmount()

    expect(removeEventListenerMock).toHaveBeenCalledWith('change', expect.any(Function))
  })

  it('should handle multiple rapid resize events correctly', () => {
    // Create a custom matchMedia implementation that we can control
    const listeners: Array<() => void> = []
    let currentMatches = false

    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1024,
    })

    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => ({
        matches: currentMatches,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: (_: string, listener: () => void) => {
          listeners.push(listener)
        },
        removeEventListener: () => {},
        dispatchEvent: () => true,
      }),
    })

    const { result } = renderHook(() => useIsMobile())
    expect(result.current).toBe(false)

    // Simulate multiple rapid changes
    act(() => {
      // Change to mobile
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 375,
      })
      currentMatches = true
      listeners.forEach(listener => listener())

      // Change back to desktop
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 1024,
      })
      currentMatches = false
      listeners.forEach(listener => listener())

      // Change to mobile again
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 375,
      })
      currentMatches = true
      listeners.forEach(listener => listener())
    })

    expect(result.current).toBe(true)
  })
})
