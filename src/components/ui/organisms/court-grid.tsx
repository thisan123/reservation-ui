"use client";

import React, { useState } from 'react';
import { CourtCard } from '../molecules/court-card';
import { Input } from '../atoms/input';
import { Button } from '../atoms/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../atoms/select';
import { Filter, Search } from 'lucide-react';
import { Court } from '@/types/tennis';

export interface CourtGridProps {
  courts: Court[];
  onBookCourt: (courtId: string) => void;
  onViewCourtDetails: (courtId: string) => void;
  className?: string;
}

export const CourtGrid: React.FC<CourtGridProps> = ({
  courts,
  onBookCourt,
  onViewCourtDetails,
  className
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [surfaceFilter, setSurfaceFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredCourts = courts.filter(court => {
    const matchesSearch = court.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSurface = surfaceFilter === 'all' || court.surface === surfaceFilter;
    const matchesType = typeFilter === 'all' || court.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || court.status === statusFilter;
    
    return matchesSearch && matchesSurface && matchesType && matchesStatus;
  });

  return (
    <div className={className}>
      {/* Filters */}
      <div className="mb-6 space-y-4">
        <div className="flex items-center gap-2">
          <Search className="w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search courts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-sm"
          />
        </div>
        
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            <span className="text-sm font-medium">Filters:</span>
          </div>
          
          <Select value={surfaceFilter} onValueChange={setSurfaceFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Surface" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Surfaces</SelectItem>
              <SelectItem value="clay">Clay</SelectItem>
              <SelectItem value="hard">Hard</SelectItem>
              <SelectItem value="grass">Grass</SelectItem>
              <SelectItem value="synthetic">Synthetic</SelectItem>
            </SelectContent>
          </Select>

          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="indoor">Indoor</SelectItem>
              <SelectItem value="outdoor">Outdoor</SelectItem>
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="available">Available</SelectItem>
              <SelectItem value="occupied">Occupied</SelectItem>
              <SelectItem value="maintenance">Maintenance</SelectItem>
            </SelectContent>
          </Select>

          {(searchTerm || surfaceFilter !== 'all' || typeFilter !== 'all' || statusFilter !== 'all') && (
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => {
                setSearchTerm('');
                setSurfaceFilter('all');
                setTypeFilter('all');
                setStatusFilter('all');
              }}
            >
              Clear Filters
            </Button>
          )}
        </div>
      </div>

      {/* Results Summary */}
      <div className="mb-4 text-sm text-muted-foreground">
        Showing {filteredCourts.length} of {courts.length} courts
      </div>

      {/* Courts Grid */}
      {filteredCourts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCourts.map(court => (
            <CourtCard
              key={court.id}
              court={court}
              onBook={onBookCourt}
              onViewDetails={onViewCourtDetails}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-muted-foreground mb-4">
            No courts found matching your criteria
          </div>
          <Button 
            variant="outline" 
            onClick={() => {
              setSearchTerm('');
              setSurfaceFilter('all');
              setTypeFilter('all');
              setStatusFilter('all');
            }}
          >
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
};
