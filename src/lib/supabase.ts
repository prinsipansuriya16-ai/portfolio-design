import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!supabaseUrl || !supabaseAnonKey) {
  // Fail loudly in dev rather than silently hitting undefined endpoints.
  throw new Error(
    "Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY. Check your .env file."
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

// The ONLY email allowed into the admin dashboard.
// Keep this in sync with the RLS policies in supabase/schema.sql.
export const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL as string;

// ---------------------------------------------------------------------------
// Shared types
// ---------------------------------------------------------------------------
export interface Skill {
  id: string;
  title: string;
  slug: string;
  cover_image_url: string | null;
  display_order: number;
  is_published: boolean;
  created_at: string;
}

export interface Project {
  id: string;
  skill_id: string;
  title: string;
  description: string | null;
  external_link: string | null;
  cover_image_url: string | null;
  display_order: number;
  is_published: boolean;
  created_at: string;
}

export interface ProjectMedia {
  id: string;
  project_id: string;
  file_url: string;
  file_type: "image" | "pdf" | "link";
  display_order: number;
  created_at: string;
}

// ---------------------------------------------------------------------------
// Storage helper: upload a file to the portfolio-assets bucket and return
// its public URL.
// ---------------------------------------------------------------------------
export async function uploadToPortfolioBucket(
  file: File,
  folder: string
): Promise<string> {
  const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const path = `${folder}/${Date.now()}-${cleanName}`;

  const { error } = await supabase.storage
    .from("portfolio-assets")
    .upload(path, file, { upsert: false });

  if (error) throw error;

  const { data } = supabase.storage.from("portfolio-assets").getPublicUrl(path);
  return data.publicUrl;
}
