import React from 'react';
import { Link } from 'react-router-dom';
import { Music, TreePalm, Trophy, PartyPopper, Theater } from 'lucide-react';
import { motion } from 'framer-motion';

const categories = [
  { name: 'Concerts', slug: 'concerts', icon: Music, gradient: 'from-purple-600 to-pink-600', hoverClass: 'hover:glow-purple' },
  { name: 'Festivals', slug: 'festivals', icon: TreePalm, gradient: 'from-amber-500 to-pink-600', hoverClass: 'hover:glow-gold' },
  { name: 'Sports', slug: 'sports', icon: Trophy, gradient: 'from-blue-600 to-purple-600', hoverClass: 'hover:glow-purple' },
  { name: 'Parties', slug: 'parties', icon: PartyPopper, gradient: 'from-pink-600 to-orange-500', hoverClass: 'hover:glow-pink' },
  { name: 'Shows', slug: 'shows', icon: Theater, gradient: 'from-indigo-600 to-blue-600', hoverClass: 'hover:glow-purple' },
];

export default function CategoryCards() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
      {categories.map((cat, i) => (
        <motion.div
          key={cat.slug}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
        >
          <Link to={`/events?category=${cat.slug}`}>
            <div className={`group relative p-6 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 text-center cursor-pointer ${cat.hoverClass}`}>
              <div className={`w-14 h-14 mx-auto mb-3 rounded-xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}>
                <cat.icon className="w-7 h-7 text-white" />
              </div>
              <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                {cat.name}
              </span>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
