# Accredian - Next-Gen Enterprise Upskilling Platform

A modern, high-performance web application built for **Accredian**, featuring executive learning solutions, interactive domain showcases, client testimonials, and a real-time lead capture contact modal integrated with **Supabase Database** and **Next.js App Router API Routes**.

---

## 🚀 Setup Instructions

### Prerequisites
- **Node.js**: `v20.x` or higher
- **npm** / **pnpm** / **yarn**

### 1. Installation

Clone the repository and install the dependencies:

```bash
git clone https://github.com/your-org/accredian.git
cd accredian
npm install
```

### 2. Environment Variables Setup

Create a `.env.local` file in the root directory:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://cthogxccsurvzyodtmyf.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_7E7-iXpupSuIDWMvs00gnQ_8k06HX7M
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_7E7-iXpupSuIDWMvs00gnQ_8k06HX7M
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
```

### 3. Supabase Database Migration (SQL)

In your **Supabase Dashboard → SQL Editor**, run the following SQL script to initialize the `contacts` table:

```sql
create table if not exists public.contacts (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  full_name text not null,
  email text not null,
  phone text not null,
  organization text,
  message text
);

-- Enable Row Level Security (RLS)
alter table public.contacts enable row level security;

-- Policy to allow anonymous API inserts
create policy "Allow anonymous inserts" on public.contacts
  for insert with check (true);
```

### 4. Running Locally

Start the Next.js development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 5. Building & Verification

To test the production build and linting:

```bash
npm run build
npm run lint
```

---

## 🏗️ Approach Taken

1. **Framework & Architecture**:
   - Built on **Next.js 16 (App Router)** and **React 19** with **TypeScript** for absolute type safety.
   - Powered by **Tailwind CSS v4** for flexible, responsive layout utility styling.

2. **Design System & Aesthetic Consistency**:
   - Curated primary brand color palette centered around `#1A73E8`.
   - Responsive layouts optimized for all viewport sizes (`sm`, `md`, `lg`, `xl`, `2xl`).
   - Desktop flex grids with mobile marquee ticker animations (e.g. `ProvenPartnerships`).

3. **100% Reusable & Modular Components**:
   - Every section (`Header`, `EnterpriseBanner`, `TrackRecord`, `ProvenPartnerships`, `AccredianEdge`, `DomainExpertise`, `CourseSegmentation`, `WhoShouldJoin`, `CatFramework`, `HowWeDeliver`, `FaqSection`, `PartnerTestimonials`, `ContactCtaBanner`, `Footer`, `ContactFormModal`) exports custom TypeScript props interfaces with default fallbacks for seamless out-of-the-box usage.

4. **API Route & Backend Integration**:
   - Created `/api/contact` API route (`POST`) handling input validation, error handling, and direct row insertion into **Supabase PostgreSQL**.
   - Built an interactive **Contact Form Modal** accessible from all "Enquire Now" and "Contact Us" CTA buttons.

---

## 🤖 AI Usage Explanation

This project was built in pair programming collaboration with **Google DeepMind's Antigravity AI Agent**:

- **UI Reproduction**: Rapid translation of design requirements and precise HTML/JSX snippets into modular Next.js components.
- **Type Safety & Component Standardization**: Automatic generation of TypeScript interfaces and default prop fallbacks across all 14 UI section components.
- **Full-Stack Architecture**: Automated Next.js App Router API Route creation (`/api/contact`) and Supabase database client setup.
- **Continuous Quality Assurance**: Automated verification via `npm run build` and `npm run lint` execution to ensure 0 build errors and 0 lint warnings.

---

## 💡 Improvements You Would Make with More Time

Given additional time, the following enhancements would be added to elevate the platform:

1. **Automated Testing Suite**:
   - End-to-end integration tests using **Playwright** / **Cypress** to validate form submission flows, API response codes, and visual UI regressions.

2. **Instant Email Notifications**:
   - Integration with **Resend** or **SendGrid** API to send real-time email notifications to the sales team whenever a new lead submits an enquiry.

3. **Multi-Step Enterprise Quote Wizard**:
   - Expand the single-step modal into a dynamic multi-step form (selecting team size, budget, course track, and custom delivery timelines).

4. **Analytics & Conversion Tracking**:
   - Integrate **Google Tag Manager** and **PostHog** to track user interaction events (CTA button clicks, section scroll depth, and enquiry conversion rates).

5. **Internationalization (i18n)**:
   - Add multi-language support (English, Spanish, French) for enterprise clients operating globally.
