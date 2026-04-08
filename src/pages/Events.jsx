// @ts-nocheck
import React, { useState, useMemo, useEffect } from 'react';
import { localData } from '@/api/localData';
import { useQuery } from '@tanstack/react-query';
import { Loader2, Calendar } from 'lucide-react';
import EventCard from '@/components/events/EventCard';
import EventFilters from '@/components/events/EventFilters';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';

export default function Events() {
  const location = useLocation();

  const getInitialCategory = () => new URLSearchParams(location.search).get('category') || 'all';

  const [filters, setFilters] = useState({
    category: getInitialCategory(),
    continent: 'all',
    price: 'all',
    search: '',
  });

  useEffect(() => {
    const cat = new URLSearchParams(location.search).get('category') || 'all';
    setFilters(f => ({ ...f, category: cat }));
  }, [location.search]);

  const { data: events = [], isLoading } = useQuery({
    queryKey: ['events'],
    queryFn: () => localData.listEvents('-created_date', 50),
  });

  const { data: wishlist = [] } = useQuery({
    queryKey: ['wishlist'],
    queryFn: () => localData.listWishlist(),
  });

  const wishlistMap = {};
  wishlist.forEach(w => { wishlistMap[w.event_id] = w.id; });

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      if (filters.category !== 'all' && event.category !== filters.category) return false;
      if (filters.continent !== 'all' && event.continent !== filters.continent) return false;
      if (filters.price !== 'all') {
        const [min, max] = filters.price.split('-').map(Number);
        if (event.price_regular < min || event.price_regular > max) return false;
      }
      if (filters.search) {
        const search = filters.search.toLowerCase();
        const match = [event.title, event.artist, event.location, event.city, event.country]
          .filter(Boolean)
          .some(field => field.toLowerCase().includes(search));
        if (!match) return false;
      }
      return true;
    });
  }, [events, filters]);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-main border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-3 mb-2">
              <Calendar className="w-6 h-6 text-primary" />
              <h1 className="text-3xl sm:text-4xl font-heading font-bold text-foreground">All Events</h1>
            </div>
            <p className="text-muted-foreground">
              Discover amazing events across 4 continents
            </p>
          </motion.div>
        </div>
      </div>

      {/* Filters + Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <EventFilters filters={filters} setFilters={setFilters} />

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No events found matching your filters.</p>
          </div>
        ) : (
          <>
            <p className="text-sm text-muted-foreground mt-6 mb-4">
              {filteredEvents.length} event{filteredEvents.length !== 1 ? 's' : ''} found
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  isWishlisted={!!wishlistMap[event.id]}
                  wishlistId={wishlistMap[event.id]}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}