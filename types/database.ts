// Database types are self-contained in this file

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      estates: {
        Row: {
          id: string;
          slug: string;
          title: Json;
          description: Json;
          location: string;
          price_per_night: number;
          images: string[];
          features: Json;
          airbnb_url: string | null;
          is_featured: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title: Json;
          description: Json;
          location: string;
          price_per_night?: number;
          images?: string[];
          features?: Json;
          airbnb_url?: string | null;
          is_featured?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          title?: Json;
          description?: Json;
          location?: string;
          price_per_night?: number;
          images?: string[];
          features?: Json;
          airbnb_url?: string | null;
          is_featured?: boolean;
          created_at?: string;
        };
      };
      content_pages: {
        Row: {
          slug: string;
          title: Json;
          content: Json;
          meta_description: Json;
          updated_at: string;
        };
        Insert: {
          slug: string;
          title: Json;
          content: Json;
          meta_description: Json;
          updated_at?: string;
        };
        Update: {
          slug?: string;
          title?: Json;
          content?: Json;
          meta_description?: Json;
          updated_at?: string;
        };
      };
    };
  };
}
