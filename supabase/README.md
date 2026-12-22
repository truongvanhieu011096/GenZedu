# Supabase setup for GenZ Edu

This folder contains the first additive database migration for the existing Supabase project.

## Safety
- The migration creates/updates only the GenZ Edu `profiles` foundation.
- It does not drop existing tables, Auth users, Storage buckets/files, Edge Functions, or project settings.
- Do not run a destructive reset against the existing project.
- Back up/review the current project before applying any migration.

## Founder account
The first Founder account must be created through Supabase Auth, then assigned the `founder` role from a trusted Supabase SQL Editor session. Never assign Founder privileges from browser JavaScript or user-editable metadata.

Planned Founder profile:
- GenZ ID: `genzedu`
- Display name: `Thầy Hiếu GenZ`
- Role: `founder`

The actual Auth identity (email/password or another enabled provider) must be supplied/configured by the owner. Do not store passwords in this repository.

## Current status
The frontend is plain HTML/CSS/JavaScript. Supabase URL and publishable/anon key have not yet been configured. Do not add a service-role key to frontend code or GitHub.
