import React from 'react';
import { MapPin, Calendar, User, Ticket as TicketIcon } from 'lucide-react';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';

export default function DigitalTicket({ ticket }) {
  const tierColors = {
    regular: 'from-blue-600 to-purple-600',
    vip: 'from-amber-500 to-orange-500',
    backstage: 'from-pink-600 to-purple-600',
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-card max-w-md w-full">
      {/* Header */}
      <div className={`bg-gradient-to-r ${tierColors[ticket.ticket_type] || 'from-purple-600 to-pink-600'} p-5`}>
        <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
            <img
              src="https://media.base44.com/images/public/69cc33f7ef5014c06c695859/5f067bad4_70a8a1f4-0ec3-4e17-8efa-6b7e385c1779.png"
              alt="SkyQueens"
              className="h-8 w-auto drop-shadow brightness-200"
            />
          </div>
          <Badge className="bg-white/20 text-white border-0 uppercase text-xs font-bold">
            {ticket.ticket_type}
          </Badge>
        </div>
        <h3 className="text-white font-bold text-lg leading-tight">{ticket.event_title}</h3>
      </div>

      {/* Tear line */}
      <div className="relative h-6 flex items-center">
        <div className="absolute left-0 w-3 h-6 bg-background rounded-r-full" />
        <div className="absolute right-0 w-3 h-6 bg-background rounded-l-full" />
        <div className="w-full border-t-2 border-dashed border-border/30 mx-4" />
      </div>

      {/* Details */}
      <div className="p-5 space-y-3">
        <div className="flex items-center gap-2 text-sm">
          <Calendar className="w-4 h-4 text-primary" />
          <span className="text-muted-foreground">
            {ticket.event_date ? format(new Date(ticket.event_date), 'EEEE, MMMM d, yyyy • h:mm a') : 'TBA'}
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="w-4 h-4 text-primary" />
          <span className="text-muted-foreground">{ticket.event_location}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <User className="w-4 h-4 text-primary" />
          <span className="text-muted-foreground">{ticket.buyer_name}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <TicketIcon className="w-4 h-4 text-primary" />
          <span className="text-muted-foreground">Qty: {ticket.quantity}</span>
        </div>

        {/* QR Code placeholder */}
        <div className="flex items-center justify-between pt-3 border-t border-border/30">
          <div>
            <p className="text-xs text-muted-foreground">Ticket ID</p>
            <p className="font-mono text-sm text-foreground">{ticket.ticket_code || ticket.id?.slice(0, 12)}</p>
          </div>
          <div className="w-20 h-20 bg-white rounded-lg p-1 flex items-center justify-center">
            {/* Simple QR pattern */}
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <rect x="0" y="0" width="100" height="100" fill="white" />
              {/* QR corner patterns */}
              <rect x="5" y="5" width="25" height="25" fill="black" rx="2" />
              <rect x="9" y="9" width="17" height="17" fill="white" rx="1" />
              <rect x="12" y="12" width="11" height="11" fill="black" rx="1" />
              <rect x="70" y="5" width="25" height="25" fill="black" rx="2" />
              <rect x="74" y="9" width="17" height="17" fill="white" rx="1" />
              <rect x="77" y="12" width="11" height="11" fill="black" rx="1" />
              <rect x="5" y="70" width="25" height="25" fill="black" rx="2" />
              <rect x="9" y="74" width="17" height="17" fill="white" rx="1" />
              <rect x="12" y="77" width="11" height="11" fill="black" rx="1" />
              {/* Data pattern */}
              {[35,40,45,50,55,60].map(x =>
                [35,40,45,50,55,60,65,70,75,80,85].map(y => (
                  (x + y) % 10 < 6 && <rect key={`${x}-${y}`} x={x} y={y} width="4" height="4" fill="black" rx="0.5" />
                ))
              )}
              {[5,10,15,20,25,35,40,45,50,55,60].map(x =>
                [35,40,45,50,55,60].map(y => (
                  (x * y) % 7 < 4 && <rect key={`b${x}-${y}`} x={x} y={y} width="4" height="4" fill="black" rx="0.5" />
                ))
              )}
            </svg>
          </div>
        </div>

        <div className="text-center pt-2">
          <Badge className={`bg-gradient-to-r ${tierColors[ticket.ticket_type] || 'from-purple-600 to-pink-600'} text-white border-0 text-xs`}>
            {ticket.status === 'confirmed' ? '✓ Confirmed' : ticket.status?.toUpperCase()}
          </Badge>
        </div>
      </div>
    </div>
  );
}