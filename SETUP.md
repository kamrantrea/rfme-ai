# RFME-AI App Setup

Welcome to the RFME-AI app! Follow these steps to get started with the project:

## Overview
This repository contains the RFME-AI app, designed to:
1. Showcase businesses in Ireland with category filters and search functionality.
2. Allow admins to add businesses with an easy-to-use PIN keypad.
3. Enable public users to self-register businesses.
4. Use Supabase for data management and Next.js with Tailwind for the frontend design.
5. Provide a Progressive Web App (PWA) that users can add to their home screens.

## Steps to Set Up

1. **Clone the Repository**
   ```bash
   git clone https://github.com/kamrantrea/rfme-ai.git
   cd rfme-ai
   ```

2. **Install Dependencies**
   Ensure you have `npm` installed. Then run:
   ```bash
   npm install
   ```

3. **Set Up Supabase**
   - Create a **free Supabase project** at [https://supabase.com](https://supabase.com).
   - Import the `schema.sql` file in the repository to your Supabase database.
   - Copy the Supabase keys (API keys, URL) and set them up in `.env.local`.

4. **Run the Project Locally**
   Start the development server:
   ```bash
   npm run dev
   ```
   This serves the app at [http://localhost:3000](http://localhost:3000).

5. **Deploy to Vercel** (Optional)
   - Create a Vercel account at [https://vercel.com](https://vercel.com).
   - Connect to the GitHub repository and deploy the app. You’ll get a shareable URL!

6. **Modify the Admin PIN**
   The default PIN is `1234`. Update this in `.env.local` before going live.

## Repository Structure
- `pages/`: Contains Next.js pages.
- `components/`: Reusable React components.
- `styles/`: Tailwind CSS configurations.
- `public/`: Public assets (images, icons).
- `schema.sql`: The database file for Supabase setup.

Enjoy building and improving RFME-AI! 🚀