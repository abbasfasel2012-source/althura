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
      agent_audit_log: {
        Row: {
          action: string
          conversation_id: string | null
          created_at: string
          details: NonNullable<Json>
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          conversation_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          user_id: string
        }
        Update: {
          action?: string
          conversation_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_audit_log_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "ai_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_prompts: {
        Row: {
          created_at: string
          created_by: string
          id: string
          is_active: boolean
          prompt: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          id?: string
          is_active?: boolean
          prompt: string
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          is_active?: boolean
          prompt?: string
        }
        Relationships: []
      }
      agent_reminders: {
        Row: {
          created_at: string
          done: boolean
          id: string
          note: string | null
          notified_at: string | null
          remind_at: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          done?: boolean
          id?: string
          note?: string | null
          notified_at?: string | null
          remind_at: string
          title: string
          user_id: string
        }
        Update: {
          created_at?: string
          done?: boolean
          id?: string
          note?: string | null
          notified_at?: string | null
          remind_at?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      agent_runs: {
        Row: {
          conversation_id: string | null
          created_at: string
          id: string
          plan: NonNullable<Json>
          request: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          conversation_id?: string | null
          created_at?: string
          id?: string
          plan?: NonNullable<Json>
          request: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          conversation_id?: string | null
          created_at?: string
          id?: string
          plan?: NonNullable<Json>
          request?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_runs_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "ai_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_steps: {
        Row: {
          created_at: string
          error: string | null
          id: string
          label: string
          result: Json | null
          run_id: string
          status: string
          step_index: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error?: string | null
          id?: string
          label: string
          result?: Json | null
          run_id: string
          status?: string
          step_index: number
        }
        Update: {
          created_at?: string
          error?: string | null
          id?: string
          label?: string
          result?: Json | null
          run_id?: string
          status?: string
          step_index?: number
        }
        Relationships: [
          {
            foreignKeyName: "agent_steps_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "agent_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_action_requests: {
        Row: {
          action_type: string
          completed_at: string | null
          confirmed_at: string | null
          conversation_id: string | null
          created_at: string
          id: string
          payload: NonNullable<Json>
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_type: string
          completed_at?: string | null
          confirmed_at?: string | null
          conversation_id?: string | null
          created_at?: string
          id?: string
          payload?: NonNullable<Json>
          status?: string
          user_id: string
        }
        Update: {
          action_type?: string
          completed_at?: string | null
          confirmed_at?: string | null
          conversation_id?: string | null
          created_at?: string
          id?: string
          payload?: NonNullable<Json>
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_action_requests_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "ai_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_conversation_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          role: string
          user_id: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_conversation_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "ai_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_conversations: {
        Row: {
          created_at: string
          id: string
          owner_deleted_at: string | null
          title: string
          updated_at: string
          user_deleted_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          owner_deleted_at?: string | null
          title?: string
          updated_at?: string
          user_deleted_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          owner_deleted_at?: string | null
          title?: string
          updated_at?: string
          user_deleted_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      ai_reports: {
        Row: {
          conversation_id: string | null
          conversation_snapshot: NonNullable<Json>
          created_at: string
          description: string
          id: string
          resolved_at: string | null
          status: string
          title: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          conversation_id?: string | null
          conversation_snapshot?: NonNullable<Json>
          created_at?: string
          description: string
          id?: string
          resolved_at?: string | null
          status?: string
          title: string
          user_id?: string | null
        }
        Update: {
          conversation_id?: string | null
          conversation_snapshot?: NonNullable<Json>
          created_at?: string
          description?: string
          id?: string
          resolved_at?: string | null
          status?: string
          title?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_reports_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "ai_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      announcements: {
        Row: {
          body: string
          created_at: string
          created_by: string | null
          grade: string | null
          id: string
          pinned: boolean
          school_id: string
          section: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          created_at?: string
          created_by?: string | null
          grade?: string | null
          id?: string
          pinned?: boolean
          school_id?: string
          section?: string | null
          title: string
        }
        Update: {
          body?: string
          created_at?: string
          created_by?: string | null
          grade?: string | null
          id?: string
          pinned?: boolean
          school_id?: string
          section?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "announcements_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      blocked_users: {
        Row: {
          blocked_id: string
          blocker_id: string
          created_at: string
        }
        ComputedFields: never
        Insert: {
          blocked_id: string
          blocker_id: string
          created_at?: string
        }
        Update: {
          blocked_id?: string
          blocker_id?: string
          created_at?: string
        }
        Relationships: []
      }
      book_chunks: {
        Row: {
          book_id: string
          chunk_index: number
          content: string
          created_at: string
          embedding: string
          id: string
          page_number: number | null
        }
        ComputedFields: never
        Insert: {
          book_id: string
          chunk_index: number
          content: string
          created_at?: string
          embedding: string
          id?: string
          page_number?: number | null
        }
        Update: {
          book_id?: string
          chunk_index?: number
          content?: string
          created_at?: string
          embedding?: string
          id?: string
          page_number?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "book_chunks_book_id_fkey"
            columns: ["book_id"]
            isOneToOne: false
            referencedRelation: "books"
            referencedColumns: ["id"]
          },
        ]
      }
      books: {
        Row: {
          cover_url: string | null
          created_at: string
          created_by: string | null
          file_url: string
          grade: string | null
          id: string
          indexing_error: string | null
          indexing_status: string
          school_id: string
          section: string | null
          subject: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          cover_url?: string | null
          created_at?: string
          created_by?: string | null
          file_url: string
          grade?: string | null
          id?: string
          indexing_error?: string | null
          indexing_status?: string
          school_id?: string
          section?: string | null
          subject?: string | null
          title: string
        }
        Update: {
          cover_url?: string | null
          created_at?: string
          created_by?: string | null
          file_url?: string
          grade?: string | null
          id?: string
          indexing_error?: string | null
          indexing_status?: string
          school_id?: string
          section?: string | null
          subject?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "books_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      direct_messages: {
        Row: {
          attachment_name: string | null
          attachment_size: number | null
          attachment_type: string | null
          attachment_url: string | null
          content: string
          created_at: string
          deleted_at: string | null
          edited_at: string | null
          id: string
          read_at: string | null
          receiver_id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          attachment_name?: string | null
          attachment_size?: number | null
          attachment_type?: string | null
          attachment_url?: string | null
          content: string
          created_at?: string
          deleted_at?: string | null
          edited_at?: string | null
          id?: string
          read_at?: string | null
          receiver_id: string
          sender_id: string
        }
        Update: {
          attachment_name?: string | null
          attachment_size?: number | null
          attachment_type?: string | null
          attachment_url?: string | null
          content?: string
          created_at?: string
          deleted_at?: string | null
          edited_at?: string | null
          id?: string
          read_at?: string | null
          receiver_id?: string
          sender_id?: string
        }
        Relationships: []
      }
      dm_reactions: {
        Row: {
          created_at: string
          emoji: string
          id: string
          message_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          emoji: string
          id?: string
          message_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          emoji?: string
          id?: string
          message_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dm_reactions_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "direct_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          created_at: string
          created_by: string | null
          description: string
          id: string
          location: string | null
          school_id: string
          starts_at: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string
          id?: string
          location?: string | null
          school_id?: string
          starts_at?: string | null
          title: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string
          id?: string
          location?: string | null
          school_id?: string
          starts_at?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "events_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      exams: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          exam_date: string
          grade: string | null
          id: string
          school_id: string
          section: string | null
          subject: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          exam_date: string
          grade?: string | null
          id?: string
          school_id?: string
          section?: string | null
          subject: string
          title: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          exam_date?: string
          grade?: string | null
          id?: string
          school_id?: string
          section?: string | null
          subject?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "exams_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      grades_records: {
        Row: {
          created_at: string
          id: string
          school_id: string
          score: number
          student_id: string
          subject: string
          term: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          school_id?: string
          score: number
          student_id: string
          subject: string
          term?: string
        }
        Update: {
          created_at?: string
          id?: string
          school_id?: string
          score?: number
          student_id?: string
          subject?: string
          term?: string
        }
        Relationships: [
          {
            foreignKeyName: "grades_records_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "grades_records_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      group_members: {
        Row: {
          group_id: string
          id: string
          joined_at: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          group_id: string
          id?: string
          joined_at?: string
          role?: string
          user_id: string
        }
        Update: {
          group_id?: string
          id?: string
          joined_at?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_members_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
        ]
      }
      groups: {
        Row: {
          allow_media: boolean
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          image_url: string | null
          is_private: boolean
          name: string
          school_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          allow_media?: boolean
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          is_private?: boolean
          name: string
          school_id?: string
          updated_at?: string
        }
        Update: {
          allow_media?: boolean
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          is_private?: boolean
          name?: string
          school_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "groups_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      homework: {
        Row: {
          created_at: string
          done: boolean
          due_date: string | null
          id: string
          school_id: string
          subject: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          done?: boolean
          due_date?: string | null
          id?: string
          school_id?: string
          subject: string
          title: string
          user_id: string
        }
        Update: {
          created_at?: string
          done?: boolean
          due_date?: string | null
          id?: string
          school_id?: string
          subject?: string
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "homework_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      manager_invites: {
        Row: {
          created_at: string
          email: string
          full_name: string | null
          id: string
          invited_by: string | null
          school_id: string | null
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          full_name?: string | null
          id?: string
          invited_by?: string | null
          school_id?: string | null
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          invited_by?: string | null
          school_id?: string | null
          used_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "manager_invites_invited_by_fkey"
            columns: ["invited_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "manager_invites_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      message_reactions: {
        Row: {
          created_at: string
          emoji: string
          id: string
          message_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          emoji: string
          id?: string
          message_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          emoji?: string
          id?: string
          message_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_reactions_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          attachment_name: string | null
          attachment_size: number | null
          attachment_type: string | null
          attachment_url: string | null
          content: string
          created_at: string
          deleted_at: string | null
          edited_at: string | null
          group_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attachment_name?: string | null
          attachment_size?: number | null
          attachment_type?: string | null
          attachment_url?: string | null
          content: string
          created_at?: string
          deleted_at?: string | null
          edited_at?: string | null
          group_id: string
          id?: string
          user_id: string
        }
        Update: {
          attachment_name?: string | null
          attachment_size?: number | null
          attachment_type?: string | null
          attachment_url?: string | null
          content?: string
          created_at?: string
          deleted_at?: string | null
          edited_at?: string | null
          group_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_user_id_profiles_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      news: {
        Row: {
          body: string
          created_at: string
          created_by: string | null
          id: string
          image_url: string | null
          school_id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          created_at?: string
          created_by?: string | null
          id?: string
          image_url?: string | null
          school_id?: string
          title: string
        }
        Update: {
          body?: string
          created_at?: string
          created_by?: string | null
          id?: string
          image_url?: string | null
          school_id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "news_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      pending_registrations: {
        Row: {
          created_at: string
          full_name: string
          grade: string
          id: string
          password_hash: string
          rejection_reason: string | null
          reviewed_at: string | null
          school_id: string | null
          section: string | null
          status: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_name: string
          grade: string
          id?: string
          password_hash: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          school_id?: string | null
          section?: string | null
          status?: string
          student_id: string
        }
        Update: {
          created_at?: string
          full_name?: string
          grade?: string
          id?: string
          password_hash?: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          school_id?: string | null
          section?: string | null
          status?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pending_registrations_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          admin_label: string | null
          bio: string | null
          created_at: string
          email: string | null
          full_name: string
          grade: string
          id: string
          is_super_owner: boolean
          is_teacher: boolean
          phone: string | null
          school_id: string
          section: string | null
          student_id: string | null
          teaching_grade: string | null
          teaching_section: string | null
          teaching_subject: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_label?: string | null
          bio?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          grade?: string
          id: string
          is_super_owner?: boolean
          is_teacher?: boolean
          phone?: string | null
          school_id?: string
          section?: string | null
          student_id?: string | null
          teaching_grade?: string | null
          teaching_section?: string | null
          teaching_subject?: string | null
          updated_at?: string
        }
        Update: {
          admin_label?: string | null
          bio?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          grade?: string
          id?: string
          is_super_owner?: boolean
          is_teacher?: boolean
          phone?: string | null
          school_id?: string
          section?: string | null
          student_id?: string | null
          teaching_grade?: string | null
          teaching_section?: string | null
          teaching_subject?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      push_subscriptions: {
        Row: {
          auth_key: string
          created_at: string | null
          endpoint: string
          id: string
          p256dh: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth_key: string
          created_at?: string | null
          endpoint: string
          id?: string
          p256dh: string
          user_id: string
        }
        Update: {
          auth_key?: string
          created_at?: string | null
          endpoint?: string
          id?: string
          p256dh?: string
          user_id?: string
        }
        Relationships: []
      }
      quiz_answers: {
        Row: {
          ai_feedback: string | null
          answer: string | null
          attempt_id: string
          created_at: string
          id: string
          is_correct: boolean | null
          points_awarded: number | null
          question_id: string
        }
        ComputedFields: never
        Insert: {
          ai_feedback?: string | null
          answer?: string | null
          attempt_id: string
          created_at?: string
          id?: string
          is_correct?: boolean | null
          points_awarded?: number | null
          question_id: string
        }
        Update: {
          ai_feedback?: string | null
          answer?: string | null
          attempt_id?: string
          created_at?: string
          id?: string
          is_correct?: boolean | null
          points_awarded?: number | null
          question_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quiz_answers_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: false
            referencedRelation: "quiz_attempts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quiz_answers_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "quiz_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      quiz_attempts: {
        Row: {
          id: string
          max_score: number | null
          quiz_id: string
          score: number | null
          started_at: string
          status: string
          submitted_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          max_score?: number | null
          quiz_id: string
          score?: number | null
          started_at?: string
          status?: string
          submitted_at?: string | null
          user_id: string
        }
        Update: {
          id?: string
          max_score?: number | null
          quiz_id?: string
          score?: number | null
          started_at?: string
          status?: string
          submitted_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quiz_attempts_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "quizzes"
            referencedColumns: ["id"]
          },
        ]
      }
      quiz_questions: {
        Row: {
          correct_answer: string | null
          created_at: string
          id: string
          options: Json | null
          points: number
          position: number
          question: string
          quiz_id: string
          type: string
        }
        ComputedFields: never
        Insert: {
          correct_answer?: string | null
          created_at?: string
          id?: string
          options?: Json | null
          points?: number
          position?: number
          question: string
          quiz_id: string
          type: string
        }
        Update: {
          correct_answer?: string | null
          created_at?: string
          id?: string
          options?: Json | null
          points?: number
          position?: number
          question?: string
          quiz_id?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "quiz_questions_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "quizzes"
            referencedColumns: ["id"]
          },
        ]
      }
      quizzes: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          duration_minutes: number | null
          grade: string | null
          id: string
          is_published: boolean
          school_id: string
          section: string | null
          subject: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          duration_minutes?: number | null
          grade?: string | null
          id?: string
          is_published?: boolean
          school_id?: string
          section?: string | null
          subject: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          duration_minutes?: number | null
          grade?: string | null
          id?: string
          is_published?: boolean
          school_id?: string
          section?: string | null
          subject?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "quizzes_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      schedule_periods: {
        Row: {
          created_at: string
          day_id: string
          id: string
          period_number: number
          room: string | null
          start_time: string
          subject: string
          teacher: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day_id: string
          id?: string
          period_number: number
          room?: string | null
          start_time: string
          subject: string
          teacher?: string | null
        }
        Update: {
          created_at?: string
          day_id?: string
          id?: string
          period_number?: number
          room?: string | null
          start_time?: string
          subject?: string
          teacher?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "schedule_periods_day_id_fkey"
            columns: ["day_id"]
            isOneToOne: false
            referencedRelation: "weekly_schedule"
            referencedColumns: ["id"]
          },
        ]
      }
      schools: {
        Row: {
          admin_user_id: string | null
          code: string
          contact_numbers: string[]
          created_at: string
          governorate: string
          id: string
          is_active: boolean
          location: string | null
          logo_url: string | null
          name: string
          subtitle: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_user_id?: string | null
          code: string
          contact_numbers?: string[]
          created_at?: string
          governorate?: string
          id?: string
          is_active?: boolean
          location?: string | null
          logo_url?: string | null
          name: string
          subtitle?: string
          updated_at?: string
        }
        Update: {
          admin_user_id?: string | null
          code?: string
          contact_numbers?: string[]
          created_at?: string
          governorate?: string
          id?: string
          is_active?: boolean
          location?: string | null
          logo_url?: string | null
          name?: string
          subtitle?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "schools_admin_user_id_fkey"
            columns: ["admin_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      site_images: {
        Row: {
          id: string
          school_id: string
          slot: string
          updated_at: string
          updated_by: string | null
          url: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          school_id?: string
          slot: string
          updated_at?: string
          updated_by?: string | null
          url: string
        }
        Update: {
          id?: string
          school_id?: string
          slot?: string
          updated_at?: string
          updated_by?: string | null
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "site_images_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      teachers: {
        Row: {
          bio: string | null
          created_at: string
          email: string | null
          id: string
          name: string
          phone: string | null
          school_id: string
          subject: string
          years_experience: number | null
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name: string
          phone?: string | null
          school_id?: string
          subject: string
          years_experience?: number | null
        }
        Update: {
          bio?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          phone?: string | null
          school_id?: string
          subject?: string
          years_experience?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "teachers_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      user_blocks: {
        Row: {
          blocked_by: string
          blocked_until: string
          created_at: string
          id: string
          reason: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          blocked_by: string
          blocked_until: string
          created_at?: string
          id?: string
          reason?: string | null
          user_id: string
        }
        Update: {
          blocked_by?: string
          blocked_until?: string
          created_at?: string
          id?: string
          reason?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_preferences: {
        Row: {
          preferences: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          preferences?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          preferences?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      videos: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          grade: string | null
          id: string
          school_id: string
          section: string | null
          subject: string | null
          thumbnail_url: string | null
          title: string
          updated_at: string
          video_url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          grade?: string | null
          id?: string
          school_id?: string
          section?: string | null
          subject?: string | null
          thumbnail_url?: string | null
          title: string
          updated_at?: string
          video_url: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          grade?: string | null
          id?: string
          school_id?: string
          section?: string | null
          subject?: string | null
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
          video_url?: string
        }
        Relationships: [
          {
            foreignKeyName: "videos_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      weekly_schedule: {
        Row: {
          created_at: string
          day_index: number
          day_name: string
          grade: string | null
          holiday_label: string | null
          id: string
          is_holiday: boolean
          school_id: string
          section: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day_index: number
          day_name: string
          grade?: string | null
          holiday_label?: string | null
          id?: string
          is_holiday?: boolean
          school_id?: string
          section?: string | null
        }
        Update: {
          created_at?: string
          day_index?: number
          day_name?: string
          grade?: string | null
          holiday_label?: string | null
          id?: string
          is_holiday?: boolean
          school_id?: string
          section?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "weekly_schedule_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      groups_overview: { Args: Record<PropertyKey, never>; Returns: Json }
      home_summary: { Args: Record<PropertyKey, never>; Returns: Json }
      latest_activity_at: { Args: Record<PropertyKey, never>; Returns: string }
      search_book_chunks: {
        Args: {
          match_count?: number
          query_embedding: string
          requested_grade?: string
          requested_subject?: string
        }
        Returns: {
          content: string
          grade: string
          page_number: number
          similarity: number
          subject: string
          title: string
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "student"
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
    Enums: {
      app_role: ["admin", "student"],
    },
  },
} as const
