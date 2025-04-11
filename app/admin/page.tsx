"use client"

import { useState, useRef } from "react"
import { Calendar, Image as ImageIcon, Coffee, Clock, Upload } from "lucide-react"
import React from "react"
import Header from "@/components/layout/header"
import { useSiteData, Event, Artwork, CafeItem } from "@/lib/data-context"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function AdminDashboard() {
  const { 
    events, setEvents,
    artworks, setArtworks,
    cafeItems, setCafeItems,
    openingHours, setOpeningHours
  } = useSiteData()

  const [newEvent, setNewEvent] = useState<Omit<Event, 'id'>>({
    title: "",
    date: "",
    time: "",
    description: "",
    image: ""
  })

  const [newArtwork, setNewArtwork] = useState<Omit<Artwork, 'id'>>({
    title: "",
    artist: "",
    medium: "",
    description: "",
    image: "",
    featured: false
  })

  const [newCafeItem, setNewCafeItem] = useState<Omit<CafeItem, 'id'>>({
    name: "",
    category: "",
    price: "",
    description: ""
  })

  // File Upload States
  const [eventImagePreview, setEventImagePreview] = useState<string | null>(null)
  const [artworkImagePreview, setArtworkImagePreview] = useState<string | null>(null)
  const eventFileInputRef = useRef<HTMLInputElement>(null)
  const artworkFileInputRef = useRef<HTMLInputElement>(null)

  // Event Handlers
  const handleEventChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setNewEvent(prev => ({ ...prev, [name]: value }))
  }
  
  const handleEventImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    
    const reader = new FileReader()
    reader.onload = (event) => {
      const result = event.target?.result as string
      setEventImagePreview(result)
      setNewEvent(prev => ({ ...prev, image: result }))
    }
    reader.readAsDataURL(file)
  }
  
  const handleAddEvent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!newEvent.title || !newEvent.date) return
    
    setEvents(prev => [
      ...prev, 
      { 
        id: Date.now(), 
        ...newEvent
      }
    ])
    
    setNewEvent({
      title: "",
      date: "",
      time: "",
      description: "",
      image: ""
    })
    setEventImagePreview(null)
    if (eventFileInputRef.current) {
      eventFileInputRef.current.value = ""
    }
  }
  
  const handleDeleteEvent = (id: number) => {
    setEvents(prev => prev.filter(event => event.id !== id))
  }
  
  // Artwork Handlers
  const handleArtworkChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setNewArtwork(prev => ({ ...prev, [name]: value }))
  }
  
  const handleArtworkImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    
    const reader = new FileReader()
    reader.onload = (event) => {
      const result = event.target?.result as string
      setArtworkImagePreview(result)
      setNewArtwork(prev => ({ ...prev, image: result }))
    }
    reader.readAsDataURL(file)
  }
  
  const handleAddArtwork = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!newArtwork.title || !newArtwork.artist) return
    
    setArtworks(prev => [
      ...prev, 
      { 
        id: Date.now(), 
        ...newArtwork
      }
    ])
    
    setNewArtwork({
      title: "",
      artist: "",
      medium: "",
      description: "",
      image: "",
      featured: false
    })
    setArtworkImagePreview(null)
    if (artworkFileInputRef.current) {
      artworkFileInputRef.current.value = ""
    }
  }
  
  const handleDeleteArtwork = (id: number) => {
    setArtworks(prev => prev.filter(artwork => artwork.id !== id))
  }
  
  // Café Item Handlers
  const handleCafeItemChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setNewCafeItem(prev => ({ ...prev, [name]: value }))
  }
  
  const handleAddCafeItem = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!newCafeItem.name || !newCafeItem.price) return
    
    setCafeItems(prev => [
      ...prev, 
      { 
        id: Date.now(), 
        ...newCafeItem
      }
    ])
    
    setNewCafeItem({
      name: "",
      category: "",
      price: "",
      description: ""
    })
  }
  
  const handleDeleteCafeItem = (id: number) => {
    setCafeItems(prev => prev.filter(item => item.id !== id))
  }
  
  // Opening Hours Handlers
  const handleHoursChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setOpeningHours(prev => ({ ...prev, [name as keyof typeof openingHours]: value }))
  }
  
  const handleUpdateHours = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    alert("Opening hours updated successfully!")
  }
  
  // Function to toggle featured status of an artwork
  const toggleFeatured = (id: number) => {
    setArtworks(prev => 
      prev.map(artwork => 
        artwork.id === id 
          ? { ...artwork, featured: !artwork.featured } 
          : artwork
      )
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="bg-[#3d4f39] text-white p-4">
        <div className="container mx-auto">
          <h1 className="text-2xl font-bold">Art Space Admin Dashboard</h1>
          <p className="mt-2">Changes made here will be reflected across the entire website.</p>
        </div>
      </div>
      
      <main className="container mx-auto py-8 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Events Management Section */}
          <section className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="h-6 w-6 text-[#3d4f39]" />
              <h2 className="text-xl font-semibold">Manage Events</h2>
            </div>
            
            <form onSubmit={handleAddEvent} className="mb-6">
              <div className="grid gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Event Title</label>
                  <input
                    type="text"
                    name="title"
                    value={newEvent.title}
                    onChange={handleEventChange}
                    className="w-full p-2 border rounded"
                    placeholder="Enter event title"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Date (Reference Only)</label>
                  <input
                    type="date"
                    name="date"
                    value={newEvent.date}
                    onChange={handleEventChange}
                    className="w-full p-2 border rounded"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Description</label>
                  <textarea
                    name="description"
                    value={newEvent.description}
                    onChange={handleEventChange}
                    className="w-full p-2 border rounded"
                    rows={3}
                    placeholder="Enter event description"
                  ></textarea>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Event Image</label>
                  <div className="mt-1 flex items-center gap-4">
                    <input
                      type="file"
                      ref={eventFileInputRef}
                      accept="image/*"
                      className="hidden"
                      onChange={handleEventImageUpload}
                    />
                    <Button 
                      type="button" 
                      variant="outline" 
                      className="flex items-center gap-2"
                      onClick={() => eventFileInputRef.current?.click()}
                    >
                      <Upload className="h-4 w-4" />
                      Upload Image
                    </Button>
                    {newEvent.image && (
                      <span className="text-sm text-green-600">
                        Image uploaded successfully
                      </span>
                    )}
                  </div>
                  {eventImagePreview && (
                    <div className="mt-2 relative w-full h-40 rounded overflow-hidden">
                      <Image
                        src={eventImagePreview}
                        alt="Event preview"
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                </div>
                
                <button
                  type="submit"
                  className="bg-[#3d4f39] text-white py-2 px-4 rounded hover:bg-[#3d4f39]/90"
                >
                  Add Event
                </button>
              </div>
            </form>
            
            <div className="border-t pt-4">
              <h3 className="font-medium mb-2">Current Events</h3>
              {events.length === 0 ? (
                <p className="text-gray-500">No events available.</p>
              ) : (
                <ul className="divide-y">
                  {events.map(event => (
                    <li key={event.id} className="py-3">
                      <div className="flex justify-between">
                        <div className="flex gap-3">
                          {event.image && (
                            <div className="relative w-16 h-16 rounded overflow-hidden flex-shrink-0">
                              <Image
                                src={event.image}
                                alt={event.title}
                                fill
                                className="object-cover"
                              />
                            </div>
                          )}
                          <div>
                            <h4 className="font-medium">{event.title}</h4>
                            <p className="text-sm mt-1">{event.description}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => handleDeleteEvent(event.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          Delete
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
          
          {/* Artworks Management Section */}
          <section className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center gap-2 mb-4">
              <ImageIcon className="h-6 w-6 text-[#3d4f39]" />
              <h2 className="text-xl font-semibold">Manage Artworks</h2>
            </div>
            
            <form onSubmit={handleAddArtwork} className="mb-6">
              <div className="grid gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Artwork Title</label>
                  <input
                    type="text"
                    name="title"
                    value={newArtwork.title}
                    onChange={handleArtworkChange}
                    className="w-full p-2 border rounded"
                    placeholder="Enter artwork title"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Artist Name</label>
                  <input
                    type="text"
                    name="artist"
                    value={newArtwork.artist}
                    onChange={handleArtworkChange}
                    className="w-full p-2 border rounded"
                    placeholder="Enter artist name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Medium</label>
                  <input
                    type="text"
                    name="medium"
                    value={newArtwork.medium}
                    onChange={handleArtworkChange}
                    className="w-full p-2 border rounded"
                    placeholder="E.g. Oil on Canvas"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Description</label>
                  <textarea
                    name="description"
                    value={newArtwork.description}
                    onChange={handleArtworkChange}
                    className="w-full p-2 border rounded"
                    rows={3}
                    placeholder="Enter artwork description"
                  ></textarea>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Artwork Image</label>
                  <div className="mt-1 flex items-center gap-4">
                    <input
                      type="file"
                      ref={artworkFileInputRef}
                      accept="image/*"
                      className="hidden"
                      onChange={handleArtworkImageUpload}
                    />
                    <Button 
                      type="button" 
                      variant="outline" 
                      className="flex items-center gap-2"
                      onClick={() => artworkFileInputRef.current?.click()}
                    >
                      <Upload className="h-4 w-4" />
                      Upload Image
                    </Button>
                    {newArtwork.image && (
                      <span className="text-sm text-green-600">
                        Image uploaded successfully
                      </span>
                    )}
                  </div>
                  {artworkImagePreview && (
                    <div className="mt-2 relative w-full h-40 rounded overflow-hidden">
                      <Image
                        src={artworkImagePreview}
                        alt="Artwork preview"
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                </div>
                
                <button
                  type="submit"
                  className="bg-[#3d4f39] text-white py-2 px-4 rounded hover:bg-[#3d4f39]/90"
                >
                  Add Artwork
                </button>
              </div>
            </form>
            
            <div className="border-t pt-4">
              <h3 className="font-medium mb-2">Current Artworks</h3>
              {artworks.length === 0 ? (
                <p className="text-gray-500">No artworks available.</p>
              ) : (
                <ul className="divide-y">
                  {artworks.map(artwork => (
                    <li key={artwork.id} className="py-3">
                      <div className="flex justify-between">
                        <div className="flex gap-3">
                          {artwork.image && (
                            <div className="relative w-16 h-16 rounded overflow-hidden flex-shrink-0">
                              <Image
                                src={artwork.image}
                                alt={artwork.title}
                                fill
                                className="object-cover"
                              />
                            </div>
                          )}
                          <div>
                            <h4 className="font-medium">{artwork.title}</h4>
                            <p className="text-sm text-gray-600">By {artwork.artist} • {artwork.medium}</p>
                            <p className="text-sm mt-1">{artwork.description}</p>
                            <div className="mt-2 flex items-center gap-2">
                              <input 
                                type="checkbox" 
                                id={`featured-${artwork.id}`}
                                checked={artwork.featured || false}
                                onChange={() => toggleFeatured(artwork.id)}
                                className="rounded text-[#3d4f39] focus:ring-[#3d4f39]"
                              />
                              <label htmlFor={`featured-${artwork.id}`} className="text-sm">
                                Display on home page
                              </label>
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => handleDeleteArtwork(artwork.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          Delete
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
          
          {/* Café Items Management Section */}
          <section className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center gap-2 mb-4">
              <Coffee className="h-6 w-6 text-[#3d4f39]" />
              <h2 className="text-xl font-semibold">Manage Café Items</h2>
            </div>
            
            <form onSubmit={handleAddCafeItem} className="mb-6">
              <div className="grid gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Item Name</label>
                  <input
                    type="text"
                    name="name"
                    value={newCafeItem.name}
                    onChange={handleCafeItemChange}
                    className="w-full p-2 border rounded"
                    placeholder="Enter item name"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Category</label>
                    <select
                      name="category"
                      value={newCafeItem.category}
                      onChange={handleCafeItemChange}
                      className="w-full p-2 border rounded"
                    >
                      <option value="">Select category</option>
                      <option value="Drinks">Drinks</option>
                      <option value="Food">Food</option>
                      <option value="Desserts">Desserts</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1">Price</label>
                    <input
                      type="text"
                      name="price"
                      value={newCafeItem.price}
                      onChange={handleCafeItemChange}
                      className="w-full p-2 border rounded"
                      placeholder="E.g. 15 SAR"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Description</label>
                  <textarea
                    name="description"
                    value={newCafeItem.description}
                    onChange={handleCafeItemChange}
                    className="w-full p-2 border rounded"
                    rows={3}
                    placeholder="Enter item description"
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="bg-[#3d4f39] text-white py-2 px-4 rounded hover:bg-[#3d4f39]/90"
                >
                  Add Café Item
                </button>
              </div>
            </form>
            
            <div className="border-t pt-4">
              <h3 className="font-medium mb-2">Current Café Items</h3>
              {cafeItems.length === 0 ? (
                <p className="text-gray-500">No items available.</p>
              ) : (
                <ul className="divide-y">
                  {cafeItems.map(item => (
                    <li key={item.id} className="py-3">
                      <div className="flex justify-between">
                        <div>
                          <h4 className="font-medium">{item.name}</h4>
                          <p className="text-sm text-gray-600">{item.category} • {item.price}</p>
                          <p className="text-sm mt-1">{item.description}</p>
                        </div>
                        <button
                          onClick={() => handleDeleteCafeItem(item.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          Delete
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
          
          {/* Opening Hours Management Section */}
          <section className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="h-6 w-6 text-[#3d4f39]" />
              <h2 className="text-xl font-semibold">Opening Hours</h2>
            </div>
            
            <form onSubmit={handleUpdateHours} className="mb-6">
              <div className="grid gap-4">
                {Object.keys(openingHours).map((day) => (
                  <div key={day} className="grid grid-cols-3 gap-2 items-center">
                    <label className="block text-sm font-medium capitalize">{day}</label>
                    <input
                      type="text"
                      name={day}
                      value={openingHours[day as keyof typeof openingHours]}
                      onChange={handleHoursChange}
                      className="col-span-2 p-2 border rounded"
                      placeholder="E.g. 9:00 AM - 5:00 PM"
                    />
                  </div>
                ))}
                
                <button
                  type="submit"
                  className="bg-[#3d4f39] text-white py-2 px-4 rounded hover:bg-[#3d4f39]/90"
                >
                  Update Hours
                </button>
              </div>
            </form>
          </section>
        </div>
      </main>
    </div>
  )
} 