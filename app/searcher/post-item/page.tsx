'use client';

import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Upload, MapPin, Calendar, AlertCircle, CheckCircle } from 'lucide-react';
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

export default function SearcherPostPage() {
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    location: '',
    dateLost: '',
    reward: '',
    contactEmail: '',
    contactPhone: '',
    images: [] as string[],
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.category || !formData.location || !formData.dateLost) {
      alert('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));

    console.log('[v0] Lost item posted:', formData);
    setSubmitted(true);
    
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        title: '',
        category: '',
        description: '',
        location: '',
        dateLost: '',
        reward: '',
        contactEmail: '',
        contactPhone: '',
        images: [],
      });
    }, 3000);
    
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-5xl mb-4">🔍</div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Report a Lost Item</h1>
          <p className="text-foreground/70">Help us find your lost item by providing detailed information. Our community of retriever volunteers will help you reunite with it.</p>
        </div>
      </section>

      {/* Main Form */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {submitted ? (
            // Success Message
            <div className="bg-white border-2 border-green-500 rounded-xl p-8 text-center">
              <CheckCircle className="text-green-500 mx-auto mb-4" size={48} />
              <h2 className="text-2xl font-bold text-foreground mb-2">Item Posted Successfully!</h2>
              <p className="text-foreground/70 mb-6">Your lost item has been posted to the community. Retrievers will start helping you find it.</p>
              <div className="space-y-3 text-sm text-foreground/70 mb-6 bg-muted/30 p-4 rounded-lg">
                <p>✓ Your listing is now live</p>
                <p>✓ Retrievers can see your item details</p>
                <p>✓ You'll receive notifications when someone finds a match</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-border rounded-xl p-8 space-y-6">
              {/* Item Title */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Item Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="e.g., Gold Wedding Ring"
                  className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
                <p className="text-xs text-muted-foreground mt-1">Be specific and descriptive</p>
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Category <span className="text-red-500">*</span>
                </label>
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
                <label className="block text-sm font-medium text-foreground mb-2">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Provide detailed information about the item: color, size, brand, distinguishing features, etc."
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
                <p className="text-xs text-muted-foreground mt-1">The more details, the better chance of finding it</p>
              </div>

              {/* Location Lost */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Location Lost <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-3.5 text-muted-foreground" size={18} />
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g., Central Park, NYC or Coffee Shop on 5th Avenue"
                    className="w-full pl-12 pr-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">Be as specific as possible</p>
              </div>

              {/* Date Lost */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Date Lost <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-3.5 text-muted-foreground" size={18} />
                  <input
                    type="date"
                    name="dateLost"
                    value={formData.dateLost}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-3 rounded-lg border border-border bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
              </div>

              {/* Reward Amount */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <label className="block text-sm font-medium text-foreground mb-2">Reward Amount (Optional)</label>
                <div className="flex gap-4 items-end">
                  <div className="flex-1 relative">
                    <span className="absolute left-4 top-3 text-foreground/50">$</span>
                    <input
                      type="number"
                      name="reward"
                      value={formData.reward}
                      onChange={handleInputChange}
                      placeholder="0"
                      min="0"
                      className="w-full pl-8 pr-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">Offering a reward significantly increases the chances of recovery</p>
              </div>

              {/* Contact Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                  <input
                    type="email"
                    name="contactEmail"
                    value={formData.contactEmail}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="contactPhone"
                    value={formData.contactPhone}
                    onChange={handleInputChange}
                    placeholder="(555) 000-0000"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Image Upload Info */}
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                <Upload className="mx-auto text-muted-foreground mb-2" size={32} />
                <p className="font-medium text-foreground mb-1">Upload Photos</p>
                <p className="text-sm text-muted-foreground">Photos help retrievers identify your item. Click to upload or drag and drop.</p>
                <p className="text-xs text-muted-foreground mt-2">(PNG, JPG, GIF up to 10MB)</p>
              </div>

              {/* Important Note */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex gap-3">
                <AlertCircle className="text-yellow-600 flex-shrink-0 mt-0.5" size={20} />
                <div>
                  <p className="text-sm font-medium text-yellow-900">Important Tips</p>
                  <ul className="text-xs text-yellow-800 mt-1 space-y-1">
                    <li>• Provide accurate details to help retrievers find your item</li>
                    <li>• Always verify the person has your item before sharing personal info</li>
                    <li>• Check with local authorities if it's valuable</li>
                  </ul>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:bg-primary/50 disabled:cursor-not-allowed transition-colors font-semibold"
              >
                {isSubmitting ? 'Posting your item...' : 'Post Lost Item'}
              </button>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
