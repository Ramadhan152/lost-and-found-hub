import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Heart, MapPin, Calendar, User, MessageCircle, Phone, Share2 } from 'lucide-react';
import Link from 'next/link';

interface ItemDetailPageProps {
  params: { id: string };
}

const ITEM_DETAILS = {
  1: {
    title: 'Gold Watch',
    category: 'Jewelry',
    location: 'Central Park, NYC',
    type: 'Lost',
    image: '🕐',
    date: 'March 15, 2024',
    description: 'I lost my gold watch with a leather strap near the south side of Central Park. It has sentimental value and a unique engraving on the back. Any information would be greatly appreciated!',
    postedBy: 'Sarah Johnson',
    userImage: '👩',
    userRating: 4.8,
    reviews: 23,
    contact: {
      email: 'sarah@example.com',
      phone: '+1 (555) 123-4567',
    },
    images: ['🕐', '⌚'],
    reward: '$150',
  },
};

export default function ItemDetailPage({ params }: ItemDetailPageProps) {
  const item = ITEM_DETAILS[params.id as keyof typeof ITEM_DETAILS] || ITEM_DETAILS[1];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Breadcrumb */}
      <div className="border-b border-border px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto text-sm text-foreground/70">
          <Link href="/" className="hover:text-foreground">Home</Link>
          {' / '}
          <Link href="/browse" className="hover:text-foreground">Browse Items</Link>
          {' / '}
          <span className="text-foreground">{item.title}</span>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto grid lg:grid-cols-3 gap-8">
          {/* Left Column - Images & Details */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="bg-card border border-border rounded-xl overflow-hidden mb-6">
              <div className="bg-gradient-to-br from-muted to-muted/50 h-80 flex items-center justify-center text-9xl">
                {item.image}
              </div>
              <div className="p-4 flex gap-3">
                {item.images.map((img, idx) => (
                  <button
                    key={idx}
                    className="w-20 h-20 bg-muted rounded-lg flex items-center justify-center text-4xl border-2 border-border hover:border-primary transition-colors"
                  >
                    {img}
                  </button>
                ))}
              </div>
            </div>

            {/* Item Details */}
            <div className="bg-white rounded-xl border border-border p-6 mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className={`text-sm font-medium px-3 py-1 rounded-full ${
                    item.type === 'Lost'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-green-100 text-green-700'
                  }`}>
                    {item.type}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-muted rounded-lg transition-colors flex items-center gap-2">
                    <Heart size={20} className="text-foreground/50" />
                    <span className="text-sm text-foreground/70">Save</span>
                  </button>
                  <button className="p-2 hover:bg-muted rounded-lg transition-colors flex items-center gap-2">
                    <Share2 size={20} className="text-foreground/50" />
                    <span className="text-sm text-foreground/70">Share</span>
                  </button>
                </div>
              </div>

              <h1 className="text-3xl font-bold text-foreground mb-2">{item.title}</h1>
              <p className="text-lg text-foreground/70 mb-6">{item.category}</p>

              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3 text-foreground/70">
                  <MapPin size={20} className="text-primary" />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Location</p>
                    <p className="text-foreground">{item.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-foreground/70">
                  <Calendar size={20} className="text-primary" />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Date</p>
                    <p className="text-foreground">{item.date}</p>
                  </div>
                </div>
                {item.reward && (
                  <div className="flex items-center gap-3 text-foreground/70">
                    <span className="text-2xl">💰</span>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Reward</p>
                      <p className="text-foreground font-semibold">{item.reward}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t border-border pt-6">
                <h3 className="font-semibold text-foreground mb-3">Description</h3>
                <p className="text-foreground/70 leading-relaxed">{item.description}</p>
              </div>
            </div>
          </div>

          {/* Right Column - Contact & Info */}
          <div className="lg:col-span-1">
            {/* User Card */}
            <div className="bg-card border border-border rounded-xl p-6 mb-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="text-4xl">{item.userImage}</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{item.postedBy}</h3>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-yellow-500">★</span>
                    <span className="text-sm font-medium text-foreground">{item.userRating}</span>
                    <span className="text-xs text-muted-foreground">({item.reviews} reviews)</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button className="w-full py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium flex items-center justify-center gap-2">
                  <MessageCircle size={18} />
                  Send Message
                </button>
                <button className="w-full py-3 rounded-lg border border-primary text-primary hover:bg-primary/5 transition-colors font-medium flex items-center justify-center gap-2">
                  <Phone size={18} />
                  Call
                </button>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-card border border-border rounded-xl p-6 mb-6">
              <h3 className="font-semibold text-foreground mb-4">Contact Information</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">Email</p>
                  <a href={`mailto:${item.contact.email}`} className="text-primary hover:underline font-medium">
                    {item.contact.email}
                  </a>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">Phone</p>
                  <a href={`tel:${item.contact.phone}`} className="text-primary hover:underline font-medium">
                    {item.contact.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* Safety Tips */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h3 className="font-semibold text-blue-900 mb-3">Safety Tips</h3>
              <ul className="text-sm text-blue-800 space-y-2">
                <li>✓ Verify item details before meeting</li>
                <li>✓ Meet in a public location</li>
                <li>✓ Bring a friend if possible</li>
                <li>✓ Never share personal info upfront</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
