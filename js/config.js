// ==========================================
// STORE CONFIGURATION & API KEYS
// Note: These keys are safe to be public as per 
// Supabase Anon Keys & Cloudinary Unsigned Upload rules.
// ==========================================

const CONFIG = {
  // SUPABASE CONFIG
  SUPABASE_URL: 'https://txucymohisudhnvzrdeq.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR4dWN5bW9oaXN1ZGhudnpyZGVxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE3ODY1OTUsImV4cCI6MjA5NzM2MjU5NX0.EOXYbm9xdb8w_tjbEPGHjNB5-eBEr-pLl2orpTXOWZ4',
  
  // CLOUDINARY CONFIG
  CLOUDINARY_UPLOAD_URL: 'https://api.cloudinary.com/v1_1/dplgrdf2f/image/upload',
  CLOUDINARY_UPLOAD_PRESET: 'Sri_Satya_Sports'
};

// Initialize Supabase Client globally if the SDK is loaded
let supabaseClient = null;
if (typeof supabase !== 'undefined') {
  supabaseClient = supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY);
}
