"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react"

// Define types for our data models
export type Event = {
  id: number
  title: string
  date: string
  time: string
  description: string
  image: string
  type?: string
  featured?: boolean
  location?: string
}

export type Artwork = {
  id: number
  title: string
  artist: string
  medium: string
  description: string
  image: string
  category?: string
  featured?: boolean
}

export type CafeItem = {
  id: number
  name: string
  category: string
  price: string
  description: string
}

export type OpeningHours = {
  monday: string
  tuesday: string
  wednesday: string
  thursday: string
  friday: string
  saturday: string
  sunday: string
}

interface SiteDataContextType {
  events: Event[]
  setEvents: React.Dispatch<React.SetStateAction<Event[]>>
  artworks: Artwork[]
  setArtworks: React.Dispatch<React.SetStateAction<Artwork[]>>
  cafeItems: CafeItem[]
  setCafeItems: React.Dispatch<React.SetStateAction<CafeItem[]>>
  openingHours: OpeningHours
  setOpeningHours: React.Dispatch<React.SetStateAction<OpeningHours>>
}

const SiteDataContext = createContext<SiteDataContextType | undefined>(undefined)

// Default data
const defaultEvents: Event[] = [
  {
    id: 1,
    title: "New Exhibition Opening",
    date: "2025-05-15",
    time: "19:00 - 22:00",
    description: "Join us for the opening night of our new exhibition featuring local artists.",
    image: "/placeholder.svg?height=400&width=600&text=Exhibition"
  },
  {
    id: 2,
    title: "Watercolor Workshop",
    date: "2025-05-22",
    time: "14:00 - 17:00",
    description: "Learn watercolor techniques from professional artists.",
    image: "/placeholder.svg?height=400&width=600&text=Workshop"
  }
]

const defaultArtworks: Artwork[] = [
  {
    id: 1,
    title: "Desert Sunrise",
    artist: "Ahmed Ali",
    medium: "Oil on Canvas",
    description: "A beautiful depiction of a desert sunrise with vibrant colors.",
    image: "/placeholder.svg?height=600&width=800&text=Artwork 1"
  },
  {
    id: 2,
    title: "Urban Life",
    artist: "Sara Johnson",
    medium: "Mixed Media",
    description: "A portrayal of modern urban life and its complexities.",
    image: "/placeholder.svg?height=600&width=800&text=Artwork 2"
  }
]

const defaultCafeItems: CafeItem[] = [
  {
    id: 1,
    name: "Specialty Coffee",
    category: "Drinks",
    price: "15 SAR",
    description: "Expertly crafted espresso drinks made with locally roasted beans."
  },
  {
    id: 2,
    name: "Artisanal Pastries",
    category: "Food",
    price: "20 SAR",
    description: "Freshly baked goods made in-house daily using traditional recipes."
  }
]

const defaultOpeningHours: OpeningHours = {
  monday: "9:00 AM - 5:00 PM",
  tuesday: "9:00 AM - 5:00 PM",
  wednesday: "9:00 AM - 5:00 PM",
  thursday: "9:00 AM - 5:00 PM",
  friday: "9:00 AM - 8:00 PM",
  saturday: "10:00 AM - 6:00 PM",
  sunday: "10:00 AM - 4:00 PM"
}

export function SiteDataProvider({ children }: { children: ReactNode }) {
  // Initialize state with default data or from localStorage
  const [events, setEvents] = useState<Event[]>(defaultEvents)
  const [artworks, setArtworks] = useState<Artwork[]>(defaultArtworks)
  const [cafeItems, setCafeItems] = useState<CafeItem[]>(defaultCafeItems)
  const [openingHours, setOpeningHours] = useState<OpeningHours>(defaultOpeningHours)

  // Load data from localStorage on mount
  useEffect(() => {
    try {
      const storedEvents = localStorage.getItem('site_events')
      const storedArtworks = localStorage.getItem('site_artworks')
      const storedCafeItems = localStorage.getItem('site_cafe_items')
      const storedOpeningHours = localStorage.getItem('site_opening_hours')

      if (storedEvents) setEvents(JSON.parse(storedEvents))
      if (storedArtworks) setArtworks(JSON.parse(storedArtworks))
      if (storedCafeItems) setCafeItems(JSON.parse(storedCafeItems))
      if (storedOpeningHours) setOpeningHours(JSON.parse(storedOpeningHours))
    } catch (error) {
      console.error('Error loading data from localStorage:', error)
    }
  }, [])

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('site_events', JSON.stringify(events))
    localStorage.setItem('site_artworks', JSON.stringify(artworks))
    localStorage.setItem('site_cafe_items', JSON.stringify(cafeItems))
    localStorage.setItem('site_opening_hours', JSON.stringify(openingHours))
  }, [events, artworks, cafeItems, openingHours])

  return (
    <SiteDataContext.Provider 
      value={{ 
        events, 
        setEvents, 
        artworks, 
        setArtworks, 
        cafeItems, 
        setCafeItems, 
        openingHours, 
        setOpeningHours 
      }}
    >
      {children}
    </SiteDataContext.Provider>
  )
}

export function useSiteData() {
  const context = useContext(SiteDataContext)
  if (context === undefined) {
    throw new Error('useSiteData must be used within a SiteDataProvider')
  }
  return context
} 