'use client';

import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Search, MapPin, Calendar, Heart, MessageCircle, Filter } from 'lucide-react';
import { useState } from 'react';

// Sample lost items data
const LOST_ITEMS = [
  {
    id: 1,
    title: 'Gold Wedding Ring',
    category: 'Jewelry',
    location: 'Central Park, NYC',
    image: '💍',
    date: '2024-03-15',
    description: 'Gold band with 3 small diamonds. Very sentimental.',
    reward: '500',
    postedBy: { name: 'Sarah Johnson', email: 'sarah@email.com', phone: '(555) 123-4567' },
  },
  {
    id: 2,
    title: 'Black Leather Backpack',
    category: 'Bags',
    location: 'Grand Central Terminal',
    image: '🎒',
    date: '2024-03-16',
    description: 'Black North Face backpack with laptop compartment. Contains important documents.',
    reward: '200',
    postedBy: { name: 'Michael Chen', email: 'michael@email.com', phone: '(555) 234-5678' },
  },
  {
    id: 3,
    title: 'Silver AirPods Pro',
    category: 'Electronics',
    location: 'Starbucks on 5th Avenue',
    image: '🎧',
    date: '2024-03-17',
    description: 'Silver AirPods Pro with charging case. Has scratches on case.',
    reward: '150',
    postedBy: { name: 'Emma Wilson', email: 'emma@email.com', phone: '(555) 345-6789' },
  },
  {
    id: 4,
    title: 'Red Silk Scarf',
    category: 'Clothing',
    location: 'Park Avenue',
    image: '🧣',
    date: '2024-03-18',
    description: 'Expensive red silk scarf with floral pattern. Vintage.',
    reward: '100',
    postedBy: { name: 'Lisa Rodriguez', email: 'lisa@email.com', phone: '(555) 456-7890' },
  },
  {
    id: 5,
    title: 'Gold Watch',
    category: 'Jewelry',
    location: 'Subway - Line 6',
    image: '🕐',
    date: '2024-03-14',
    description: 'Rolex gold watch with leather band. Engraved on back with initials "JM".',
    reward: '800',
    postedBy: { name: 'James Martin', email: 'james@email.com', phone: '(555) 567-8901' },
  },
  {
    id: 6,
    title: 'Blue Duffel Bag',
    category: 'Bags',
    location: 'Bus Station',
    image: '🧳',
    date: '2024-03-17',
    description: 'Blue canvas duffel bag with travel stickers.',
    reward: '75',
    postedBy: { name: 'David Park', email: 'david@email.com', phone: '(555) 678-9012' },
  },
  {
    id: 7,
    title: 'Prescription Glasses',
    category: 'Accessories',
    location: 'Central Library',
    image: '👓',
    date: '2024-03-16',
    description: 'Round frame prescription glasses with brown frames.',
    reward: '200',
    postedBy: { name: 'Anna Lee', email: 'anna@email.com', phone: '(555) 789-0123' },
  },
  {
    id: 8,
    title: 'Leather Wallet',
    category: 'Wallets',
    location: 'Restaurant Downtown',
    image: '💼',
    date: '2024-03-18',
    description: 'Brown leather wallet. Contains important cards and IDs.',
    reward: '100',
    postedBy: { name: 'Tom Harris', email: 'tom@email.com', phone: '(555) 890-1234' },
  },
];

const CATEGORIES = ['All', 'Electronics', 'Jewelry', 'Bags', 'Accessories', 'Clothing', 'Wallets', 'Shoes', 'Documents'];

export default function RetrieverBrowsePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState<'recent' | 'reward'>('recent');
  const [expandedItem, setExpandedItem] = useState<number | null>(null);

  // Filter and sort items
  let filteredItems = LOST_ITEMS.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (sortBy === 'reward') {
    filteredItems = [...filteredItems].sort((a, b) => parseInt(b.reward) - parseInt(a.reward));
  } else {
    filteredItems = [...filteredItems].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-5xl mb-4">📦</div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Help Find Lost Items</h1>
          <p className="text-foreground/70">Browse items people have lost and help return them. Every find makes a difference!</p>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="bg-white border-b border-border py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-3.5 text-muted-foreground" size={20} />
            <input
              type="text"
              placeholder="Search by item name, location, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Category & Sort Filters */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Categories */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Category</label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedCategory === cat
                        ? 'bg-primary text-primary-foreground'
                        : 'border border-border text-foreground hover:bg-muted'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Sort By</label>
              <div className="flex gap-2">
                <button
                  onClick={() => setSortBy('recent')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex-1 ${
                    sortBy === 'recent'
                      ? 'bg-primary text-primary-foreground'
                      : 'border border-border text-foreground hover:bg-muted'
                  }`}
                >
                  Most Recent
                </button>
                <button
                  onClick={() => setSortBy('reward')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex-1 ${
                    sortBy === 'reward'
                      ? 'bg-primary text-primary-foreground'
                      : 'border border-border text-foreground hover:bg-muted'
                  }`}
                >
                  Highest Reward
                </button>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <p className="text-sm text-muted-foreground">Found {filteredItems.length} items</p>
        </div>
      </section>

      {/* Lost Items List */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {filteredItems.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-xl text-foreground/70">No lost items match your search.</p>
              <p className="text-sm text-muted-foreground mt-2">Try adjusting your filters or search terms.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredItems.map((item) => (
                <div key={item.id} className="bg-white border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                  {/* Collapsed View */}
                  <div
                    onClick={() => setExpandedItem(expandedItem === item.id ? null : item.id)}
                    className="p-6 cursor-pointer flex gap-4 items-start"
                  >
                    {/* Item Image */}
                    <div className="text-5xl flex-shrink-0">{item.image}</div>

                    {/* Item Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div>
                          <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                          <p className="text-sm text-muted-foreground">{item.category}</p>
                        </div>
                        {item.reward && (
                          <div className="bg-green-50 border border-green-200 rounded-lg px-3 py-1 flex-shrink-0">
                            <p className="text-sm font-semibold text-green-700">${item.reward} Reward</p>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-4 text-sm text-foreground/70">
                        <div className="flex items-center gap-1">
                          <MapPin size={16} />
                          <span>{item.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar size={16} />
                          <span>{new Date(item.date).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>

                    {/* Expand Indicator */}
                    <div className="text-muted-foreground">{expandedItem === item.id ? '▼' : '▶'}</div>
                  </div>

                  {/* Expanded Details */}
                  {expandedItem === item.id && (
                    <div className="border-t border-border bg-muted/30 px-6 py-6">
                      <div className="space-y-6">
                        {/* Description */}
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Description</h4>
                          <p className="text-foreground/70">{item.description}</p>
                        </div>

                        {/* Contact Information */}
                        <div>
                          <h4 className="font-semibold text-foreground mb-3">Contact Information</h4>
                          <div className="bg-white border border-border rounded-lg p-4 space-y-3">
                            <div>
                              <p className="text-xs font-medium text-muted-foreground mb-1">Name</p>
                              <p className="text-foreground font-medium">{item.postedBy.name}</p>
                            </div>
                            <div>
                              <p className="text-xs font-medium text-muted-foreground mb-1">Email</p>
                              <a href={`mailto:${item.postedBy.email}`} className="text-primary hover:underline">
                                {item.postedBy.email}
                              </a>
                            </div>
                            <div>
                              <p className="text-xs font-medium text-muted-foreground mb-1">Phone</p>
                              <a href={`tel:${item.postedBy.phone}`} className="text-primary hover:underline">
                                {item.postedBy.phone}
                              </a>
                            </div>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3 pt-4">
                          <button className="flex-1 px-4 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium flex items-center justify-center gap-2">
                            <MessageCircle size={18} />
                            Contact Searcher
                          </button>
                          <button className="px-4 py-3 rounded-lg border border-border text-foreground hover:bg-muted transition-colors font-medium flex items-center justify-center gap-2">
                            <Heart size={18} />
                            Save
                          </button>
                        </div>

                        {/* Safety Tips */}
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                          <p className="text-xs font-medium text-blue-900 mb-2">Safety Tips</p>
                          <ul className="text-xs text-blue-800 space-y-1">
                            <li>• Always verify you have found the correct item before contacting</li>
                            <li>• Meet in a safe, public location</li>
                            <li>• Never share personal information you're not comfortable with</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
