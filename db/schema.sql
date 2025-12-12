-- Enable the uuid-ossp extension to generate UUIDs
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create the users table
CREATE TABLE public.users (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  email text UNIQUE NOT NULL,
  name text NULL,
  role text NULL,
  contact text NULL,
  location text NULL,
  created_at timestamptz NULL DEFAULT now(),
  CONSTRAINT users_pkey PRIMARY KEY (id),
  CONSTRAINT users_id_fkey FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE
);

-- Create the jobs table
CREATE TABLE public.jobs (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  farmer_id uuid NULL,
  title text NULL,
  description text NULL,
  workers_needed integer NULL,
  wage numeric NULL,
  work_date date NULL,
  location text NULL,
  created_at timestamptz NULL DEFAULT now(),
  CONSTRAINT jobs_pkey PRIMARY KEY (id),
  CONSTRAINT jobs_farmer_id_fkey FOREIGN KEY (farmer_id) REFERENCES public.users(id)
);

-- Create the labour_profiles table
CREATE TABLE public.labour_profiles (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  user_id uuid NULL,
  skill text NULL,
  experience integer NULL,
  expected_wage numeric NULL,
  contact text NULL,
  created_at timestamptz NULL DEFAULT now(),
  CONSTRAINT labour_profiles_pkey PRIMARY KEY (id),
  CONSTRAINT labour_profiles_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)
);
