import { createClient } from '@supabase/supabase-js'

// Configuration simple
const supabaseUrl = 'https://hupkvqkxtsnprmwudwvw.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh1cGt2cWt4dHNucHJtd3Vkd3Z3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM2MzAyMzMsImV4cCI6MjA3OTIwNjIzM30.M0Pv9CTWNHcXIOks3RQa7hzF2yjad1ruXD6o7ar2KAI'

const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase