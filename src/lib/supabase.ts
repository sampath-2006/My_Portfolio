import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export async function submitContactForm(data: {
  name: string;
  email: string;
  message: string;
}) {
  if (!supabase) {
    console.warn("Supabase not configured. Message logged locally:", data);
    return { success: true, fallback: true };
  }

  const { error } = await supabase.from("contacts").insert([
    {
      name: data.name,
      email: data.email,
      message: data.message,
      created_at: new Date().toISOString(),
    },
  ]);

  if (error) {
    console.error("Supabase error:", error);
    throw new Error("Failed to submit message");
  }

  return { success: true, fallback: false };
}
