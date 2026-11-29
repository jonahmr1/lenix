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
    PostgrestVersion: '14.5'
  }
  public: {
    Tables: {
      portfolio: {
        Row: {
          id: number
          name: string
          role: string
          headline: string
          availability: string
          bio: string
          ambition: string
          interests: string[]
          approach: Json
          projects: Json
        }
        Insert: {
          id?: number
          name: string
          role: string
          headline: string
          availability: string
          bio: string
          ambition: string
          interests: string[]
          approach: Json
          projects: Json
        }
        Update: {
          id?: number
          name?: string
          role?: string
          headline?: string
          availability?: string
          bio?: string
          ambition?: string
          interests?: string[]
          approach?: Json
          projects?: Json
        }
        Relationships: []
      }
      tone_history: {
        Row: {
          user_id: string
          kind: string
          key: string
          value: Json
          occurred_at: string
          expires_at: string
        }
        Insert: {
          user_id: string
          kind: string
          key: string
          value: Json
          occurred_at?: string
          expires_at?: string
        }
        Update: { value?: Json; occurred_at?: string; expires_at?: string }
        Relationships: []
      }

      spotify_imports: {
        Row: {
          playlist_url: string
          user_id: string
        }
        Insert: {
          playlist_url: string
          user_id?: string
        }
        Update: {
          playlist_url?: string
          user_id?: string
        }
        Relationships: []
      }
      spotify_matches: {
        Row: {
          song_key: string
          user_id: string
          video_id: string | null
        }
        Insert: {
          song_key: string
          user_id?: string
          video_id?: string | null
        }
        Update: {
          song_key?: string
          user_id?: string
          video_id?: string | null
        }
        Relationships: []
      }
      badges: {
        Row: {
          align: Database['public']['Enums']['BadgeAlignment']
          content: string
          created_at: string
          product: string
          variant: Database['public']['Enums']['BadgeVariant']
        }
        Insert: {
          align?: Database['public']['Enums']['BadgeAlignment']
          content: string
          created_at?: string
          product: string
          variant?: Database['public']['Enums']['BadgeVariant']
        }
        Update: {
          align?: Database['public']['Enums']['BadgeAlignment']
          content?: string
          created_at?: string
          product?: string
          variant?: Database['public']['Enums']['BadgeVariant']
        }
        Relationships: [
          {
            foreignKeyName: 'badges_product_fkey'
            columns: ['product']
            isOneToOne: false
            referencedRelation: 'products'
            referencedColumns: ['id']
          },
        ]
      }
      journey: {
        Row: {
          achievements: string[]
          created_at: string
          date: string
          description: string
          id: number
          sources: string[]
          status: Database['public']['Enums']['statusType']
          tech: string[]
          title: string
        }
        Insert: {
          achievements: string[]
          created_at?: string
          date?: string
          description: string
          id?: number
          sources: string[]
          status: Database['public']['Enums']['statusType']
          tech: string[]
          title: string
        }
        Update: {
          achievements?: string[]
          created_at?: string
          date?: string
          description?: string
          id?: number
          sources?: string[]
          status?: Database['public']['Enums']['statusType']
          tech?: string[]
          title?: string
        }
        Relationships: []
      }
      legal: {
        Row: {
          created_at: string
          id: number
          key: string
          type: Database['public']['Enums']['legalType']
          updated_at: string
          value: string
        }
        Insert: {
          created_at?: string
          id?: number
          key: string
          type: Database['public']['Enums']['legalType']
          updated_at?: string
          value: string
        }
        Update: {
          created_at?: string
          id?: number
          key?: string
          type?: Database['public']['Enums']['legalType']
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      player: {
        Row: {
          session: Json | null
          saved_at: string | null
          created_at: string
          id: string
          playing: boolean
          time: number
          video_id: string
        }
        Insert: {
          session?: Json | null
          saved_at?: string | null
          created_at?: string
          id?: string
          playing: boolean
          time: number
          video_id: string
        }
        Update: {
          session?: Json | null
          saved_at?: string | null
          created_at?: string
          id?: string
          playing?: boolean
          time?: number
          video_id?: string
        }
        Relationships: []
      }
      playlists: {
        Row: {
          created_at: string
          id: string
          last_played_at: string | null
          label: string
          track_tiers: Json
          tracks: string[]
          user_id: string
        }
        Insert: {
          last_played_at?: string | null
          created_at?: string
          id?: string
          label: string
          track_tiers?: Json
          tracks: string[]
          user_id?: string
        }
        Update: {
          last_played_at?: string | null
          created_at?: string
          id?: string
          label?: string
          track_tiers?: Json
          tracks?: string[]
          user_id?: string
        }
        Relationships: []
      }
      products: {
        Row: {
          created_at: string
          desc: string
          id: string
          media: string[]
          name: string
          price: number
        }
        Insert: {
          created_at?: string
          desc?: string
          id?: string
          media: string[]
          name?: string
          price: number
        }
        Update: {
          created_at?: string
          desc?: string
          id?: string
          media?: string[]
          name?: string
          price?: number
        }
        Relationships: []
      }
      stats: {
        Row: {
          created_at: string
          data: Json
          id: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          data: Json
          id?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          data?: Json
          id?: number
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      BadgeAlignment: 'left' | 'right'
      BadgeVariant:
        | 'default'
        | 'secondary'
        | 'outline'
        | 'destructive'
        | 'link'
        | 'ghost'
      legalType: 'terms' | 'privacy' | 'refund'
      statusType:
        | 'success'
        | 'error'
        | 'paused'
        | 'canceled'
        | 'planned'
        | 'pending'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, 'public'>]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema['Tables'] &
        DefaultSchema['Views'])
    ? (DefaultSchema['Tables'] &
        DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema['Tables']
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema['Tables']
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema['Enums']
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums']
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums'][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema['Enums']
    ? DefaultSchema['Enums'][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema['CompositeTypes']
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes']
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes'][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema['CompositeTypes']
    ? DefaultSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      BadgeAlignment: ['left', 'right'],
      BadgeVariant: [
        'default',
        'secondary',
        'outline',
        'destructive',
        'link',
        'ghost',
      ],
      legalType: ['terms', 'privacy', 'refund'],
      statusType: [
        'success',
        'error',
        'paused',
        'canceled',
        'planned',
        'pending',
      ],
    },
  },
} as const
