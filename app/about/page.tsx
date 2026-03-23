'use client';

import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Heart, Users, Globe, Target } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Helping People Reunite with What Matters
          </h1>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto text-balance">
            Lost & Found Hub is a community-driven platform dedicated to helping people recover their lost items and assist others in reuniting belongings with their rightful owners.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Mission</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                We believe that losing something valuable can be a stressful and disheartening experience. Our mission is to create a simple, accessible platform that connects people who have found items with those searching for them.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                By leveraging the power of community and technology, we make it easier for people to post about lost and found items, search for their belongings, and help reunite objects with their owners.
              </p>
              <p className="text-foreground/70 leading-relaxed">
                We're committed to building a trustworthy platform where every person feels safe and supported in their journey to recover what matters to them.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <ValueCard
                icon={<Heart className="text-primary" size={32} />}
                title="Compassion"
                description="We care about reuniting people with their belongings"
              />
              <ValueCard
                icon={<Users className="text-primary" size={32} />}
                title="Community"
                description="Building trust and support among users"
              />
              <ValueCard
                icon={<Target className="text-primary" size={32} />}
                title="Reliability"
                description="Creating a dependable platform for all"
              />
              <ValueCard
                icon={<Globe className="text-primary" size={32} />}
                title="Accessibility"
                description="Available to everyone, everywhere"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Our Impact</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <ImpactCard number="15,000+" label="Items Posted" />
            <ImpactCard number="8,500+" label="Items Recovered" />
            <ImpactCard number="50,000+" label="Active Users" />
            <ImpactCard number="98%" label="Satisfaction Rate" />
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Meet Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <TeamMember
              name="Sarah Johnson"
              role="Founder & CEO"
              bio="Passionate about community solutions and lost item recovery"
              image="👩‍💼"
            />
            <TeamMember
              name="Michael Chen"
              role="CTO & Co-founder"
              bio="Tech innovator focused on building scalable platforms"
              image="👨‍💼"
            />
            <TeamMember
              name="Emma Rodriguez"
              role="Head of Community"
              bio="Dedicated to building trust and supporting our users"
              image="👩"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Community</h2>
          <p className="text-lg mb-8 opacity-90">
            Help us reunite people with their lost items. Whether you're looking for something or want to help others, we'd love to have you.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/signup" className="px-6 py-3 rounded-lg bg-white text-primary hover:bg-white/90 transition-colors font-medium">
              Get Started
            </Link>
            <Link href="/browse" className="px-6 py-3 rounded-lg border-2 border-white text-white hover:bg-white/10 transition-colors font-medium">
              Browse Items
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function ValueCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-card border border-border rounded-xl p-6 text-center">
      <div className="flex justify-center mb-3">{icon}</div>
      <h3 className="font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-foreground/70">{description}</p>
    </div>
  );
}

function ImpactCard({ number, label }: { number: string; label: string }) {
  return (
    <div className="bg-card border border-border rounded-xl p-8 text-center">
      <p className="text-4xl font-bold text-primary mb-2">{number}</p>
      <p className="text-foreground/70 font-medium">{label}</p>
    </div>
  );
}

function TeamMember({ name, role, bio, image }: { name: string; role: string; bio: string; image: string }) {
  return (
    <div className="bg-card border border-border rounded-xl p-6 text-center">
      <div className="text-6xl mb-4">{image}</div>
      <h3 className="font-semibold text-foreground text-lg mb-1">{name}</h3>
      <p className="text-primary font-medium text-sm mb-3">{role}</p>
      <p className="text-foreground/70 text-sm">{bio}</p>
    </div>
  );
}
