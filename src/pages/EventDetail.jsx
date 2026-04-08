// @ts-nocheck
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { localData } from '@/api/localData';
import { useQuery } from '@tanstack/react-query';
import { MapPin, Calendar, Users, Tag, Flame, ArrowLeft, Shield, Star, Zap, Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { motion } from 'framer-motion';
import CountdownTimer from '@/components/events/CountdownTimer';

const tiers = [
  { key: 'regular', label: 'Regular', icon: Star, desc: 'General admission access', priceField: 'price_regular' },
  { key: 'vip', label: 'VIP', icon: Zap, desc: 'Priority access + VIP lounge', priceField: 'price_vip' },
  { key: 'backstage', label: 'Backstage', icon: Shield, desc: 'All-access pass + meet & greet', priceField: 'price_backstage' },
];

export default function EventDetail() {
  const { id: eventId } = useParams();
  const navigate = useNavigate();

  const [selectedTier, setSelectedTier] = useState('regular');
  const [quantity, setQuantity] = useState(1);

  const { data: event, isLoading } = useQuery({
    queryKey: ['event', eventId],
    queryFn: () => localData.getEventById(eventId),
    enabled: Boolean(eventId),
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <p className="text-muted-foreground">Event not found</p>
        <Button onClick={() => navigate('/events')} variant="outline">Back to Events</Button>
      </div>
    );
  }

  const selectedTierData = tiers.find(t => t.key === selectedTier);
  const unitPrice = event[selectedTierData?.priceField] || event.price_regular;
  const discount = event.discount_percent || 0;
  const discountedPrice = unitPrice * (1 - discount / 100);
  const totalPrice = discountedPrice * quantity;

  const handleBuyTicket = () => {
    const params = new URLSearchParams({
      eventId: event.id,
      tier: selectedTier,
      quantity: quantity.toString(),
    });
    navigate(`/checkout?${params.toString()}`);
  };

  const isFuture = new Date(event.date) > new Date();

  return (
    <div className="min-h-screen">
      {/* Banner */}
      <div className="relative h-[50vh] min-h-[400px]">
        <img
          src={event.image_url || 'https://media.base44.com/images/public/69cc33f7ef5014c06c695859/c02319be0_generated_a94d85b9.png'}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-pink-900/20" />

        {/* Back button */}
        <div className="absolute top-6 left-6">
          <Button
            variant="ghost"
            onClick={() => navigate('/events')}
            className="bg-background/50 backdrop-blur-sm hover:bg-background/70"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Button>
        </div>

        {/* Badges */}
        <div className="absolute top-6 right-6 flex gap-2">
          {event.is_trending && (
            <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0">
              <Flame className="w-3 h-3 mr-1" /> Trending
            </Badge>
          )}
          {event.discount_label && (
            <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0">
              <Tag className="w-3 h-3 mr-1" /> {event.discount_label}
            </Badge>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left - Details */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Badge className="bg-primary/10 text-primary border-primary/20 capitalize mb-3">{event.category}</Badge>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-2">
                {event.title}
              </h1>
              {event.artist && (
                <p className="text-xl text-primary mb-4">{event.artist}</p>
              )}

              <div className="flex flex-wrap gap-4 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span>{event.date ? format(new Date(event.date), 'EEEE, MMMM d, yyyy • h:mm a') : 'TBA'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>{event.location}, {event.city}, {event.country}</span>
                </div>
                {event.capacity && (
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" />
                    <span>{event.capacity.toLocaleString()} capacity</span>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Countdown */}
            {isFuture && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="p-6 rounded-xl bg-card border border-border/50"
              >
                <p className="text-sm text-muted-foreground mb-3">Event starts in</p>
                <CountdownTimer targetDate={event.date} />
              </motion.div>
            )}

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-6 rounded-xl bg-card border border-border/50"
            >
              <h3 className="text-lg font-semibold text-foreground mb-3">About This Event</h3>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {event.description || 'An amazing event experience awaits you. More details coming soon!'}
              </p>
            </motion.div>
          </div>

          {/* Right - Ticket Selection */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-6 rounded-xl bg-card border border-border/50 sticky top-24"
            >
              <h3 className="text-lg font-semibold text-foreground mb-4">Select Tickets</h3>

              {/* Tier Selection */}
              <div className="space-y-3 mb-6">
                {tiers.map((tier) => {
                  const price = event[tier.priceField];
                  if (!price) return null;
                  const Icon = tier.icon;
                  return (
                    <button
                      key={tier.key}
                      onClick={() => setSelectedTier(tier.key)}
                      className={`w-full p-4 rounded-lg border text-left transition-all duration-300 ${
                        selectedTier === tier.key
                          ? 'border-primary bg-primary/10 glow-purple'
                          : 'border-border/50 bg-secondary/50 hover:border-primary/30'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Icon className={`w-5 h-5 ${selectedTier === tier.key ? 'text-primary' : 'text-muted-foreground'}`} />
                          <div>
                            <p className="font-medium text-foreground">{tier.label}</p>
                            <p className="text-xs text-muted-foreground">{tier.desc}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          {discount > 0 && (
                            <p className="text-xs text-muted-foreground line-through">${price}</p>
                          )}
                          <p className="font-bold text-gradient">${(price * (1 - discount / 100)).toFixed(0)}</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Quantity */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-sm text-muted-foreground">Quantity</span>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    className="w-8 h-8"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="w-8 text-center font-bold text-foreground">{quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="w-8 h-8"
                    onClick={() => setQuantity(Math.min(10, quantity + 1))}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Total */}
              <div className="p-4 rounded-lg bg-secondary/50 mb-6">
                <div className="flex justify-between text-sm text-muted-foreground mb-1">
                  <span>{selectedTierData?.label} × {quantity}</span>
                  <span>${(discountedPrice * quantity).toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-sm text-green-400 mb-1">
                    <span>Discount ({discount}% OFF)</span>
                    <span>-${(unitPrice * quantity * discount / 100).toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-foreground pt-2 border-t border-border/50 mt-2">
                  <span>Total</span>
                  <span className="text-gradient text-xl">${totalPrice.toFixed(2)}</span>
                </div>
              </div>

              <Button
                onClick={handleBuyTicket}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0 glow-purple h-12 text-base font-semibold"
              >
                Buy Ticket
              </Button>

              <p className="text-xs text-muted-foreground text-center mt-3">
                Secure checkout • Instant digital tickets
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
