'use client';

import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Heart, MessageSquare, Eye, Trash2, Edit2, Plus } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const USER_ITEMS = [
  {
    id: 1,
    title: 'Gold Watch',
    category: 'Jewelry',
    location: 'Central Park, NYC',
    type: 'Lost',
    image: '🕐',
    date: '2 days ago',
    views: 156,
    messages: 8,
    saved: 42,
  },
  {
    id: 2,
    title: 'Black Backpack',
    category: 'Bags',
    location: 'Grand Central, NYC',
    type: 'Lost',
    image: '🎒',
    date: '1 day ago',
    views: 203,
    messages: 12,
    saved: 58,
  },
];

const SAVED_ITEMS = [
  {
    id: 3,
    title: 'Blue Umbrella',
    category: 'Accessories',
    location: 'Subway Station 5th Ave',
    type: 'Found',
    image: '☂️',
    date: '3 hours ago',
  },
  {
    id: 4,
    title: 'AirPods Pro',
    category: 'Electronics',
    location: 'Coffee Shop Downtown',
    type: 'Found',
    image: '🎧',
    date: '4 hours ago',
  },
];

const MESSAGES = [
  {
    id: 1,
    name: 'John Doe',
    message: 'Hi, I found a watch similar to the one you posted...',
    date: '2 hours ago',
    unread: true,
    avatar: '👨',
  },
  {
    id: 2,
    name: 'Maria Garcia',
    message: 'Is the watch still available? I think I might...',
    date: '5 hours ago',
    unread: false,
    avatar: '👩',
  },
  {
    id: 3,
    name: 'Alex Chen',
    message: 'I saw someone with a similar item at the park...',
    date: '1 day ago',
    unread: false,
    avatar: '👨',
  },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<'myItems' | 'saved' | 'messages'>('myItems');
  const [selectedMessage, setSelectedMessage] = useState<typeof MESSAGES[0] | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
              <p className="text-foreground/70">Manage your items, messages, and saved searches</p>
            </div>
            <Link href="/post" className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium">
              <Plus size={18} />
              Post Item
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-4 sm:px-6 lg:px-8 py-8 border-b border-border">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-4">
          <StatCard label="Active Items" value="2" />
          <StatCard label="Total Views" value="359" />
          <StatCard label="Messages" value="3" highlight />
          <StatCard label="Saved Items" value="12" />
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-2 overflow-x-auto">
            <button
              onClick={() => setActiveTab('myItems')}
              className={`px-6 py-4 font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === 'myItems'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-foreground/70 hover:text-foreground'
              }`}
            >
              My Items
            </button>
            <button
              onClick={() => setActiveTab('saved')}
              className={`px-6 py-4 font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === 'saved'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-foreground/70 hover:text-foreground'
              }`}
            >
              Saved Items
            </button>
            <button
              onClick={() => setActiveTab('messages')}
              className={`px-6 py-4 font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === 'messages'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-foreground/70 hover:text-foreground'
              }`}
            >
              Messages
            </button>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {activeTab === 'myItems' && (
            <div className="space-y-4">
              {USER_ITEMS.map((item) => (
                <div key={item.id} className="bg-card border border-border rounded-xl p-6 flex gap-6 hover:shadow-md transition-shadow">
                  <div className="w-24 h-24 bg-muted rounded-lg flex items-center justify-center text-5xl flex-shrink-0">
                    {item.image}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-foreground text-lg">{item.title}</h3>
                          <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                            item.type === 'Lost'
                              ? 'bg-red-100 text-red-700'
                              : 'bg-green-100 text-green-700'
                          }`}>
                            {item.type}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{item.category}</p>
                      </div>
                    </div>
                    <p className="text-sm text-foreground/70 mb-3">📍 {item.location}</p>

                    <div className="flex gap-6 mb-4 text-sm">
                      <div className="flex items-center gap-1 text-foreground/70">
                        <Eye size={16} />
                        <span>{item.views} views</span>
                      </div>
                      <div className="flex items-center gap-1 text-foreground/70">
                        <MessageSquare size={16} />
                        <span>{item.messages} messages</span>
                      </div>
                      <div className="flex items-center gap-1 text-foreground/70">
                        <Heart size={16} />
                        <span>{item.saved} saved</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-sm font-medium flex items-center gap-2">
                        <Edit2 size={14} />
                        Edit
                      </button>
                      <button className="px-4 py-2 rounded-lg border border-destructive text-destructive hover:bg-destructive/10 transition-colors text-sm font-medium flex items-center gap-2">
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground whitespace-nowrap">{item.date}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'saved' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SAVED_ITEMS.map((item) => (
                <Link key={item.id} href={`/item/${item.id}`}>
                  <div className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col">
                    <div className="bg-muted h-40 flex items-center justify-center text-6xl">
                      {item.image}
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                      <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{item.category}</p>
                      <p className="text-sm text-foreground/70 mb-1">📍 {item.location}</p>
                      <p className="text-xs text-muted-foreground mb-4">{item.date}</p>
                      <button className="w-full py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-sm font-medium">
                        View Details
                      </button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {activeTab === 'messages' && (
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1 bg-card border border-border rounded-xl overflow-hidden flex flex-col max-h-96">
                <div className="bg-muted px-4 py-3 font-semibold text-foreground border-b border-border">Messages</div>
                <div className="overflow-y-auto flex-1">
                  {MESSAGES.map((msg) => (
                    <button
                      key={msg.id}
                      onClick={() => setSelectedMessage(msg)}
                      className={`w-full text-left px-4 py-3 border-b border-border hover:bg-muted transition-colors ${
                        selectedMessage?.id === msg.id ? 'bg-primary/10' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{msg.avatar}</span>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-medium truncate ${msg.unread ? 'text-foreground' : 'text-foreground/70'}`}>
                            {msg.name}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">{msg.message}</p>
                        </div>
                        {msg.unread && <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {selectedMessage ? (
                <div className="lg:col-span-2 bg-card border border-border rounded-xl flex flex-col">
                  <div className="bg-muted px-6 py-4 border-b border-border flex items-center gap-3">
                    <span className="text-3xl">{selectedMessage.avatar}</span>
                    <div>
                      <h3 className="font-semibold text-foreground">{selectedMessage.name}</h3>
                      <p className="text-xs text-muted-foreground">Active now</p>
                    </div>
                  </div>

                  <div className="flex-1 p-6 overflow-y-auto bg-white">
                    <div className="bg-muted rounded-lg p-4 mb-4 w-fit max-w-xs">
                      <p className="text-sm text-foreground">{selectedMessage.message}</p>
                    </div>
                    <div className="bg-primary rounded-lg p-4 w-fit max-w-xs ml-auto mb-4 text-primary-foreground">
                      <p className="text-sm">Thanks for reaching out! I'm interested to learn more.</p>
                    </div>
                  </div>

                  <div className="border-t border-border p-6 flex gap-2">
                    <input
                      type="text"
                      placeholder="Type your message..."
                      className="flex-1 px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <button className="px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium">
                      Send
                    </button>
                  </div>
                </div>
              ) : (
                <div className="lg:col-span-2 bg-muted rounded-xl flex items-center justify-center h-96">
                  <p className="text-foreground/50">Select a message to view details</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

function StatCard({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className={`rounded-xl p-6 border ${
      highlight
        ? 'bg-primary/10 border-primary text-foreground'
        : 'bg-card border-border text-foreground/70'
    }`}>
      <p className="text-sm font-medium mb-2">{label}</p>
      <p className={`text-3xl font-bold ${highlight ? 'text-primary' : 'text-foreground'}`}>{value}</p>
    </div>
  );
}
