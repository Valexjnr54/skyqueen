// @ts-nocheck
import React, { useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { localData } from '@/api/localData';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, CreditCard, Shield, Lock, Loader2, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { format } from 'date-fns';

export default function Checkout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const eventId = searchParams.get('eventId');
  const tier = searchParams.get('tier') || 'regular';
  const parsedQuantity = Number.parseInt(searchParams.get('quantity') || '1', 10);
  const quantity = Number.isNaN(parsedQuantity) ? 1 : Math.max(1, parsedQuantity);

  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [ticketId, setTicketId] = useState(null);

  const { data: event, isLoading } = useQuery({
    queryKey: ['event', eventId],
    queryFn: () => localData.getEventById(eventId),
    enabled: Boolean(eventId),
  });

  if (!eventId) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-heading font-bold text-foreground mb-2">Checkout link is incomplete</h1>
          <p className="text-muted-foreground mb-6">
            Choose an event first so we can load the correct ticket details.
          </p>
          <Button onClick={() => navigate('/events')} className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
            Browse Events
          </Button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-heading font-bold text-foreground mb-2">Event not found</h1>
          <p className="text-muted-foreground mb-6">
            This checkout link points to an event that is no longer available.
          </p>
          <Button variant="outline" onClick={() => navigate('/events')}>
            Back to Events
          </Button>
        </div>
      </div>
    );
  }

  const priceFieldMap = { regular: 'price_regular', vip: 'price_vip', backstage: 'price_backstage' };
  const unitPrice = event[priceFieldMap[tier]] || event.price_regular;
  const discount = event.discount_percent || 0;
  const discountedPrice = unitPrice * (1 - discount / 100);
  const totalPrice = discountedPrice * quantity;

  const generateTicketCode = () => {
    return 'SQ-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).substring(2, 6).toUpperCase();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      toast.error('Please fill in your name and email');
      return;
    }
    if (!agreedToTerms) {
      toast.error('Please agree to the Terms of Service & Refund Policy');
      return;
    }
    setProcessing(true);

    try {
      const ticketData = {
        event_id: event.id,
        event_title: event.title,
        event_date: event.date,
        event_location: `${event.location}, ${event.city}`,
        event_image_url: event.image_url,
        ticket_type: tier,
        quantity,
        unit_price: discountedPrice,
        total_price: totalPrice,
        discount_applied: discount,
        buyer_name: form.name,
        buyer_email: form.email,
        buyer_phone: form.phone,
        ticket_code: generateTicketCode(),
        status: 'confirmed',
      };

      const created = await localData.createTicket(ticketData);

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['tickets'] }),
        queryClient.invalidateQueries({ queryKey: ['events'] }),
        queryClient.invalidateQueries({ queryKey: ['events-featured'] }),
        queryClient.invalidateQueries({ queryKey: ['event', event.id] }),
      ]);

      setTicketId(created.ticket_code || created.id);
      setSuccess(true);
      toast.success('Purchase completed successfully.');
    } catch {
      toast.error('We could not complete your purchase. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-20 h-20 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-heading font-bold text-foreground mb-2">You're All Set! 🎉</h2>
          <p className="text-muted-foreground mb-8">
            Your tickets for <span className="text-primary">{event.title}</span> have been confirmed.
          </p>
          {ticketId && (
            <p className="text-sm text-muted-foreground mb-6">
              Ticket reference: <span className="font-mono text-foreground">{ticketId}</span>
            </p>
          )}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {/* @ts-ignore */}
            <Button
              onClick={() => navigate('/my-tickets')}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0"
            >
              View My Tickets
            </Button>
            {/* @ts-ignore */}
            <Button variant="outline" onClick={() => navigate('/events')}>
              Browse More Events
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6 text-muted-foreground"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </Button>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-heading font-bold text-foreground mb-8">Checkout</h1>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="p-6 rounded-xl bg-card border border-border/50">
                <h3 className="text-lg font-semibold text-foreground mb-6">Your Details</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="John Doe"
                      className="bg-secondary border-border/50 mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="john@example.com"
                      className="bg-secondary border-border/50 mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+1 (555) 123-4567"
                      className="bg-secondary border-border/50 mt-1"
                    />
                  </div>

                  {/* Payment placeholder */}
                  <div className="mt-8 p-4 rounded-lg bg-secondary/50 border border-border/30">
                    <div className="flex items-center gap-2 mb-3">
                      <CreditCard className="w-5 h-5 text-primary" />
                      <span className="font-medium text-foreground">Payment</span>
                    </div>
                    <div className="flex gap-3 mb-3">
                      {['Stripe', 'PayPal', 'Crypto'].map((method) => (
                        <Badge key={method} variant="secondary" className="text-xs cursor-pointer hover:bg-primary/10">
                          {method}
                        </Badge>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Payment will be processed securely. Demo mode — click "Complete Purchase" to simulate.
                    </p>
                  </div>

                  <Button
                    type="submit"
                    disabled={processing}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0 glow-purple h-12 text-base font-semibold mt-4"
                  >
                    {processing ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4 mr-2" />
                        Complete Purchase — ${totalPrice.toFixed(2)}
                      </>
                    )}
                  </Button>

                  {/* Terms Agreement */}
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/40 border border-border/30">
                    <input
                      type="checkbox"
                      id="terms"
                      checked={agreedToTerms}
                      onChange={(e) => setAgreedToTerms(e.target.checked)}
                      className="mt-0.5 accent-purple-500 w-4 h-4 shrink-0 cursor-pointer"
                    />
                    <label htmlFor="terms" className="text-xs text-muted-foreground cursor-pointer leading-relaxed">
                      I have read and agree to the{' '}
                      <Link to="/terms" target="_blank" className="text-primary hover:underline font-medium">
                        Terms of Service & Refund Policy
                      </Link>
                      . I understand all ticket sales are final and non-refundable except in eligible cases.
                    </label>
                  </div>

                  <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                    <Shield className="w-3 h-3" />
                    <span>256-bit SSL encrypted • Secure checkout</span>
                  </div>
                </form>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-2">
              <div className="p-6 rounded-xl bg-card border border-border/50 sticky top-24">
                <h3 className="text-lg font-semibold text-foreground mb-4">Order Summary</h3>

                <div className="rounded-lg overflow-hidden mb-4">
                  <img
                    src={event.image_url || 'https://media.base44.com/images/public/69cc33f7ef5014c06c695859/c02319be0_generated_a94d85b9.png'}
                    alt={event.title}
                    className="w-full h-32 object-cover"
                  />
                </div>

                <h4 className="font-semibold text-foreground">{event.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  {event.date ? format(new Date(event.date), 'MMM d, yyyy • h:mm a') : 'TBA'}
                </p>
                <p className="text-sm text-muted-foreground">{event.location}, {event.city}</p>

                <div className="mt-4 pt-4 border-t border-border/50 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground capitalize">{tier} × {quantity}</span>
                    <span className="text-foreground">${(discountedPrice * quantity).toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm text-green-400">
                      <span>Discount ({discount}%)</span>
                      <span>-${(unitPrice * quantity * discount / 100).toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold pt-2 border-t border-border/50">
                    <span className="text-foreground">Total</span>
                    <span className="text-gradient text-xl">${totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
