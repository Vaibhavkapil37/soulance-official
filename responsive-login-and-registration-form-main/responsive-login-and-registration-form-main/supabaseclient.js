import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://tzotbvvdukxprphztcdk.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR6b3RidnZkdWt4cHJwaHp0Y2RrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMzMDc3MjAsImV4cCI6MjA2ODg4MzcyMH0.0NpO4lVRABT7ZNOKINEb1eb6hPRuwXVTqtu0MZwbEOY";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
