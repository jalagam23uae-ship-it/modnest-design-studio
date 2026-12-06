import type { Database, Json } from '@/integrations/supabase/types';
export type Product = Database['public']['Tables']['products']['Row'];
export type Settings = Database['public']['Tables']['site_settings']['Row'];
export type Configuration = Record<string, string | string[]>;
export const currencies = ['USD','INR','AED','EUR'];
export const stages = ['New enquiry','Contacted','Consultation scheduled','Quotation sent','Negotiation','Order confirmed','Closed'];
export function layoutsFor(size: string) { return size === '20 ft' ? ['Studio'] : size === '30 ft' ? ['Studio','One bedroom'] : ['Studio','One bedroom','Two bedrooms']; }
export function rateAt(rates: Json, key: string): number | null { if (!rates || typeof rates !== 'object' || Array.isArray(rates)) return null; const value = rates[key]; return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : null; }
export function estimate(values: Array<number | null>) { return values.some(v => v === null) ? null : values.reduce<number>((total, v) => total + (v ?? 0), 0); }
export function money(value: number | null, currency: string) { return value === null ? 'Quote required' : new Intl.NumberFormat('en',{style:'currency',currency,maximumFractionDigits:0}).format(value); }
export function canCompare(selected: string[], id: string) { return selected.includes(id) || selected.length < 4; }
