'use client';

import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Get in Touch</h1>
          <p className="text-lg text-foreground/70 text-balance">
            Have questions or feedback? We'd love to hear from you. Our team is here to help.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">Contact Information</h2>
            </div>

            <ContactCard
              icon={<Mail className="text-primary" size={24} />}
              title="Email"
              description="Send us an email and we'll respond as soon as possible."
              content="support@lostfound.com"
              href="mailto:support@lostfound.com"
            />

            <ContactCard
              icon={<Phone className="text-primary" size={24} />}
              title="Phone"
              description="Call us during business hours (9 AM - 6 PM EST)"
              content="+1 (555) 123-4567"
              href="tel:+15551234567"
            />

            <ContactCard
              icon={<MapPin className="text-primary" size={24} />}
              title="Location"
              description="Visit us or send mail to our office"
              content="123 Main Street, New York, NY 10001"
            />

            <ContactCard
              icon={<MessageSquare className="text-primary" size={24} />}
              title="Live Chat"
              description="Chat with our support team in real-time"
              content="Available 24/7"
            />
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-xl p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">Send us a Message</h2>

              {submitted && (
                <div className="mb-6 p-4 rounded-lg bg-green-100 border border-green-300 text-green-800">
                  ✓ Thank you for your message! We'll get back to you shortly.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Subject *</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="support">Technical Support</option>
                    <option value="feedback">Feedback</option>
                    <option value="partnership">Partnership Opportunity</option>
                    <option value="report">Report an Issue</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us more about your inquiry..."
                    rows={6}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-semibold"
                >
                  Send Message
                </button>
              </form>

              <p className="text-xs text-center text-muted-foreground mt-4">
                We typically respond within 24 hours
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Frequently Asked Questions</h2>

          <div className="space-y-4">
            <FAQItem
              question="How long does it take to receive a response?"
              answer="We aim to respond to all inquiries within 24 hours. During business hours, we typically respond much faster."
            />
            <FAQItem
              question="Can I call you directly?"
              answer="Yes! You can call our support team at +1 (555) 123-4567 between 9 AM and 6 PM EST, Monday through Friday."
            />
            <FAQItem
              question="How do I report a scam or fraudulent listing?"
              answer="If you encounter a suspicious listing or user, please contact us immediately at support@lostfound.com with details and screenshots."
            />
            <FAQItem
              question="Can I delete my account?"
              answer="Yes, you can delete your account anytime from your account settings. Please note that this action cannot be undone."
            />
            <FAQItem
              question="Is my personal information secure?"
              answer="Yes, we use industry-standard encryption and security measures to protect your personal information. Read our Privacy Policy for more details."
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function ContactCard({
  icon,
  title,
  description,
  content,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  content: string;
  href?: string;
}) {
  const Component = href ? 'a' : 'div';

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex gap-4">
        <div className="flex-shrink-0">{icon}</div>
        <div className="flex-1">
          <h3 className="font-semibold text-foreground mb-1">{title}</h3>
          <p className="text-sm text-foreground/70 mb-2">{description}</p>
          {href ? (
            <a href={href} className="text-primary hover:underline font-medium text-sm">
              {content}
            </a>
          ) : (
            <p className="text-primary font-medium text-sm">{content}</p>
          )}
        </div>
      </div>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="bg-white border border-border rounded-xl p-6 cursor-pointer hover:shadow-md transition-shadow group">
      <summary className="font-semibold text-foreground text-lg flex items-center justify-between">
        {question}
        <span className="text-muted-foreground group-open:rotate-180 transition-transform">▼</span>
      </summary>
      <p className="text-foreground/70 mt-4 leading-relaxed">{answer}</p>
    </details>
  );
}
