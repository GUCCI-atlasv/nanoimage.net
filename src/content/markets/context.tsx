'use client'
import { createContext, useContext } from 'react'
import type { MarketGuide } from './types'

const Guide = createContext<MarketGuide | undefined>(undefined)
export const GuideProvider = Guide.Provider
export const useMarketGuide = () => useContext(Guide)
