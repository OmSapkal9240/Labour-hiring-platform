# Labour Hiring Platform for Indian Farmers

This is a modern, responsive web application built with React, Tailwind CSS, and Supabase to connect farmers and labourers in India.

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. Clone the repository:
   ```sh
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```sh
   cd labour-hiring-platform
   ```
3. Install the dependencies:
   ```sh
   npm install
   ```

### Supabase Configuration

1. **Create a Supabase Project**: If you haven't already, create a new project on [Supabase](https://supabase.com/).

2. **Get API Keys**: In your Supabase project, go to **Settings** > **API** and find your Project URL and `anon` public key.

3. **Add Keys to Project**: Open the file `src/supabaseClient.js` and replace the placeholder values with your actual Supabase URL and anon key.

4. **Set Up Database Schema**: 
   - In your Supabase project, go to the **SQL Editor**.
   - Open the file `/db/schema.sql` from this project, copy its contents, and run it in the Supabase SQL Editor. This will create the necessary tables (`users`, `jobs`, `labour_profiles`).

5. **Enable `uuid-ossp` Extension**:
   - In the Supabase SQL Editor, run the following command to enable the `uuid_generate_v4()` function:
     ```sql
     CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
     ```

### Running the Application

- To start the development server, run:
  ```sh
  npm run dev
  ```
- To build the application for production, run:
  ```sh
  npm run build
  ```
