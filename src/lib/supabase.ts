import { createClient } from '@supabase/supabase-js';
import type { SupabaseListingRow } from '../types/market';

export const SUPABASE_URL = 'https://vqprzrdtuxspbgjlyxrw.supabase.co';
export const SUPABASE_ANON_KEY = 'sb_publishable_aVjBxxe0YED6JQjy19SneQ_98W6b_Lf';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export interface FetchListingsResult {
  data: SupabaseListingRow[];
  fromSupabase: boolean;
  errorMessage?: string;
}

export async function fetchSupabaseListings(): Promise<FetchListingsResult> {
  try {
    const { data, error } = await supabase
      .from('listings')
      .select('id, title, price_krw, category, seller_name, campus_zone, urgency_badge, image_url, created_at')
      .order('created_at', { ascending: false });

    if (error) {
      return {
        data: [],
        fromSupabase: false,
        errorMessage: error.message,
      };
    }

    return {
      data: (data ?? []) as SupabaseListingRow[],
      fromSupabase: true,
    };
  } catch (err) {
    return {
      data: [],
      fromSupabase: false,
      errorMessage: err instanceof Error ? err.message : 'Supabase connection error',
    };
  }
}

export interface InsertListingPayload {
  title: string;
  price_krw: number;
  category: string;
  seller_name: string;
  campus_zone: string;
  urgency_badge: string | null;
  image_url: string | null;
}

export async function insertSupabaseListing(
  payload: InsertListingPayload
): Promise<{ row: SupabaseListingRow | null; synced: boolean; errorMessage?: string }> {
  try {
    const { data, error } = await supabase
      .from('listings')
      .insert([
        {
          title: payload.title,
          price_krw: payload.price_krw,
          category: payload.category,
          seller_name: payload.seller_name,
          campus_zone: payload.campus_zone,
          urgency_badge: payload.urgency_badge,
          image_url: payload.image_url,
        },
      ])
      .select('id, title, price_krw, category, seller_name, campus_zone, urgency_badge, image_url, created_at')
      .single();

    if (error || !data) {
      return {
        row: null,
        synced: false,
        errorMessage: error?.message ?? 'Insert returned no row',
      };
    }

    return {
      row: data as SupabaseListingRow,
      synced: true,
    };
  } catch (err) {
    return {
      row: null,
      synced: false,
      errorMessage: err instanceof Error ? err.message : 'Supabase insert error',
    };
  }
}
