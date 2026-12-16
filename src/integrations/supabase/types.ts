export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      areas: {
        Row: {
          budget: number
          color: string | null
          created_at: string
          description: string | null
          icon: string
          id: string
          name: string
          project_id: string
        }
        ComputedFields: never
        Insert: {
          budget?: number
          color?: string | null
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          name: string
          project_id: string
        }
        Update: {
          budget?: number
          color?: string | null
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          name?: string
          project_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "areas_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_amount_changes: {
        Row: {
          contract_id: string
          created_at: string
          date: string
          id: string
          next_amount: number
          previous_amount: number
          project_id: string
          reason: string
        }
        ComputedFields: never
        Insert: {
          contract_id: string
          created_at?: string
          date?: string
          id?: string
          next_amount: number
          previous_amount: number
          project_id: string
          reason: string
        }
        Update: {
          contract_id?: string
          created_at?: string
          date?: string
          id?: string
          next_amount?: number
          previous_amount?: number
          project_id?: string
          reason?: string
        }
        Relationships: [
          {
            foreignKeyName: "amount_changes_contract_fk"
            columns: ["contract_id", "project_id"]
            isOneToOne: false
            referencedRelation: "labor_contracts"
            referencedColumns: ["id", "project_id"]
          },
          {
            foreignKeyName: "contract_amount_changes_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      expense_installments: {
        Row: {
          amount: number
          created_at: string
          due_date: string
          expense_id: string
          id: string
          number: number
          paid_amount: number | null
          paid_at: string | null
          payment_method: string | null
          project_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          due_date: string
          expense_id: string
          id?: string
          number: number
          paid_amount?: number | null
          paid_at?: string | null
          payment_method?: string | null
          project_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          due_date?: string
          expense_id?: string
          id?: string
          number?: number
          paid_amount?: number | null
          paid_at?: string | null
          payment_method?: string | null
          project_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "expense_installments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "installments_expense_fk"
            columns: ["expense_id", "project_id"]
            isOneToOne: false
            referencedRelation: "expenses"
            referencedColumns: ["id", "project_id"]
          },
        ]
      }
      expenses: {
        Row: {
          area_id: string | null
          category: string
          created_at: string
          date: string
          description: string
          id: string
          notes: string | null
          payment_method: string
          project_id: string
          receipt: string | null
          supplier_id: string | null
          total_amount: number
        }
        ComputedFields: never
        Insert: {
          area_id?: string | null
          category: string
          created_at?: string
          date?: string
          description: string
          id?: string
          notes?: string | null
          payment_method: string
          project_id: string
          receipt?: string | null
          supplier_id?: string | null
          total_amount: number
        }
        Update: {
          area_id?: string | null
          category?: string
          created_at?: string
          date?: string
          description?: string
          id?: string
          notes?: string | null
          payment_method?: string
          project_id?: string
          receipt?: string | null
          supplier_id?: string | null
          total_amount?: number
        }
        Relationships: [
          {
            foreignKeyName: "expenses_area_fk"
            columns: ["area_id", "project_id"]
            isOneToOne: false
            referencedRelation: "areas"
            referencedColumns: ["id", "project_id"]
          },
          {
            foreignKeyName: "expenses_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_supplier_fk"
            columns: ["supplier_id", "project_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id", "project_id"]
          },
        ]
      }
      labor_contracts: {
        Row: {
          amount: number
          area_id: string | null
          created_at: string
          date: string
          end_date: string | null
          exec_status: string
          id: string
          notes: string | null
          professional_id: string
          project_id: string
          service: string
          start_date: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          area_id?: string | null
          created_at?: string
          date?: string
          end_date?: string | null
          exec_status?: string
          id?: string
          notes?: string | null
          professional_id: string
          project_id: string
          service: string
          start_date?: string | null
        }
        Update: {
          amount?: number
          area_id?: string | null
          created_at?: string
          date?: string
          end_date?: string | null
          exec_status?: string
          id?: string
          notes?: string | null
          professional_id?: string
          project_id?: string
          service?: string
          start_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contracts_area_fk"
            columns: ["area_id", "project_id"]
            isOneToOne: false
            referencedRelation: "areas"
            referencedColumns: ["id", "project_id"]
          },
          {
            foreignKeyName: "contracts_professional_fk"
            columns: ["professional_id", "project_id"]
            isOneToOne: false
            referencedRelation: "professionals"
            referencedColumns: ["id", "project_id"]
          },
          {
            foreignKeyName: "labor_contracts_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      labor_payments: {
        Row: {
          amount: number
          contract_id: string
          created_at: string
          date: string | null
          due_date: string
          id: string
          notes: string | null
          number: number
          paid_amount: number | null
          paid_at: string | null
          payment_method: string | null
          project_id: string
          receipt: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          contract_id: string
          created_at?: string
          date?: never
          due_date?: string
          id?: string
          notes?: string | null
          number: number
          paid_amount?: number | null
          paid_at?: string | null
          payment_method?: string | null
          project_id: string
          receipt?: string | null
        }
        Update: {
          amount?: number
          contract_id?: string
          created_at?: string
          date?: never
          due_date?: string
          id?: string
          notes?: string | null
          number?: number
          paid_amount?: number | null
          paid_at?: string | null
          payment_method?: string | null
          project_id?: string
          receipt?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "labor_payments_contract_fk"
            columns: ["contract_id", "project_id"]
            isOneToOne: false
            referencedRelation: "labor_contracts"
            referencedColumns: ["id", "project_id"]
          },
          {
            foreignKeyName: "labor_payments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      materials: {
        Row: {
          area_id: string | null
          category: string
          created_at: string
          date: string
          expense_id: string | null
          id: string
          name: string
          notes: string | null
          project_id: string
          quantity: number
          supplier_id: string | null
          total_price: number | null
          unit: string
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          area_id?: string | null
          category?: string
          created_at?: string
          date?: string
          expense_id?: string | null
          id?: string
          name: string
          notes?: string | null
          project_id: string
          quantity: number
          supplier_id?: string | null
          total_price?: never
          unit?: string
          unit_price?: number
        }
        Update: {
          area_id?: string | null
          category?: string
          created_at?: string
          date?: string
          expense_id?: string | null
          id?: string
          name?: string
          notes?: string | null
          project_id?: string
          quantity?: number
          supplier_id?: string | null
          total_price?: never
          unit?: string
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "materials_area_fk"
            columns: ["area_id", "project_id"]
            isOneToOne: false
            referencedRelation: "areas"
            referencedColumns: ["id", "project_id"]
          },
          {
            foreignKeyName: "materials_expense_fk"
            columns: ["expense_id", "project_id"]
            isOneToOne: false
            referencedRelation: "expenses"
            referencedColumns: ["id", "project_id"]
          },
          {
            foreignKeyName: "materials_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "materials_supplier_fk"
            columns: ["supplier_id", "project_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id", "project_id"]
          },
        ]
      }
      professionals: {
        Row: {
          created_at: string
          document: string | null
          id: string
          name: string
          notes: string | null
          phone: string | null
          pix: string | null
          project_id: string
          service: string | null
          type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          document?: string | null
          id?: string
          name: string
          notes?: string | null
          phone?: string | null
          pix?: string | null
          project_id: string
          service?: string | null
          type?: string
        }
        Update: {
          created_at?: string
          document?: string | null
          id?: string
          name?: string
          notes?: string | null
          phone?: string | null
          pix?: string | null
          project_id?: string
          service?: string | null
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "professionals_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string
          id: string
        }
        Update: {
          created_at?: string
          display_name?: string
          id?: string
        }
        Relationships: []
      }
      project_members: {
        Row: {
          created_at: string
          id: string
          project_id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          project_id: string
          role: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          project_id?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_members_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          start_date: string | null
          target_date: string | null
          total_budget: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          start_date?: string | null
          target_date?: string | null
          total_budget?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          start_date?: string | null
          target_date?: string | null
          total_budget?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      suppliers: {
        Row: {
          category: string
          contact: string | null
          created_at: string
          id: string
          kind: string
          name: string
          notes: string | null
          phone: string | null
          project_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          contact?: string | null
          created_at?: string
          id?: string
          kind?: string
          name: string
          notes?: string | null
          phone?: string | null
          project_id: string
        }
        Update: {
          category?: string
          contact?: string | null
          created_at?: string
          id?: string
          kind?: string
          name?: string
          notes?: string | null
          phone?: string | null
          project_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "suppliers_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
