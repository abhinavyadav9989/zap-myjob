# ZapMyJob Interactive Journey Demo

An interactive infographic showcasing the complete ZapMyJob user journey, from sign-up to landing an offer. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎯 Interactive step-by-step journey visualization
- 📱 Fully responsive design
- ⚡ Built with Next.js 14 and React 18
- 🎨 Modern dark theme with gradient effects
- 📊 Demo storyboard highlighting key moments

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
zap_myjob_demo/
├── app/
│   ├── components/
│   │   └── ZapMyJobInfographic.tsx  # Main interactive component
│   ├── globals.css                  # Tailwind CSS imports
│   ├── layout.tsx                   # Root layout
│   └── page.tsx                     # Home page
├── next.config.js                   # Next.js configuration
├── package.json                     # Dependencies
├── tailwind.config.js              # Tailwind CSS configuration
├── tsconfig.json                   # TypeScript configuration
└── README.md                       # This file
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure the build settings
4. Deploy!

Or use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

### Deploy to Git

1. Initialize git repository (if not already done):

```bash
git init
```

2. Add all files:

```bash
git add .
```

3. Commit:

```bash
git commit -m "Initial commit: ZapMyJob interactive journey demo"
```

4. Add remote and push:

```bash
git remote add origin <your-repo-url>
git branch -M main
git push -u origin main
```

## Build for Production

```bash
npm run build
npm start
```

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **React 18** - UI library

## License

MIT

