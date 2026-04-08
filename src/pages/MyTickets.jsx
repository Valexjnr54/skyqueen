// @ts-nocheck
import React from 'react';
import { localData } from '@/api/localData';
import { useQuery } from '@tanstack/react-query';
import { Loader2, Ticket, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import DigitalTicket from '@/components/tickets/DigitalTicket';

export default function MyTickets() {
  const { data: tickets = [], isLoading } = useQuery({
    queryKey: ['tickets'],
    queryFn: () => localData.listTickets(),
  });

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-main border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-3 mb-2">
            <Ticket className="w-6 h-6 text-primary" />
            <h1 className="text-3xl sm:text-4xl font-heading font-bold text-foreground">My Tickets</h1>
          </div>
          <p className="text-muted-foreground">Your digital tickets for upcoming events</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : tickets.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <Ticket className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No Tickets Yet</h3>
            <p className="text-muted-foreground mb-6">Browse events and get your first ticket!</p>
            <Link to="/events">
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
                Browse Events <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tickets.map((ticket, i) => (
              <motion.div
                key={ticket.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex justify-center"
              >
                <DigitalTicket ticket={ticket} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}