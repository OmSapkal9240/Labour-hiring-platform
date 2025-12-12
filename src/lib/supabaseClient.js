import { createClient } from '@supabase/supabase-js';

// IMPORTANT: Replace with your actual Supabase URL and Anon Key from your Supabase project settings
const supabaseUrl = 'https://itnmjrsqvqtabnwavzip.supabase.co';
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml0bm1qcnNxdnF0YWJud2F2emlwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIwMTUzOTUsImV4cCI6MjA3NzU5MTM5NX0.5wilWVac8SKDTNMXsyIydnV_v0QxiYQ0laG01epczZU";

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase URL and Anon Key are required. Please update them in src/lib/supabaseClient.js');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
