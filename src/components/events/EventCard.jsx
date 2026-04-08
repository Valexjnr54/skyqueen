import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Flame, Tag, Heart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { localData } from '@/api/localData';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

export default function EventCard({ event, isWishlisted, wishlistId }) {
  const queryClient = useQueryClient();

  const toggleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isWishlisted && wishlistId) {
      await localData.deleteWishlistItem(wishlistId);
      toast.success('Removed from wishlist');
    } else {
      await localData.createWishlistItem({ event_id: event.id, event_title: event.title });
      toast.success('Added to wishlist!');
    }
    queryClient.invalidateQueries({ queryKey: ['wishlist'] });
  };

  const categoryGradients = {
    concerts: 'from-purple-600 to-pink-600',
    festivals: 'from-amber-500 to-pink-600',
    sports: 'from-blue-600 to-purple-600',
    parties: 'from-pink-600 to-orange-500',
    shows: 'from-indigo-600 to-blue-600',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <Link to={`/events/${event.id}`}>
        <div className="group relative bg-card rounded-xl border border-border/50 overflow-hidden hover:border-primary/30 transition-all duration-500 hover:glow-purple">
          {/* Image */}
          <div className="relative h-48 overflow-hidden">
            <img
              src={event.image_url || 'https://media.base44.com/images/public/69cc33f7ef5014c06c695859/c02319be0_generated_a94d85b9.png'}
              alt={event.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
            
            {/* Badges */}
            <div className="absolute top-3 left-3 flex gap-2">
              {event.is_trending && (
                <Badge variant="secondary" className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0 text-xs">
                  <Flame className="w-3 h-3 mr-1" /> Hot
                </Badge>
              )}
              {event.discount_label && (
                <Badge variant="secondary" className="bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0 text-xs">
                  <Tag className="w-3 h-3 mr-1" /> {event.discount_label}
                </Badge>
              )}
            </div>

            {/* Wishlist */}
            <button
              onClick={toggleWishlist}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-background/60 backdrop-blur-sm flex items-center justify-center transition-all hover:bg-background/80"
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-accent text-accent' : 'text-foreground'}`} />
            </button>

            {/* Category */}
            <div className="absolute bottom-3 left-3">
              <Badge variant="secondary" className={`bg-gradient-to-r ${categoryGradients[event.category] || 'from-purple-600 to-pink-600'} text-white border-0 text-xs capitalize`}>
                {event.category}
              </Badge>
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1 mb-2">
              {event.title}
            </h3>
            {event.artist && (
              <p className="text-sm text-primary/80 mb-2">{event.artist}</p>
            )}
            <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>{event.date ? format(new Date(event.date), 'MMM d, yyyy • h:mm a') : 'TBA'}</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
              <MapPin className="w-3.5 h-3.5" />
              <span className="line-clamp-1">{event.location}, {event.city}</span>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-border/50">
              <div>
                <span className="text-xs text-muted-foreground">From</span>
                <p className="text-lg font-bold text-gradient">${event.price_regular}</p>
              </div>
              {/* @ts-ignore */}
              <Button size="sm" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0 text-xs hover:from-purple-700 hover:to-pink-700">
                Buy Ticket
              </Button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}