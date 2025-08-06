import { createClient } from '@supabase/supabase-js'

const URL = 'https://neawslngwydaaxijwfky.supabase.co'

const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5lYXdzbG5nd3lkYWF4aWp3Zmt5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ0MzE5NzQsImV4cCI6MjA3MDAwNzk3NH0.Dl3-mdgAkIaZVSoi7b-jPDWSg-kxGYm-vg3Uq1t2hjg'

export const supabase = createClient(URL, API_KEY)
//const supabase = createClient(URL, API_KEY)
