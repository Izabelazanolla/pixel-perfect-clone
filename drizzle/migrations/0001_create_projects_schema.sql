CREATE TABLE public.projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text,
  total_budget numeric(12,2) NOT NULL DEFAULT 0 CHECK (total_budget >= 0),
  start_date date,
  target_date date,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX projects_user_id_idx ON public.projects (user_id, created_at DESC);

CREATE TABLE public.project_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role text NOT NULL CHECK (role IN ('editor', 'viewer')),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (project_id, user_id)
);
CREATE INDEX project_members_user_idx ON public.project_members (user_id, project_id);

CREATE TABLE public.areas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  name text NOT NULL,
  icon text NOT NULL DEFAULT 'MapPinned',
  budget numeric(12,2) NOT NULL DEFAULT 0 CHECK (budget >= 0),
  description text,
  color text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (id, project_id)
);
CREATE INDEX areas_project_idx ON public.areas (project_id);

CREATE TABLE public.suppliers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  name text NOT NULL,
  kind text NOT NULL DEFAULT 'Empresa' CHECK (kind IN ('Pessoa', 'Empresa')),
  category text NOT NULL DEFAULT 'Outros',
  phone text,
  contact text,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (id, project_id)
);
CREATE INDEX suppliers_project_idx ON public.suppliers (project_id);

CREATE TABLE public.professionals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  name text NOT NULL,
  type text NOT NULL DEFAULT 'Outro',
  service text,
  phone text,
  document text,
  pix text,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (id, project_id)
);
CREATE INDEX professionals_project_idx ON public.professionals (project_id);

CREATE TABLE public.expenses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  area_id uuid,
  supplier_id uuid,
  category text NOT NULL,
  description text NOT NULL,
  total_amount numeric(12,2) NOT NULL CHECK (total_amount > 0),
  date date NOT NULL DEFAULT CURRENT_DATE,
  payment_method text NOT NULL,
  receipt text,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (id, project_id),
  CONSTRAINT expenses_area_fk FOREIGN KEY (area_id, project_id) REFERENCES public.areas(id, project_id) ON DELETE SET NULL (area_id),
  CONSTRAINT expenses_supplier_fk FOREIGN KEY (supplier_id, project_id) REFERENCES public.suppliers(id, project_id) ON DELETE SET NULL (supplier_id)
);
CREATE INDEX expenses_project_idx ON public.expenses (project_id, date DESC);
CREATE INDEX expenses_area_idx ON public.expenses (area_id, project_id);
CREATE INDEX expenses_supplier_idx ON public.expenses (supplier_id, project_id);

CREATE TABLE public.expense_installments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  expense_id uuid NOT NULL,
  number integer NOT NULL CHECK (number >= 1),
  amount numeric(12,2) NOT NULL CHECK (amount > 0),
  due_date date NOT NULL,
  paid_at date,
  paid_amount numeric(12,2) CHECK (paid_amount IS NULL OR paid_amount >= 0),
  payment_method text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (expense_id, number),
  CONSTRAINT installments_expense_fk FOREIGN KEY (expense_id, project_id) REFERENCES public.expenses(id, project_id) ON DELETE CASCADE
);
CREATE INDEX expense_installments_project_idx ON public.expense_installments (project_id, due_date);

CREATE TABLE public.materials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  area_id uuid,
  supplier_id uuid,
  expense_id uuid,
  name text NOT NULL,
  category text NOT NULL DEFAULT 'Geral',
  quantity numeric(10,2) NOT NULL CHECK (quantity > 0),
  unit text NOT NULL DEFAULT 'un',
  unit_price numeric(12,2) NOT NULL DEFAULT 0 CHECK (unit_price >= 0),
  total_price numeric(12,2) GENERATED ALWAYS AS (round(quantity * unit_price, 2)) STORED,
  date date NOT NULL DEFAULT CURRENT_DATE,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT materials_area_fk FOREIGN KEY (area_id, project_id) REFERENCES public.areas(id, project_id) ON DELETE SET NULL (area_id),
  CONSTRAINT materials_supplier_fk FOREIGN KEY (supplier_id, project_id) REFERENCES public.suppliers(id, project_id) ON DELETE SET NULL (supplier_id),
  CONSTRAINT materials_expense_fk FOREIGN KEY (expense_id, project_id) REFERENCES public.expenses(id, project_id) ON DELETE SET NULL (expense_id)
);
CREATE INDEX materials_project_idx ON public.materials (project_id, date DESC);
CREATE INDEX materials_area_idx ON public.materials (area_id, project_id);
CREATE INDEX materials_supplier_idx ON public.materials (supplier_id, project_id);
CREATE INDEX materials_expense_idx ON public.materials (expense_id, project_id);

CREATE TABLE public.labor_contracts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  professional_id uuid NOT NULL,
  area_id uuid,
  service text NOT NULL,
  amount numeric(12,2) NOT NULL CHECK (amount >= 0),
  exec_status text NOT NULL DEFAULT 'Não iniciada' CHECK (exec_status IN ('Não iniciada', 'Em andamento', 'Concluída', 'Cancelada')),
  date date NOT NULL DEFAULT CURRENT_DATE,
  start_date date,
  end_date date,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (id, project_id),
  CONSTRAINT contracts_area_fk FOREIGN KEY (area_id, project_id) REFERENCES public.areas(id, project_id) ON DELETE SET NULL (area_id),
  CONSTRAINT contracts_professional_fk FOREIGN KEY (professional_id, project_id) REFERENCES public.professionals(id, project_id) ON DELETE RESTRICT
);
CREATE INDEX labor_contracts_project_idx ON public.labor_contracts (project_id, date DESC);
CREATE INDEX labor_contracts_area_idx ON public.labor_contracts (area_id, project_id);
CREATE INDEX labor_contracts_professional_idx ON public.labor_contracts (professional_id, project_id);

CREATE TABLE public.labor_payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  contract_id uuid NOT NULL,
  number integer NOT NULL CHECK (number >= 1),
  amount numeric(12,2) NOT NULL CHECK (amount > 0),
  due_date date NOT NULL DEFAULT CURRENT_DATE,
  paid_at date,
  paid_amount numeric(12,2) CHECK (paid_amount IS NULL OR paid_amount >= 0),
  payment_method text,
  date date GENERATED ALWAYS AS (COALESCE(paid_at, due_date)) STORED,
  receipt text,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (contract_id, number),
  CONSTRAINT labor_payments_contract_fk FOREIGN KEY (contract_id, project_id) REFERENCES public.labor_contracts(id, project_id) ON DELETE CASCADE
);
COMMENT ON COLUMN public.labor_payments.date IS 'Generated: paid_at when paid, otherwise due_date. Read-only; kept for compatibility with LaborPayment.date.';
CREATE INDEX labor_payments_project_idx ON public.labor_payments (project_id);

CREATE TABLE public.contract_amount_changes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  contract_id uuid NOT NULL,
  date date NOT NULL DEFAULT CURRENT_DATE,
  previous_amount numeric(12,2) NOT NULL CHECK (previous_amount >= 0),
  next_amount numeric(12,2) NOT NULL CHECK (next_amount >= 0),
  reason text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT amount_changes_contract_fk FOREIGN KEY (contract_id, project_id) REFERENCES public.labor_contracts(id, project_id) ON DELETE CASCADE
);
CREATE INDEX contract_amount_changes_contract_idx ON public.contract_amount_changes (contract_id, project_id);
CREATE INDEX contract_amount_changes_project_idx ON public.contract_amount_changes (project_id);

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger LANGUAGE plpgsql SET search_path = '' AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.check_project_owner_immutable()
RETURNS trigger LANGUAGE plpgsql SET search_path = '' AS $$
BEGIN
  IF NEW.user_id IS DISTINCT FROM OLD.user_id THEN
    RAISE EXCEPTION 'A titularidade da obra (user_id) é imutável.';
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER projects_owner_immutable BEFORE UPDATE ON public.projects
FOR EACH ROW EXECUTE FUNCTION public.check_project_owner_immutable();
CREATE TRIGGER set_projects_updated_at BEFORE UPDATE ON public.projects
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

REVOKE EXECUTE ON FUNCTION public.set_updated_at() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.check_project_owner_immutable() FROM PUBLIC, anon, authenticated;

ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.areas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.suppliers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.professionals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.expense_installments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.labor_contracts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.labor_payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contract_amount_changes ENABLE ROW LEVEL SECURITY;