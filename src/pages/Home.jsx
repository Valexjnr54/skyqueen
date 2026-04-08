// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { localData } from '@/api/localData';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, Sparkles, Ticket, Star, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import CategoryCards from '@/components/events/CategoryCards';
import EventCard from '@/components/events/EventCard';

const heroSlides = [
  { line1: 'SkyQueens Events', line2: '& Tickets', accent: '& Tickets' },
  { line1: 'Experience Events', line2: 'Like Royalty', accent: 'Like Royalty' },
  { line1: 'Concerts, Festivals', line2: '& More', accent: '& More' },
  { line1: 'Live Events Across', line2: 'The Globe', accent: 'The Globe' },
];

export default function Home() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setSlideIndex((i) => (i + 1) % heroSlides.length);
        setVisible(true);
      }, 400);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const { data: events = [] } = useQuery({
    queryKey: ['events-featured'],
    queryFn: () => localData.listEvents('-created_date', 8),
  });

  const { data: wishlist = [] } = useQuery({
    queryKey: ['wishlist'],
    queryFn: () => localData.listWishlist(),
  });

  const wishlistMap = {};
  wishlist.forEach(w => { wishlistMap[w.event_id] = w.id; });

  const trendingEvents = events.filter(e => e.is_trending);
  const featuredEvents = events.slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://media.base44.com/images/public/69cc33f7ef5014c06c695859/c02319be0_generated_a94d85b9.png"
            alt="Concert atmosphere"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-transparent to-pink-900/20" />
        </div>

        {/* Decorative orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-600/15 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-40 right-20 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl animate-float" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                <Crown className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">Premium Events Worldwide</span>
              </div>
            </div>

            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-heading font-bold leading-tight mb-6 transition-all duration-400"
              style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(12px)', transition: 'opacity 0.4s ease, transform 0.4s ease' }}
            >
              {heroSlides[slideIndex].line1}{' '}
              <span className="text-gradient">{heroSlides[slideIndex].line2}</span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mb-8 leading-relaxed">
              Discover world-class concerts, festivals, sports events, and exclusive parties across USA, Europe, Asia, and Africa.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/events">
                <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0 glow-purple text-base px-8 h-12 w-full sm:w-auto">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Browse Events
                </Button>
              </Link>
              <Link to="/events">
                <Button size="lg" variant="outline" className="border-primary/30 text-foreground hover:bg-primary/10 text-base px-8 h-12 w-full sm:w-auto">
                  <Ticket className="w-5 h-5 mr-2" />
                  Buy Tickets
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-12">
              {[
                { num: '500+', label: 'Events' },
                { num: '4', label: 'Continents' },
                { num: '50K+', label: 'Tickets Sold' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-gradient">{stat.num}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-foreground">Browse Categories</h2>
              <p className="text-muted-foreground mt-1">Find your perfect event experience</p>
            </div>
          </div>
          <CategoryCards />
        </motion.div>
      </section>

      {/* Trending Events */}
      {trendingEvents.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                  <Star className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-heading font-bold text-foreground">Hot Events</h2>
                  <p className="text-muted-foreground text-sm">Don't miss these trending events</p>
                </div>
              </div>
              <Link to="/events" className="text-sm text-primary hover:underline flex items-center gap-1">
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {trendingEvents.slice(0, 3).map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  isWishlisted={!!wishlistMap[event.id]}
                  wishlistId={wishlistMap[event.id]}
                />
              ))}
            </div>
          </motion.div>
        </section>
      )}

      {/* Featured Events */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-foreground">Featured Events</h2>
              <p className="text-muted-foreground mt-1">Upcoming events across the globe</p>
            </div>
            <Link to="/events" className="text-sm text-primary hover:underline flex items-center gap-1">
              See all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                isWishlisted={!!wishlistMap[event.id]}
                wishlistId={wishlistMap[event.id]}
              />
            ))}
          </div>
        </motion.div>
      </section>

      {/* Terms Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
        <div className="rounded-xl border border-primary/20 bg-primary/5 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
          <p className="text-muted-foreground text-center sm:text-left">
            By using SkyQueens, you agree to our{' '}
            <Link to="/terms" className="text-primary font-medium hover:underline">Terms of Service & Refund Policy</Link>.
            All ticket sales are final. Refunds apply only in eligible cases.
          </p>
          <Link to="/terms" className="shrink-0 text-primary font-semibold hover:underline whitespace-nowrap">
            Read Full Policy →
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-2xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          <div className="relative px-8 py-16 text-center">
            <img
              src="https://media.base44.com/images/public/69cc33f7ef5014c06c695859/5f067bad4_70a8a1f4-0ec3-4e17-8efa-6b7e385c1779.png"
              alt="SkyQueens"
              className="h-20 w-auto mx-auto mb-4 drop-shadow-xl brightness-200"
            />
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-4">
              Ready for Your Next Adventure?
            </h2>
            <p className="text-white/80 max-w-lg mx-auto mb-8">
              Join thousands of event-goers who experience premium events with SkyQueens.
            </p>
            <Link to="/events">
              <Button size="lg" className="bg-white text-purple-700 hover:bg-white/90 font-semibold px-8">
                Explore All Events
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}