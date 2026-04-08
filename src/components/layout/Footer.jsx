import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, Youtube, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { localData } from '@/api/localData';
import { toast } from 'sonner';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    await localData.createNewsletter(email);
    toast.success('Welcome to the SkyQueens family! 👑');
    setEmail('');
    setLoading(false);
  };

  return (
    <footer className="bg-card/50 border-t border-border/50 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <img
                src="https://media.base44.com/images/public/69cc33f7ef5014c06c695859/5f067bad4_70a8a1f4-0ec3-4e17-8efa-6b7e385c1779.png"
                alt="SkyQueens Events & Tickets"
                className="h-16 w-auto drop-shadow-lg"
              />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Premium event experiences across the globe. Concerts, festivals, sports, and more.
            </p>
            <div className="flex gap-3 mt-4">
              {[[Instagram, 'instagram'], [Twitter, 'twitter'], [Facebook, 'facebook'], [Youtube, 'youtube']].map(([Icon, key]) => (
                <button key={key} className="w-9 h-9 rounded-lg bg-secondary hover:bg-primary/20 flex items-center justify-center transition-all duration-300 text-muted-foreground hover:text-primary">
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <div className="space-y-2">
              {[
                { label: 'All Events', path: '/events' },
                { label: 'My Tickets', path: '/my-tickets' },
                { label: 'Wishlist', path: '/wishlist' },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Categories</h4>
            <div className="space-y-2">
              {['Concerts', 'Festivals', 'Sports', 'Parties', 'Shows'].map((cat) => (
                <Link
                  key={cat}
                  to={`/events?category=${cat.toLowerCase()}`}
                  className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Stay Updated</h4>
            <p className="text-sm text-muted-foreground mb-4">Get exclusive deals and event updates.</p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-secondary border-border/50 text-sm"
              />
              <Button
                type="submit"
                size="icon"
                disabled={loading}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0 shrink-0"
              >
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
          <span>© {new Date().getFullYear()} SkyQueens Events & Tickets. All rights reserved.</span>
          <Link to="/terms" className="hover:text-primary transition-colors underline underline-offset-2">
            Terms of Service & Refund Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}