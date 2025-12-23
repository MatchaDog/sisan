import type * as React from 'react'
import { QueryProviders } from './query-client'

export const BaseProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <QueryProviders>{children}</QueryProviders>
}
