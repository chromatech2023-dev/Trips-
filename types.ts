import React from 'react';

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface Review {
  id: string;
  author: string;
  date: string;
  rating: number;
  content: string;
  avatar: string;
}

export type AgencyStatus = 'approved' | 'pending' | 'rejected' | 'suspended';

export interface Agency {
  id?: string; // Added optional ID for admin management
  name: string;
  owner?: string; // Added for admin
  email?: string; // Added for admin
  phone?: string; // Added for admin
  logo: string;
  rating: number;
  verified: boolean;
  joined: string;
  location?: string; // Added for admin
  status?: AgencyStatus; // Added for admin
  documents?: { name: string; url: string; type: 'pdf' | 'image' }[]; // Added for verification
  packagesCount?: number;
}

export interface TripPackage {
  id: string;
  title: string;
  location: string;
  price: number;
  currency: string;
  rating: number;
  reviews: number;
  duration: string;
  imageUrl: string;
  tags: string[];
  shortDescription?: string;
  // Extended fields for Details Page
  images?: string[];
  longDescription?: string;
  itinerary?: ItineraryDay[];
  inclusions?: string[];
  exclusions?: string[];
  agency?: Agency;
  reviewsList?: Review[];
  // Agency Management fields
  status?: 'published' | 'draft' | 'submitted' | 'rejected';
}

export interface Category {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface FilterState {
  priceRange: [number, number];
  duration: string[];
  tags: string[];
  minRating: boolean;
}

export type SortOption = 'recommended' | 'price_low' | 'price_high' | 'duration_short' | 'rating_high';

// --- Booking Flow Types ---

export type BookingStep = 'details' | 'booking' | 'checkout' | 'payment' | 'confirmation';

export interface TravelerInfo {
  id: string;
  firstName: string;
  lastName: string;
  gender: string;
  nationality: string;
  age: string;
}

export interface BookingData {
  packageId: string;
  date: string;
  guests: number;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  travelers: TravelerInfo[];
  totalPrice: number;
  bookingReference?: string;
}

// --- Dashboard Types ---

export type BookingStatus = 'confirmed' | 'pending' | 'cancelled' | 'completed' | 'upcoming' | 'failed';

export interface Booking {
  id: string;
  reference: string;
  packageId: string;
  packageTitle: string;
  packageImage: string;
  date: string; // Travel date
  bookingDate: string; // Date booked
  guests: number;
  totalPrice: number;
  currency: string;
  status: BookingStatus;
  travelers: TravelerInfo[];
  paymentStatus: 'paid' | 'unpaid' | 'refunded' | 'failed';
}

export interface AgencyBookingDetail extends Booking {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAvatar: string;
}

export interface AdminBookingDetail extends AgencyBookingDetail {
  agencyName: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  country?: string;
}

// --- Payout Types ---

export type PayoutStatus = 'pending' | 'processing' | 'paid' | 'failed';

export interface AdminPayout {
  id: string;
  agencyName: string;
  agencyId: string;
  amount: number; // Net amount to agency
  commission: number; // Platform fee
  grossTotal: number; // Total booking value
  status: PayoutStatus;
  date: string; // Scheduled or Paid date
  method: string; // e.g., 'Bank Transfer'
  bookingsCount: number;
  bankDetails?: {
    bankName: string;
    last4: string;
  };
}