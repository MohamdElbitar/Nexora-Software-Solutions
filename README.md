# Nexora Software Solutions - Corporate Website

This is a modern, fast, and responsive corporate website built for Nexora Software Solutions.

## Tech Stack
- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Language Support**: English and Arabic (RTL)

## Features
- Full English and Arabic translations via Context.
- Optimized dark-mode aesthetic with custom brand theme.
- Responsive design tailored for all devices.
- Interactive animations ensuring a premium feel.
- Fully isolated contact form state ready for backend integration.

## Installation & Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```
   *The server will typically start at `http://localhost:3000`.*

3. **Build for production:**
   ```bash
   npm run build
   ```
   *The output will be placed in the `dist` directory.*

## Deployment to Cloudflare Pages

This website is statically exported and ready for Cloudflare Pages.

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Log into the [Cloudflare Dashboard](https://dash.cloudflare.com) and navigate to **Workers & Pages**.
3. Click **Create Application** and select the **Pages** tab.
4. Connect your Git provider and select the repository.
5. In the **Build settings**:
   - **Framework preset**: `Vite` (or `None` if Vite is unavailable).
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
6. Click **Save and Deploy**. Cloudflare will automatically build and deploy your site on every push to the main branch.

## Configuration

You can easily change the main configuration and language texts by editing:
- `/src/config/site.ts` for emails, phone numbers, and location info.
- `/src/config/translations.ts` for English and Arabic text content.
