import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://itnmjrsqvqtabnwavzip.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml0bm1qcnNxdnF0YWJud2F2emlwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIwMTUzOTUsImV4cCI6MjA3NzU5MTM5NX0.5wilWVac8SKDTNMXsyIydnV_v0QxiYQ0laG01epczZU';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
