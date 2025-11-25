import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'jsr:@supabase/supabase-js@2.49.8';
import * as kv from './kv_store.tsx';

const app = new Hono();

app.use('*', cors());
app.use('*', logger(console.log));

const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
);

// Signup endpoint
app.post('/make-server-cd542a07/signup', async (c) => {
  try {
    const { email, password, name } = await c.req.json();

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name },
      email_confirm: true, // Auto-confirm email since email server hasn't been configured
    });

    if (error) {
      console.log(`Error during signup: ${error.message}`);
      return c.json({ error: error.message }, 400);
    }

    return c.json({ success: true, user: data.user });
  } catch (error) {
    console.log(`Server error during signup: ${error}`);
    return c.json({ error: 'Server error during signup' }, 500);
  }
});

// Update user profile
app.post('/make-server-cd542a07/update-profile', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (!user || authError) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { name, avatarUrl } = await c.req.json();

    const { data, error } = await supabase.auth.admin.updateUserById(
      user.id,
      { user_metadata: { name, avatarUrl } }
    );

    if (error) {
      console.log(`Error updating profile: ${error.message}`);
      return c.json({ error: error.message }, 400);
    }

    return c.json({ success: true, user: data.user });
  } catch (error) {
    console.log(`Server error updating profile: ${error}`);
    return c.json({ error: 'Server error updating profile' }, 500);
  }
});

// Add favorite place
app.post('/make-server-cd542a07/favorites/add', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (!user || authError) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { placeId } = await c.req.json();
    const key = `favorites:${user.id}`;
    
    // Get current favorites
    const currentFavorites = await kv.get(key) || [];
    
    if (!currentFavorites.includes(placeId)) {
      currentFavorites.push(placeId);
      await kv.set(key, currentFavorites);
    }

    return c.json({ success: true, favorites: currentFavorites });
  } catch (error) {
    console.log(`Error adding favorite: ${error}`);
    return c.json({ error: 'Error adding favorite' }, 500);
  }
});

// Remove favorite place
app.post('/make-server-cd542a07/favorites/remove', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (!user || authError) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { placeId } = await c.req.json();
    const key = `favorites:${user.id}`;
    
    const currentFavorites = await kv.get(key) || [];
    const updatedFavorites = currentFavorites.filter((id: string) => id !== placeId);
    
    await kv.set(key, updatedFavorites);

    return c.json({ success: true, favorites: updatedFavorites });
  } catch (error) {
    console.log(`Error removing favorite: ${error}`);
    return c.json({ error: 'Error removing favorite' }, 500);
  }
});

// Get favorites
app.get('/make-server-cd542a07/favorites', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (!user || authError) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const key = `favorites:${user.id}`;
    const favorites = await kv.get(key) || [];

    return c.json({ success: true, favorites });
  } catch (error) {
    console.log(`Error getting favorites: ${error}`);
    return c.json({ error: 'Error getting favorites' }, 500);
  }
});

Deno.serve(app.fetch);
