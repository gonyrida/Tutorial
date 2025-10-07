-- Fix RLS policy for resources table to allow authenticated users to insert
-- Only run if resources table exists
DO $$
BEGIN
  IF EXISTS (SELECT FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'resources') THEN
    -- Drop existing policies
    DROP POLICY IF EXISTS "Resources are viewable by everyone" ON public.resources;

    -- Recreate the SELECT policy
    CREATE POLICY "Resources are viewable by everyone"
    ON public.resources
    FOR SELECT
    USING (true);

    -- Add INSERT policy for authenticated users
    CREATE POLICY "Authenticated users can insert resources"
    ON public.resources
    FOR INSERT
    TO authenticated
    WITH CHECK (true);

    -- Add UPDATE policy for authenticated users (optional, for future use)
    CREATE POLICY "Authenticated users can update resources"
    ON public.resources
    FOR UPDATE
    TO authenticated
    USING (true)
    WITH CHECK (true);

    -- Add DELETE policy for authenticated users (optional, for future use)
    CREATE POLICY "Authenticated users can delete resources"
    ON public.resources
    FOR DELETE
    TO authenticated
    USING (true);
  END IF;
END $$;
