import { describe, it, expect } from 'vitest'
import { getPayloadConfigFromPayload, type ChartConfig } from '../chart'

describe('getPayloadConfigFromPayload', () => {
  const mockConfig: ChartConfig = {
    revenue: {
      label: 'Revenue',
      color: 'hsl(220, 70%, 50%)',
    },
    profit: {
      label: 'Profit',
      color: 'hsl(140, 70%, 50%)',
    },
    expenses: {
      label: 'Expenses',
      color: 'hsl(0, 70%, 50%)',
    },
  }

  describe('correctly extracts config based on key and payload structure', () => {
    it('should return config when key exists directly in config', () => {
      const payload = {
        dataKey: 'revenue',
        value: 1000,
      }

      const result = getPayloadConfigFromPayload(mockConfig, payload, 'revenue')

      expect(result).toBe(mockConfig.revenue)
      expect(result?.label).toBe('Revenue')
    })

    it('should extract config when key is found in payload object', () => {
      const payload = {
        revenue: 'profit',
        value: 500,
      }

      // The key 'revenue' in the payload points to 'profit' in config
      const result = getPayloadConfigFromPayload(mockConfig, payload, 'revenue')

      expect(result).toBe(mockConfig.profit)
      expect(result?.label).toBe('Profit')
    })

    it('should extract config when key is found in nested payload.payload', () => {
      const payload = {
        dataKey: 'someKey',
        payload: {
          category: 'expenses',
        },
        value: 750,
      }

      const result = getPayloadConfigFromPayload(mockConfig, payload, 'category')

      expect(result).toBe(mockConfig.expenses)
      expect(result?.label).toBe('Expenses')
    })

    it('should prioritize payload property over nested payload.payload', () => {
      const payload = {
        category: 'revenue',
        payload: {
          category: 'profit',
        },
        value: 1000,
      }

      // Top-level 'category' should take precedence
      const result = getPayloadConfigFromPayload(mockConfig, payload, 'category')

      expect(result).toBe(mockConfig.revenue)
      expect(result?.label).toBe('Revenue')
    })

    it('should fallback to nested payload when top-level key does not exist', () => {
      const payload = {
        dataKey: 'someKey',
        payload: {
          metric: 'profit',
        },
        value: 500,
      }

      const result = getPayloadConfigFromPayload(mockConfig, payload, 'metric')

      expect(result).toBe(mockConfig.profit)
      expect(result?.label).toBe('Profit')
    })

    it('should return config by direct key when no mapping is found in payload', () => {
      const payload = {
        value: 1000,
      }

      const result = getPayloadConfigFromPayload(mockConfig, payload, 'revenue')

      expect(result).toBe(mockConfig.revenue)
      expect(result?.label).toBe('Revenue')
    })
  })

  describe('handles missing payload or invalid keys gracefully', () => {
    it('should return undefined when payload is null', () => {
      const result = getPayloadConfigFromPayload(mockConfig, null, 'revenue')

      expect(result).toBeUndefined()
    })

    it('should return undefined when payload is undefined', () => {
      const result = getPayloadConfigFromPayload(mockConfig, undefined, 'revenue')

      expect(result).toBeUndefined()
    })

    it('should return undefined when payload is not an object', () => {
      const result1 = getPayloadConfigFromPayload(mockConfig, 'string', 'revenue')
      const result2 = getPayloadConfigFromPayload(mockConfig, 123, 'revenue')
      const result3 = getPayloadConfigFromPayload(mockConfig, true, 'revenue')

      expect(result1).toBeUndefined()
      expect(result2).toBeUndefined()
      expect(result3).toBeUndefined()
    })

    it('should return undefined when key does not exist in config', () => {
      const payload = {
        value: 1000,
      }

      const result = getPayloadConfigFromPayload(mockConfig, payload, 'nonexistent')

      expect(result).toBeUndefined()
    })

    it('should return undefined when payload key points to non-existent config', () => {
      const payload = {
        category: 'nonexistent',
        value: 1000,
      }

      const result = getPayloadConfigFromPayload(mockConfig, payload, 'category')

      expect(result).toBeUndefined()
    })

    it('should return undefined when nested payload.payload key points to non-existent config', () => {
      const payload = {
        dataKey: 'someKey',
        payload: {
          metric: 'nonexistent',
        },
        value: 500,
      }

      const result = getPayloadConfigFromPayload(mockConfig, payload, 'metric')

      expect(result).toBeUndefined()
    })

    it('should handle empty config gracefully', () => {
      const emptyConfig: ChartConfig = {}
      const payload = {
        category: 'revenue',
        value: 1000,
      }

      const result = getPayloadConfigFromPayload(emptyConfig, payload, 'category')

      expect(result).toBeUndefined()
    })

    it('should handle payload with null nested payload', () => {
      const payload = {
        dataKey: 'someKey',
        payload: null,
        value: 500,
      }

      const result = getPayloadConfigFromPayload(mockConfig, payload, 'revenue')

      expect(result).toBe(mockConfig.revenue)
    })

    it('should handle payload with non-object nested payload', () => {
      const payload = {
        dataKey: 'someKey',
        payload: 'not an object',
        value: 500,
      }

      const result = getPayloadConfigFromPayload(mockConfig, payload, 'revenue')

      expect(result).toBe(mockConfig.revenue)
    })

    it('should handle payload key with non-string value', () => {
      const payload = {
        category: 123, // Not a string
        value: 1000,
      }

      const result = getPayloadConfigFromPayload(mockConfig, payload, 'category')

      // Should fallback to using 'category' as direct key in config
      expect(result).toBeUndefined()
    })

    it('should handle nested payload key with non-string value', () => {
      const payload = {
        dataKey: 'someKey',
        payload: {
          metric: true, // Not a string
        },
        value: 500,
      }

      const result = getPayloadConfigFromPayload(mockConfig, payload, 'metric')

      // Should fallback to using 'metric' as direct key in config
      expect(result).toBeUndefined()
    })
  })

  describe('edge cases', () => {
    it('should handle empty string key', () => {
      const payload = {
        value: 1000,
      }

      const result = getPayloadConfigFromPayload(mockConfig, payload, '')

      expect(result).toBeUndefined()
    })

    it('should handle config with icon property', () => {
      const configWithIcon: ChartConfig = {
        sales: {
          label: 'Sales',
          color: 'hsl(220, 70%, 50%)',
          icon: () => null, // Mock icon component
        },
      }

      const payload = {
        value: 1000,
      }

      const result = getPayloadConfigFromPayload(configWithIcon, payload, 'sales')

      expect(result).toBe(configWithIcon.sales)
      expect(result?.label).toBe('Sales')
      expect(result?.icon).toBeDefined()
    })

    it('should handle config with theme property', () => {
      const configWithTheme: ChartConfig = {
        users: {
          label: 'Users',
          theme: {
            light: 'hsl(220, 70%, 50%)',
            dark: 'hsl(220, 70%, 30%)',
          },
        },
      }

      const payload = {
        value: 1000,
      }

      const result = getPayloadConfigFromPayload(configWithTheme, payload, 'users')

      expect(result).toBe(configWithTheme.users)
      expect(result?.label).toBe('Users')
      expect(result?.theme).toBeDefined()
    })
  })
})
