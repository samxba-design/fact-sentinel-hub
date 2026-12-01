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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      alerts: {
        Row: {
          created_at: string | null
          id: string
          org_id: string
          payload: Json | null
          status: string | null
          triggered_at: string | null
          type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          org_id: string
          payload?: Json | null
          status?: string | null
          triggered_at?: string | null
          type: string
        }
        Update: {
          created_at?: string | null
          id?: string
          org_id?: string
          payload?: Json | null
          status?: string | null
          triggered_at?: string | null
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "alerts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      approved_facts: {
        Row: {
          approved_by: string | null
          category: string | null
          created_at: string | null
          id: string
          jurisdiction: string | null
          last_reviewed: string | null
          org_id: string
          owner_department: string | null
          source_link: string | null
          statement_text: string
          status: string | null
          title: string
          updated_at: string | null
          version: number | null
        }
        ComputedFields: never
        Insert: {
          approved_by?: string | null
          category?: string | null
          created_at?: string | null
          id?: string
          jurisdiction?: string | null
          last_reviewed?: string | null
          org_id: string
          owner_department?: string | null
          source_link?: string | null
          statement_text: string
          status?: string | null
          title: string
          updated_at?: string | null
          version?: number | null
        }
        Update: {
          approved_by?: string | null
          category?: string | null
          created_at?: string | null
          id?: string
          jurisdiction?: string | null
          last_reviewed?: string | null
          org_id?: string
          owner_department?: string | null
          source_link?: string | null
          statement_text?: string
          status?: string | null
          title?: string
          updated_at?: string | null
          version?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "approved_facts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      approved_templates: {
        Row: {
          created_at: string | null
          id: string
          name: string
          org_id: string
          platform_length: string | null
          required_fact_categories: string[] | null
          scenario_type: string | null
          status: string | null
          template_text: string
          tone: string | null
          updated_at: string | null
          version: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          name: string
          org_id: string
          platform_length?: string | null
          required_fact_categories?: string[] | null
          scenario_type?: string | null
          status?: string | null
          template_text: string
          tone?: string | null
          updated_at?: string | null
          version?: number | null
        }
        Update: {
          created_at?: string | null
          id?: string
          name?: string
          org_id?: string
          platform_length?: string | null
          required_fact_categories?: string[] | null
          scenario_type?: string | null
          status?: string | null
          template_text?: string
          tone?: string | null
          updated_at?: string | null
          version?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "approved_templates_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: string
          created_at: string | null
          details: Json | null
          entity_id: string | null
          entity_type: string | null
          id: string
          org_id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string | null
          details?: Json | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          org_id: string
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string | null
          details?: Json | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          org_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audit_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      beta_invite_codes: {
        Row: {
          code: string
          created_at: string
          created_by: string | null
          expires_at: string | null
          id: string
          label: string | null
          max_uses: number | null
          times_used: number | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          label?: string | null
          max_uses?: number | null
          times_used?: number | null
        }
        Update: {
          code?: string
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          label?: string | null
          max_uses?: number | null
          times_used?: number | null
        }
        Relationships: []
      }
      claim_extractions: {
        Row: {
          category: string | null
          claim_text: string
          confidence: number | null
          created_at: string | null
          id: string
          mention_id: string | null
          pasted_input_id: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          claim_text: string
          confidence?: number | null
          created_at?: string | null
          id?: string
          mention_id?: string | null
          pasted_input_id?: string | null
        }
        Update: {
          category?: string | null
          claim_text?: string
          confidence?: number | null
          created_at?: string | null
          id?: string
          mention_id?: string | null
          pasted_input_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "claim_extractions_mention_id_fkey"
            columns: ["mention_id"]
            isOneToOne: false
            referencedRelation: "mentions"
            referencedColumns: ["id"]
          },
        ]
      }
      email_logs: {
        Row: {
          created_at: string
          email_type: string
          id: string
          metadata: Json | null
          org_id: string
          recipient_email: string
          resend_id: string | null
          status: string
          subject: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_type: string
          id?: string
          metadata?: Json | null
          org_id: string
          recipient_email: string
          resend_id?: string | null
          status?: string
          subject: string
        }
        Update: {
          created_at?: string
          email_type?: string
          id?: string
          metadata?: Json | null
          org_id?: string
          recipient_email?: string
          resend_id?: string | null
          status?: string
          subject?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      entity_records: {
        Row: {
          account_created_at: string | null
          action_recommendation: string | null
          actual_affiliation: string | null
          ai_confidence: number | null
          ai_suggested_flags: Json | null
          ai_suggested_risk: string | null
          ai_suggested_type: string | null
          alert_enabled: boolean | null
          audit_log: Json | null
          bio: string | null
          changed_fields: string[] | null
          claimed_affiliation: string | null
          confidence: string | null
          created_at: string
          credibility: string | null
          detected_topics: string[] | null
          display_name: string | null
          engagement_pattern: string | null
          enriched_at: string | null
          enrichment_confidence: Json | null
          evidence_links: Json | null
          first_seen_at: string | null
          follower_count: number | null
          following_count: number | null
          handle: string | null
          id: string
          intent_type: string | null
          known_aliases: string[] | null
          language: string | null
          linked_incident_ids: string[] | null
          linked_narrative_ids: string[] | null
          linked_people_ids: string[] | null
          monitoring_intent: string | null
          notes: string | null
          org_id: string
          ownership_type: string | null
          platform: string | null
          profile_image_url: string | null
          reason_added: string | null
          recent_posts: Json | null
          region: string | null
          relationship_to_brand: string | null
          risk_flags: Json | null
          risk_type: string | null
          severity: string | null
          source_type: string | null
          status: string | null
          tags: string[] | null
          updated_at: string
          url: string | null
          verified: boolean | null
          watch_keywords: string[] | null
          website_in_bio: string | null
          why_flagged: string[] | null
        }
        ComputedFields: never
        Insert: {
          account_created_at?: string | null
          action_recommendation?: string | null
          actual_affiliation?: string | null
          ai_confidence?: number | null
          ai_suggested_flags?: Json | null
          ai_suggested_risk?: string | null
          ai_suggested_type?: string | null
          alert_enabled?: boolean | null
          audit_log?: Json | null
          bio?: string | null
          changed_fields?: string[] | null
          claimed_affiliation?: string | null
          confidence?: string | null
          created_at?: string
          credibility?: string | null
          detected_topics?: string[] | null
          display_name?: string | null
          engagement_pattern?: string | null
          enriched_at?: string | null
          enrichment_confidence?: Json | null
          evidence_links?: Json | null
          first_seen_at?: string | null
          follower_count?: number | null
          following_count?: number | null
          handle?: string | null
          id?: string
          intent_type?: string | null
          known_aliases?: string[] | null
          language?: string | null
          linked_incident_ids?: string[] | null
          linked_narrative_ids?: string[] | null
          linked_people_ids?: string[] | null
          monitoring_intent?: string | null
          notes?: string | null
          org_id: string
          ownership_type?: string | null
          platform?: string | null
          profile_image_url?: string | null
          reason_added?: string | null
          recent_posts?: Json | null
          region?: string | null
          relationship_to_brand?: string | null
          risk_flags?: Json | null
          risk_type?: string | null
          severity?: string | null
          source_type?: string | null
          status?: string | null
          tags?: string[] | null
          updated_at?: string
          url?: string | null
          verified?: boolean | null
          watch_keywords?: string[] | null
          website_in_bio?: string | null
          why_flagged?: string[] | null
        }
        Update: {
          account_created_at?: string | null
          action_recommendation?: string | null
          actual_affiliation?: string | null
          ai_confidence?: number | null
          ai_suggested_flags?: Json | null
          ai_suggested_risk?: string | null
          ai_suggested_type?: string | null
          alert_enabled?: boolean | null
          audit_log?: Json | null
          bio?: string | null
          changed_fields?: string[] | null
          claimed_affiliation?: string | null
          confidence?: string | null
          created_at?: string
          credibility?: string | null
          detected_topics?: string[] | null
          display_name?: string | null
          engagement_pattern?: string | null
          enriched_at?: string | null
          enrichment_confidence?: Json | null
          evidence_links?: Json | null
          first_seen_at?: string | null
          follower_count?: number | null
          following_count?: number | null
          handle?: string | null
          id?: string
          intent_type?: string | null
          known_aliases?: string[] | null
          language?: string | null
          linked_incident_ids?: string[] | null
          linked_narrative_ids?: string[] | null
          linked_people_ids?: string[] | null
          monitoring_intent?: string | null
          notes?: string | null
          org_id?: string
          ownership_type?: string | null
          platform?: string | null
          profile_image_url?: string | null
          reason_added?: string | null
          recent_posts?: Json | null
          region?: string | null
          relationship_to_brand?: string | null
          risk_flags?: Json | null
          risk_type?: string | null
          severity?: string | null
          source_type?: string | null
          status?: string | null
          tags?: string[] | null
          updated_at?: string
          url?: string | null
          verified?: boolean | null
          watch_keywords?: string[] | null
          website_in_bio?: string | null
          why_flagged?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "entity_records_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      escalation_comments: {
        Row: {
          content: string
          created_at: string | null
          escalation_id: string
          id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string | null
          escalation_id: string
          id?: string
          user_id?: string | null
        }
        Update: {
          content?: string
          created_at?: string | null
          escalation_id?: string
          id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "escalation_comments_escalation_id_fkey"
            columns: ["escalation_id"]
            isOneToOne: false
            referencedRelation: "escalations"
            referencedColumns: ["id"]
          },
        ]
      }
      escalations: {
        Row: {
          assignee_id: string | null
          created_at: string | null
          department: string | null
          description: string | null
          id: string
          org_id: string
          pasted_text: string | null
          priority: string | null
          related_mention_ids: string[] | null
          related_narrative_ids: string[] | null
          requester_id: string | null
          status: string | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          assignee_id?: string | null
          created_at?: string | null
          department?: string | null
          description?: string | null
          id?: string
          org_id: string
          pasted_text?: string | null
          priority?: string | null
          related_mention_ids?: string[] | null
          related_narrative_ids?: string[] | null
          requester_id?: string | null
          status?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          assignee_id?: string | null
          created_at?: string | null
          department?: string | null
          description?: string | null
          id?: string
          org_id?: string
          pasted_text?: string | null
          priority?: string | null
          related_mention_ids?: string[] | null
          related_narrative_ids?: string[] | null
          requester_id?: string | null
          status?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "escalations_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      exports: {
        Row: {
          created_at: string | null
          id: string
          last_exported_at: string | null
          mapping: Json | null
          org_id: string
          sheet_id: string | null
          type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          last_exported_at?: string | null
          mapping?: Json | null
          org_id: string
          sheet_id?: string | null
          type: string
        }
        Update: {
          created_at?: string | null
          id?: string
          last_exported_at?: string | null
          mapping?: Json | null
          org_id?: string
          sheet_id?: string | null
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "exports_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ignored_sources: {
        Row: {
          created_at: string
          created_by: string | null
          domain: string
          id: string
          org_id: string
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          domain: string
          id?: string
          org_id: string
          reason?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          domain?: string
          id?: string
          org_id?: string
          reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ignored_sources_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      incident_events: {
        Row: {
          created_at: string | null
          description: string | null
          event_type: string
          id: string
          incident_id: string
          metadata: Json | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          event_type: string
          id?: string
          incident_id: string
          metadata?: Json | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          event_type?: string
          id?: string
          incident_id?: string
          metadata?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "incident_events_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "incidents"
            referencedColumns: ["id"]
          },
        ]
      }
      incident_mentions: {
        Row: {
          incident_id: string
          mention_id: string
        }
        ComputedFields: never
        Insert: {
          incident_id: string
          mention_id: string
        }
        Update: {
          incident_id?: string
          mention_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "incident_mentions_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "incidents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "incident_mentions_mention_id_fkey"
            columns: ["mention_id"]
            isOneToOne: false
            referencedRelation: "mentions"
            referencedColumns: ["id"]
          },
        ]
      }
      incident_narratives: {
        Row: {
          incident_id: string
          narrative_id: string
        }
        ComputedFields: never
        Insert: {
          incident_id: string
          narrative_id: string
        }
        Update: {
          incident_id?: string
          narrative_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "incident_narratives_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "incidents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "incident_narratives_narrative_id_fkey"
            columns: ["narrative_id"]
            isOneToOne: false
            referencedRelation: "narratives"
            referencedColumns: ["id"]
          },
        ]
      }
      incidents: {
        Row: {
          created_at: string | null
          description: string | null
          ended_at: string | null
          id: string
          name: string
          org_id: string
          owner_id: string | null
          stakeholders: string[] | null
          started_at: string | null
          status: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          ended_at?: string | null
          id?: string
          name: string
          org_id: string
          owner_id?: string | null
          stakeholders?: string[] | null
          started_at?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          ended_at?: string | null
          id?: string
          name?: string
          org_id?: string
          owner_id?: string | null
          stakeholders?: string[] | null
          started_at?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "incidents_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      internal_contacts: {
        Row: {
          created_at: string | null
          department: string | null
          email: string | null
          id: string
          is_department_lead: boolean | null
          name: string
          notes: string | null
          org_id: string
          phone: string | null
          role_title: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          department?: string | null
          email?: string | null
          id?: string
          is_department_lead?: boolean | null
          name: string
          notes?: string | null
          org_id: string
          phone?: string | null
          role_title?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          department?: string | null
          email?: string | null
          id?: string
          is_department_lead?: boolean | null
          name?: string
          notes?: string | null
          org_id?: string
          phone?: string | null
          role_title?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "internal_contacts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      keywords: {
        Row: {
          created_at: string | null
          id: string
          locked: boolean | null
          org_id: string
          status: string | null
          type: string
          value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          locked?: boolean | null
          org_id: string
          status?: string | null
          type: string
          value: string
        }
        Update: {
          created_at?: string | null
          id?: string
          locked?: boolean | null
          org_id?: string
          status?: string | null
          type?: string
          value?: string
        }
        Relationships: [
          {
            foreignKeyName: "keywords_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      mention_narratives: {
        Row: {
          mention_id: string
          narrative_id: string
        }
        ComputedFields: never
        Insert: {
          mention_id: string
          narrative_id: string
        }
        Update: {
          mention_id?: string
          narrative_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mention_narratives_mention_id_fkey"
            columns: ["mention_id"]
            isOneToOne: false
            referencedRelation: "mentions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mention_narratives_narrative_id_fkey"
            columns: ["narrative_id"]
            isOneToOne: false
            referencedRelation: "narratives"
            referencedColumns: ["id"]
          },
        ]
      }
      mention_people: {
        Row: {
          mention_id: string
          person_id: string
          relation_type: string | null
        }
        ComputedFields: never
        Insert: {
          mention_id: string
          person_id: string
          relation_type?: string | null
        }
        Update: {
          mention_id?: string
          person_id?: string
          relation_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mention_people_mention_id_fkey"
            columns: ["mention_id"]
            isOneToOne: false
            referencedRelation: "mentions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mention_people_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
        ]
      }
      mention_topics: {
        Row: {
          mention_id: string
          topic_id: string
        }
        ComputedFields: never
        Insert: {
          mention_id: string
          topic_id: string
        }
        Update: {
          mention_id?: string
          topic_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mention_topics_mention_id_fkey"
            columns: ["mention_id"]
            isOneToOne: false
            referencedRelation: "mentions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mention_topics_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "topics"
            referencedColumns: ["id"]
          },
        ]
      }
      mentions: {
        Row: {
          author_follower_count: number | null
          author_handle: string | null
          author_name: string | null
          author_verified: boolean | null
          competitor_name: string | null
          content: string | null
          created_at: string | null
          flags: Json | null
          id: string
          language: string | null
          mention_type: string
          metrics: Json | null
          org_id: string
          owner_user_id: string | null
          posted_at: string | null
          scan_run_id: string | null
          sentiment_confidence: number | null
          sentiment_label: string | null
          sentiment_score: number | null
          severity: string | null
          source: string
          status: string | null
          url: string | null
        }
        ComputedFields: never
        Insert: {
          author_follower_count?: number | null
          author_handle?: string | null
          author_name?: string | null
          author_verified?: boolean | null
          competitor_name?: string | null
          content?: string | null
          created_at?: string | null
          flags?: Json | null
          id?: string
          language?: string | null
          mention_type?: string
          metrics?: Json | null
          org_id: string
          owner_user_id?: string | null
          posted_at?: string | null
          scan_run_id?: string | null
          sentiment_confidence?: number | null
          sentiment_label?: string | null
          sentiment_score?: number | null
          severity?: string | null
          source: string
          status?: string | null
          url?: string | null
        }
        Update: {
          author_follower_count?: number | null
          author_handle?: string | null
          author_name?: string | null
          author_verified?: boolean | null
          competitor_name?: string | null
          content?: string | null
          created_at?: string | null
          flags?: Json | null
          id?: string
          language?: string | null
          mention_type?: string
          metrics?: Json | null
          org_id?: string
          owner_user_id?: string | null
          posted_at?: string | null
          scan_run_id?: string | null
          sentiment_confidence?: number | null
          sentiment_label?: string | null
          sentiment_score?: number | null
          severity?: string | null
          source?: string
          status?: string | null
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mentions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mentions_scan_run_id_fkey"
            columns: ["scan_run_id"]
            isOneToOne: false
            referencedRelation: "scan_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      narratives: {
        Row: {
          confidence: number | null
          created_at: string | null
          description: string | null
          example_phrases: string[] | null
          first_seen: string | null
          id: string
          last_seen: string | null
          name: string
          org_id: string
          status: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          confidence?: number | null
          created_at?: string | null
          description?: string | null
          example_phrases?: string[] | null
          first_seen?: string | null
          id?: string
          last_seen?: string | null
          name: string
          org_id: string
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          confidence?: number | null
          created_at?: string | null
          description?: string | null
          example_phrases?: string[] | null
          first_seen?: string | null
          id?: string
          last_seen?: string | null
          name?: string
          org_id?: string
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "narratives_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_preferences: {
        Row: {
          created_at: string
          critical_alerts: boolean
          email_enabled: boolean
          email_theme: string
          escalation_assigned: boolean
          escalation_updated: boolean
          id: string
          mention_spikes: boolean
          negative_spikes: boolean
          new_scan_complete: boolean
          org_id: string
          updated_at: string
          user_id: string
          viral_risk: boolean
          weekly_digest: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          critical_alerts?: boolean
          email_enabled?: boolean
          email_theme?: string
          escalation_assigned?: boolean
          escalation_updated?: boolean
          id?: string
          mention_spikes?: boolean
          negative_spikes?: boolean
          new_scan_complete?: boolean
          org_id: string
          updated_at?: string
          user_id: string
          viral_risk?: boolean
          weekly_digest?: boolean
        }
        Update: {
          created_at?: string
          critical_alerts?: boolean
          email_enabled?: boolean
          email_theme?: string
          escalation_assigned?: boolean
          escalation_updated?: boolean
          id?: string
          mention_spikes?: boolean
          negative_spikes?: boolean
          new_scan_complete?: boolean
          org_id?: string
          updated_at?: string
          user_id?: string
          viral_risk?: boolean
          weekly_digest?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "notification_preferences_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      org_api_keys: {
        Row: {
          created_at: string
          id: string
          key_name: string
          key_value: string
          org_id: string
          provider: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          key_name: string
          key_value: string
          org_id: string
          provider: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          key_name?: string
          key_value?: string
          org_id?: string
          provider?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "org_api_keys_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      org_memberships: {
        Row: {
          accepted_at: string | null
          created_at: string | null
          id: string
          invited_email: string | null
          org_id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          created_at?: string | null
          id?: string
          invited_email?: string | null
          org_id: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string | null
          id?: string
          invited_email?: string | null
          org_id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "org_memberships_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      org_people: {
        Row: {
          confidence: number | null
          created_at: string | null
          evidence: string | null
          id: string
          impact_score: number | null
          last_scored_at: string | null
          mention_count: number | null
          negative_ratio: number | null
          org_id: string
          person_id: string
          reach_multiplier: number | null
          sentiment_impact: number | null
          status: string | null
          tier: string | null
          watchlist_group_id: string | null
        }
        ComputedFields: never
        Insert: {
          confidence?: number | null
          created_at?: string | null
          evidence?: string | null
          id?: string
          impact_score?: number | null
          last_scored_at?: string | null
          mention_count?: number | null
          negative_ratio?: number | null
          org_id: string
          person_id: string
          reach_multiplier?: number | null
          sentiment_impact?: number | null
          status?: string | null
          tier?: string | null
          watchlist_group_id?: string | null
        }
        Update: {
          confidence?: number | null
          created_at?: string | null
          evidence?: string | null
          id?: string
          impact_score?: number | null
          last_scored_at?: string | null
          mention_count?: number | null
          negative_ratio?: number | null
          org_id?: string
          person_id?: string
          reach_multiplier?: number | null
          sentiment_impact?: number | null
          status?: string | null
          tier?: string | null
          watchlist_group_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "org_people_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "org_people_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "org_people_watchlist_group_id_fkey"
            columns: ["watchlist_group_id"]
            isOneToOne: false
            referencedRelation: "watchlist_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          created_at: string | null
          domain: string | null
          id: string
          incident_mode: boolean | null
          industry: string | null
          languages: string[] | null
          name: string
          plan: string | null
          regions: string[] | null
          scan_quota: number | null
          slug: string
          subscription_approved_at: string | null
          subscription_approved_by: string | null
          subscription_expires_at: string | null
          subscription_status: string
          subscription_type: string | null
          timezone: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          domain?: string | null
          id?: string
          incident_mode?: boolean | null
          industry?: string | null
          languages?: string[] | null
          name: string
          plan?: string | null
          regions?: string[] | null
          scan_quota?: number | null
          slug: string
          subscription_approved_at?: string | null
          subscription_approved_by?: string | null
          subscription_expires_at?: string | null
          subscription_status?: string
          subscription_type?: string | null
          timezone?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          domain?: string | null
          id?: string
          incident_mode?: boolean | null
          industry?: string | null
          languages?: string[] | null
          name?: string
          plan?: string | null
          regions?: string[] | null
          scan_quota?: number | null
          slug?: string
          subscription_approved_at?: string | null
          subscription_approved_by?: string | null
          subscription_expires_at?: string | null
          subscription_status?: string
          subscription_type?: string | null
          timezone?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      people: {
        Row: {
          created_at: string | null
          follower_count: number | null
          handles: Json | null
          id: string
          links: string[] | null
          name: string
          titles: string[] | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          follower_count?: number | null
          handles?: Json | null
          id?: string
          links?: string[] | null
          name: string
          titles?: string[] | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          follower_count?: number | null
          handles?: Json | null
          id?: string
          links?: string[] | null
          name?: string
          titles?: string[] | null
          updated_at?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          email: string | null
          full_name: string | null
          id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      response_drafts: {
        Row: {
          claims_extracted: Json | null
          created_at: string | null
          created_by: string | null
          facts_used: Json | null
          id: string
          input_text: string
          links_used: Json | null
          org_id: string
          output_text: string | null
          source_mention_id: string | null
          source_type: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          claims_extracted?: Json | null
          created_at?: string | null
          created_by?: string | null
          facts_used?: Json | null
          id?: string
          input_text: string
          links_used?: Json | null
          org_id: string
          output_text?: string | null
          source_mention_id?: string | null
          source_type?: string | null
          status?: string | null
        }
        Update: {
          claims_extracted?: Json | null
          created_at?: string | null
          created_by?: string | null
          facts_used?: Json | null
          id?: string
          input_text?: string
          links_used?: Json | null
          org_id?: string
          output_text?: string | null
          source_mention_id?: string | null
          source_type?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "response_drafts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "response_drafts_source_mention_id_fkey"
            columns: ["source_mention_id"]
            isOneToOne: false
            referencedRelation: "mentions"
            referencedColumns: ["id"]
          },
        ]
      }
      saved_filters: {
        Row: {
          created_at: string
          filters: NonNullable<Json>
          id: string
          name: string
          org_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          filters?: NonNullable<Json>
          id?: string
          name: string
          org_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          filters?: NonNullable<Json>
          id?: string
          name?: string
          org_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_filters_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      scan_runs: {
        Row: {
          config_snapshot: Json | null
          created_at: string | null
          emergencies_count: number | null
          finished_at: string | null
          id: string
          negative_pct: number | null
          org_id: string
          started_at: string | null
          status: string | null
          total_mentions: number | null
        }
        ComputedFields: never
        Insert: {
          config_snapshot?: Json | null
          created_at?: string | null
          emergencies_count?: number | null
          finished_at?: string | null
          id?: string
          negative_pct?: number | null
          org_id: string
          started_at?: string | null
          status?: string | null
          total_mentions?: number | null
        }
        Update: {
          config_snapshot?: Json | null
          created_at?: string | null
          emergencies_count?: number | null
          finished_at?: string | null
          id?: string
          negative_pct?: number | null
          org_id?: string
          started_at?: string | null
          status?: string | null
          total_mentions?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "scan_runs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      scan_templates: {
        Row: {
          config: Json | null
          created_at: string | null
          id: string
          name: string
          org_id: string
        }
        ComputedFields: never
        Insert: {
          config?: Json | null
          created_at?: string | null
          id?: string
          name: string
          org_id: string
        }
        Update: {
          config?: Json | null
          created_at?: string | null
          id?: string
          name?: string
          org_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "scan_templates_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      shared_links: {
        Row: {
          created_at: string
          created_by: string
          id: string
          is_active: boolean
          label: string | null
          org_id: string
          permissions: NonNullable<Json>
          token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          id?: string
          is_active?: boolean
          label?: string | null
          org_id: string
          permissions?: NonNullable<Json>
          token?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          is_active?: boolean
          label?: string | null
          org_id?: string
          permissions?: NonNullable<Json>
          token?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "shared_links_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      sources: {
        Row: {
          config: Json | null
          created_at: string | null
          enabled: boolean | null
          id: string
          org_id: string
          type: string
        }
        ComputedFields: never
        Insert: {
          config?: Json | null
          created_at?: string | null
          enabled?: boolean | null
          id?: string
          org_id: string
          type: string
        }
        Update: {
          config?: Json | null
          created_at?: string | null
          enabled?: boolean | null
          id?: string
          org_id?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "sources_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      subscription_requests: {
        Row: {
          created_at: string
          id: string
          message: string | null
          org_id: string
          requested_by: string
          requested_type: string
          review_note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message?: string | null
          org_id: string
          requested_by: string
          requested_type?: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string | null
          org_id?: string
          requested_by?: string
          requested_type?: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscription_requests_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      topics: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          is_default: boolean | null
          name: string
          org_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_default?: boolean | null
          name: string
          org_id?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_default?: boolean | null
          name?: string
          org_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "topics_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      tracking_profiles: {
        Row: {
          alert_emails: string[] | null
          created_at: string | null
          escalation_emails: string[] | null
          id: string
          org_id: string
          quiet_hours_end: number | null
          quiet_hours_start: number | null
          scan_schedule: string | null
          settings: Json | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          alert_emails?: string[] | null
          created_at?: string | null
          escalation_emails?: string[] | null
          id?: string
          org_id: string
          quiet_hours_end?: number | null
          quiet_hours_start?: number | null
          scan_schedule?: string | null
          settings?: Json | null
          updated_at?: string | null
        }
        Update: {
          alert_emails?: string[] | null
          created_at?: string | null
          escalation_emails?: string[] | null
          id?: string
          org_id?: string
          quiet_hours_end?: number | null
          quiet_hours_start?: number | null
          scan_schedule?: string | null
          settings?: Json | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tracking_profiles_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: true
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      user_google_tokens: {
        Row: {
          access_token: string
          created_at: string | null
          google_email: string | null
          id: string
          org_id: string
          refresh_token: string
          token_expires_at: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          created_at?: string | null
          google_email?: string | null
          id?: string
          org_id: string
          refresh_token: string
          token_expires_at: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          access_token?: string
          created_at?: string | null
          google_email?: string | null
          id?: string
          org_id?: string
          refresh_token?: string
          token_expires_at?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_google_tokens_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      watchlist_groups: {
        Row: {
          color: string
          created_at: string
          description: string | null
          id: string
          name: string
          org_id: string
          priority: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          description?: string | null
          id?: string
          name: string
          org_id: string
          priority?: string
          updated_at?: string
        }
        Update: {
          color?: string
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          org_id?: string
          priority?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "watchlist_groups_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_shared_link_by_token: {
        Args: { _token: string }
        Returns: {
          is_active: boolean
          org_id: string
          permissions: Json
        }[]
      }
      has_org_role: {
        Args: {
          _org_id: string
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_org_member: {
        Args: { _org_id: string; _user_id: string }
        Returns: boolean
      }
      is_super_admin: { Args: { _user_id: string }; Returns: boolean }
      redeem_beta_code: { Args: { p_code: string }; Returns: Json }
    }
    Enums: {
      app_role:
        | "owner"
        | "admin"
        | "analyst"
        | "approver"
        | "viewer"
        | "super_admin"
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
      app_role: [
        "owner",
        "admin",
        "analyst",
        "approver",
        "viewer",
        "super_admin",
      ],
    },
  },
} as const
