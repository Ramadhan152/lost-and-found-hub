'use client';

import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Upload, MapPin, AlertCircle } from 'lucide-react';
import { useState } from 'react';

const CATEGORIES = [
  'Electronics',
  'Jewelry',
  'Bags',
  'Accessories',
  'Clothing',
  'Wallets',
  'Shoes',
  'Documents',
  'Keys',
  'Other',
];

export default function PostItemPage() {
  // In a real app, this would come from authentication context/session
  const userRole = 'searcher'; // or 'retriever'
  const itemTypeDefault = userRole === 'searcher' ? 'Lost' : 'Found';

  const [formData, setFormData] = useState({
    itemType: itemTypeDefault,
    title: '',
    category: '',
    description: '',
    location: '',
    date: '',
    reward: userRole === 'searcher' ? '' : undefined,
    contactEmail: '',
    contactPhone: '',
    images: [] as string[],
  });

  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const imageEmojis = ['📷', '🖼️', '📸'];
      const newImages = Array.from(files).map((_, idx) => imageEmojis[idx % imageEmojis.length]);
      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, ...newImages].slice(0, 3),
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        itemType: itemTypeDefault,
        title: '',
        category: '',
        description: '',
        location: '',
        date: '',
        reward: userRole === 'searcher' ? '' : undefined,
        contactEmail: '',
        contactPhone: '',
        images: [],
      });
    }, 2000);
  };

  const headerContent = {
    searcher: {
      title: 'Report a Lost Item',
      description: 'Help us find your lost item by providing detailed information. Our community will help you reunite with it.',
      icon: '🔍',
    },
    retriever: {
      title: 'Post a Found Item',
      description: 'Share details about the item you found. Help us return it to its rightful owner.',
      icon: '📦',
    },
  };

  const header = headerContent[userRole as keyof typeof headerContent];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-4xl mb-3">{header.icon}</div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">{header.title}</h1>
          <p className="text-foreground/70">{header.description}</p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {submitted && (
            <div className="mb-6 p-4 rounded-lg bg-green-100 border border-green-300 text-green-800">
              ✓ Item posted successfully! You can view and manage it in your dashboard.
            </div>
          )}

          <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-border p-8 space-y-6">
            {/* Item Type */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Item Type *</label>
              <div className="px-4 py-3 rounded-lg border border-border bg-muted/30 text-foreground font-medium">
                {formData.itemType}
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {userRole === 'searcher' 
                  ? 'You are posting a Lost item' 
                  : 'You are posting a Found item'}
              </p>
            </div>

            {/* Item Title */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Item Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="e.g., Gold Watch, Black Backpack"
                className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                required
              >
                <option value="">Select a category</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Provide detailed information about the item, including distinctive features, condition, and any other details that might help identify it."
                rows={5}
                className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                <MapPin size={16} />
                Location *
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                placeholder="Where was the item lost or found?"
                className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            {/* Date */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Date *</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            {/* Reward (Optional) */}
            {userRole === 'searcher' && (
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Reward Amount (Optional)</label>
                <div className="relative">
                  <span className="absolute left-4 top-3 text-foreground/50">$</span>
                  <input
                    type="number"
                    name="reward"
                    value={formData.reward || ''}
                    onChange={handleInputChange}
                    placeholder="0"
                    className="w-full pl-8 pr-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">Offering a reward can help with recovery</p>
              </div>
            )}

            {/* Images */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Images (up to 3)</label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center cursor-pointer hover:border-primary transition-colors">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="imageUpload"
                />
                <label htmlFor="imageUpload" className="cursor-pointer block">
                  <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                  <p className="font-medium text-foreground">Click to upload or drag and drop</p>
                  <p className="text-xs text-muted-foreground mt-1">PNG, JPG, GIF up to 10MB</p>
                </label>
              </div>
              {formData.images.length > 0 && (
                <div className="flex gap-2 mt-3">
                  {formData.images.map((img, idx) => (
                    <div key={idx} className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center text-2xl">
                      {img}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Contact Info */}
            <div className="border-t border-border pt-6">
              <h3 className="font-semibold text-foreground mb-4">Contact Information</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email *</label>
                  <input
                    type="email"
                    name="contactEmail"
                    value={formData.contactEmail}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="contactPhone"
                    value={formData.contactPhone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 123-4567"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-800">
                <p className="font-medium mb-1">Important: Keep details accurate</p>
                <p>Posts with false information will be removed and may result in account suspension.</p>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-semibold text-lg"
            >
              Post Item
            </button>

            <p className="text-xs text-center text-muted-foreground">
              By posting, you agree to our Terms of Service and Privacy Policy
            </p>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}
