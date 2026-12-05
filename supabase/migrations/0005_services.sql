-- ============================================================================
-- WaniKarya — Migrasi 0005: Tabel Services (Jasa & Pengalaman Wisata)
-- Jalankan di Supabase SQL Editor setelah 0001-0004.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. TABEL SERVICES
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  store_id uuid NOT NULL REFERENCES public.stores(id) ON DELETE CASCADE,
  slug text UNIQUE NOT NULL,
  name text NOT NULL CHECK (char_length(trim(name)) BETWEEN 1 AND 120),
  description text NOT NULL,
  price_from integer CHECK (price_from IS NULL OR price_from >= 0),
  category text NOT NULL,
  category_slug text NOT NULL,
  duration text NOT NULL,
  image_url text NOT NULL,
  is_active boolean NOT NULL DEFAULT true,
  deleted_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_services_store_id ON public.services(store_id);
CREATE INDEX IF NOT EXISTS idx_services_category_slug ON public.services(category_slug);
CREATE INDEX IF NOT EXISTS idx_services_public_list
  ON public.services(is_active, created_at DESC)
  WHERE deleted_at IS NULL;

DROP TRIGGER IF EXISTS trg_services_updated_at ON public.services;
CREATE TRIGGER trg_services_updated_at
  BEFORE UPDATE ON public.services
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 2. GRANTS (mengikuti pola products di 0002_rls_and_grants.sql)
-- ----------------------------------------------------------------------------
REVOKE ALL ON TABLE public.services FROM PUBLIC, anon, authenticated;

GRANT SELECT ON public.services TO anon, authenticated;

GRANT INSERT (
  store_id,
  slug,
  name,
  description,
  price_from,
  category,
  category_slug,
  duration,
  image_url,
  is_active
) ON public.services TO authenticated;

GRANT UPDATE (
  slug,
  name,
  description,
  price_from,
  category,
  category_slug,
  duration,
  image_url,
  is_active,
  deleted_at
) ON public.services TO authenticated;

-- ----------------------------------------------------------------------------
-- 3. RLS POLICIES (pola sama dengan products di 0002_rls_and_grants.sql)
-- ----------------------------------------------------------------------------
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS services_public_or_owner_select ON public.services;
CREATE POLICY services_public_or_owner_select
  ON public.services FOR SELECT
  TO anon, authenticated
  USING (
    (
      is_active = true
      AND deleted_at IS NULL
      AND EXISTS (
        SELECT 1 FROM public.stores s
        WHERE s.id = services.store_id
          AND s.verified = true
          AND s.is_active = true
      )
    )
    OR (
      store_id = public.auth_store_id()
      AND public.auth_role() = 'womanpreneur'
    )
    OR public.auth_role() = 'admin'
  );

DROP POLICY IF EXISTS services_owner_insert ON public.services;
CREATE POLICY services_owner_insert
  ON public.services FOR INSERT
  TO authenticated
  WITH CHECK (
    store_id = public.auth_store_id()
    AND public.auth_role() = 'womanpreneur'
  );

DROP POLICY IF EXISTS services_owner_update ON public.services;
CREATE POLICY services_owner_update
  ON public.services FOR UPDATE
  TO authenticated
  USING (
    store_id = public.auth_store_id()
    AND public.auth_role() = 'womanpreneur'
  )
  WITH CHECK (
    store_id = public.auth_store_id()
    AND public.auth_role() = 'womanpreneur'
  );
