'use client';

import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Search, MapPin, Filter, Heart } from 'lucide-react';
import { useState } from 'react';

const ALL_ITEMS = [
  { id: 1, title: 'Gold Watch', category: 'Jewelry', location: 'Central Park, NYC', type: 'Lost', image: '🕐', date: '2 days ago' },
  { id: 2, title: 'Black Backpack', category: 'Bags', location: 'Grand Central, NYC', type: 'Lost', image: '🎒', date: '1 day ago' },
  { id: 3, title: 'Blue Umbrella', category: 'Accessories', location: 'Subway Station 5th Ave', type: 'Found', image: '☂️', date: '3 hours ago' },
  { id: 4, title: 'AirPods Pro', category: 'Electronics', location: 'Coffee Shop Downtown', type: 'Found', image: '🎧', date: '4 hours ago' },
  { id: 5, title: 'Red Scarf', category: 'Clothing', location: 'Park Avenue', type: 'Lost', image: '🧣', date: '5 hours ago' },
  { id: 6, title: 'Leather Wallet', category: 'Wallets', location: 'Times Square', type: 'Found', image: '💼', date: '6 hours ago' },
  { id: 7, title: 'Silver Ring', category: 'Jewelry', location: 'Brooklyn Bridge', type: 'Lost', image: '💍', date: '8 hours ago' },
  { id: 8, title: 'Cat Keychain', category: 'Accessories', location: 'Union Station', type: 'Found', image: '🔑', date: '1 day ago' },
  { id: 9, title: 'Running Shoes', category: 'Shoes', location: 'Prospect Park', type: 'Lost', image: '👟', date: '1 day ago' },
  { id: 10, title: 'Sunglasses', category: 'Accessories', location: 'Beach', type: 'Found', image: '😎', date: '2 days ago' },
  { id: 11, title: 'Book Collection', category: 'Books', location: 'Public Library', type: 'Lost', image: '📚', date: '2 days ago' },
  { id: 12, title: 'Phone Charger', category: 'Electronics', location: 'Office Building', type: 'Found', image: '🔌', date: '3 days ago' },
];

const CATEGORIES = ['All', 'Electronics', 'Jewelry', 'Bags', 'Accessories', 'Clothing', 'Wallets', 'Shoes', 'Books'];

export default function BrowsePage() {
  const [selectedType, setSelectedType] = useState<'All' | 'Lost' | 'Found'>('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = ALL_ITEMS.filter((item) => {
    const matchesType = selectedType === 'All' || item.type === selectedType;
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header Section */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Browse Lost & Found Items</h1>
          <p className="text-foreground/70 max-w-2xl">Search through items that have been lost or found. Help reunite people with their belongings.</p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-7xl mx-auto">
          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-3.5 text-muted-foreground" size={20} />
              <input
                type="text"
                placeholder="Search by item name or location..."
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Filters */}
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <Filter size={18} />
                Item Type
              </h3>
              <div className="flex gap-2 flex-wrap">
                {(['All', 'Lost', 'Found'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      selectedType === type
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-foreground hover:bg-muted/80'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-3">Category</h3>
              <div className="flex gap-2 flex-wrap">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      selectedCategory === cat
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-foreground hover:bg-muted/80'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Items Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-foreground/70 mb-6">Showing {filteredItems.length} items</p>

          {filteredItems.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg text-foreground/70">No items found matching your search.</p>
              <p className="text-sm text-muted-foreground mt-2">Try adjusting your filters or search query.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

function ItemCard({ item }: { item: typeof ALL_ITEMS[0] }) {
  const [isSaved, setIsSaved] = useState(false);

  return (
    <Link href={`/item/${item.id}`}>
      <div className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col group">
        <div className="relative bg-gradient-to-br from-muted to-muted/50 h-48 flex items-center justify-center text-7xl overflow-hidden">
          <div className="group-hover:scale-110 transition-transform">{item.image}</div>
        </div>
        <div className="p-4 flex flex-col flex-1">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex-1">
              <h3 className="font-semibold text-foreground">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.category}</p>
            </div>
            <button
              onClick={(e) => {
                e.preventDefault();
                setIsSaved(!isSaved);
              }}
              className="p-2 hover:bg-muted rounded-lg transition-colors flex-shrink-0"
            >
              <Heart size={18} className={isSaved ? 'fill-red-500 text-red-500' : 'text-foreground/50'} />
            </button>
          </div>

          <span className={`text-xs font-medium px-2 py-1 rounded-full w-fit mb-3 ${
            item.type === 'Lost'
              ? 'bg-red-100 text-red-700'
              : 'bg-green-100 text-green-700'
          }`}>
            {item.type}
          </span>

          <div className="space-y-1 mb-4 flex-1">
            <p className="text-sm text-foreground/70 flex items-center gap-1">
              📍 {item.location}
            </p>
            <p className="text-xs text-muted-foreground">{item.date}</p>
          </div>

          <button className="w-full py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-sm font-medium">
            View Details
          </button>
        </div>
      </div>
    </Link>
  );
}
