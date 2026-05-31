/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  tags?: string[];
  isVegan?: boolean;
  isGlutenFree?: boolean;
}

export interface MenuSection {
  category: string;
  items: MenuItem[];
}

export interface CafeEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  description: string;
  type: 'live-music' | 'sports' | 'workshop' | 'barista';
  tag: string;
}

export interface ReservationData {
  fullName: string;
  email: string;
  phone: string;
  date: string;
  timeSlot: string;
  guests: number;
  occasion: string;
  specialRequests: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}
