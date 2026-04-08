// @ts-nocheck
import React from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const categories = [
  { label: 'All Categories', value: 'all' },
  { label: 'Concerts', value: 'concerts' },
  { label: 'Festivals', value: 'festivals' },
  { label: 'Sports', value: 'sports' },
  { label: 'Parties', value: 'parties' },
  { label: 'Shows', value: 'shows' },
];

const continents = [
  { label: 'All Regions', value: 'all' },
  { label: 'North America', value: 'North America' },
  { label: 'Europe', value: 'Europe' },
  { label: 'Asia', value: 'Asia' },
  { label: 'Africa', value: 'Africa' },
];

const priceRanges = [
  { label: 'Any Price', value: 'all' },
  { label: 'Under $50', value: '0-50' },
  { label: '$50 - $100', value: '50-100' },
  { label: '$100 - $200', value: '100-200' },
  { label: '$200+', value: '200-99999' },
];

export default function EventFilters({ filters, setFilters }) {
  const hasActiveFilters = filters.category !== 'all' || filters.continent !== 'all' || filters.price !== 'all' || filters.search;

  const clearFilters = () => {
    setFilters({ category: 'all', continent: 'all', price: 'all', search: '' });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search events, artists, venues..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            className="pl-10 bg-card border-border/50 text-sm"
          />
        </div>

        <Select value={filters.category} onValueChange={(v) => setFilters({ ...filters, category: v })}>
          <SelectTrigger className="w-full sm:w-44 bg-card border-border/50">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((c) => (
              <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filters.continent} onValueChange={(v) => setFilters({ ...filters, continent: v })}>
          <SelectTrigger className="w-full sm:w-44 bg-card border-border/50">
            <SelectValue placeholder="Region" />
          </SelectTrigger>
          <SelectContent>
            {continents.map((c) => (
              <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filters.price} onValueChange={(v) => setFilters({ ...filters, price: v })}>
          <SelectTrigger className="w-full sm:w-44 bg-card border-border/50">
            <SelectValue placeholder="Price" />
          </SelectTrigger>
          <SelectContent>
            {priceRanges.map((p) => (
              <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {hasActiveFilters && (
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">Active filters:</span>
          {filters.category !== 'all' && (
            <Badge variant="secondary" className="text-xs capitalize">{filters.category}</Badge>
          )}
          {filters.continent !== 'all' && (
            <Badge variant="secondary" className="text-xs">{filters.continent}</Badge>
          )}
          {filters.price !== 'all' && (
            <Badge variant="secondary" className="text-xs">${filters.price.replace('-', ' - $')}</Badge>
          )}
          <Button variant="ghost" size="sm" onClick={clearFilters} className="text-xs text-muted-foreground h-6">
            <X className="w-3 h-3 mr-1" /> Clear
          </Button>
        </div>
      )}
    </div>
  );
}