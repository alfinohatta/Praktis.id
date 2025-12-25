# Praktis.id - AI-Powered Customer Experience Platform

This project is a web application for Praktis.id, an AI-driven customer experience (CX) automation platform built for the Indonesian market.

## Project Category

This is a **Web Application** that serves as the main marketing and informational website for the Praktis.id SaaS product.

## Project Structure

The project follows a standard Next.js App Router structure:

```
/
├── public/               # Static assets
├── src/
│   ├── app/              # Next.js App Router pages and layouts
│   │   ├── layout.tsx    # Root layout
│   │   └── page.tsx      # Main landing page
│   ├── components/       # Reusable React components
│   │   ├── layout/       # Components for site layout (Header, Footer)
│   │   └── ui/           # ShadCN UI components
│   ├── lib/              # Utility functions and shared libraries
│   └── styles/           # Global styles
├── .env                  # Environment variables
├── next.config.ts        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS configuration
└── package.json          # Project dependencies and scripts
```

## Tools and Frameworks

*   **Framework**: [Next.js](https://nextjs.org/) (with App Router)
*   **Language**: [TypeScript](https://www.typescriptlang.org/)
*   **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
*   **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react)

## How to Develop and Run Locally

Follow these steps to get the project up and running on your local machine.

### Prerequisites

*   Node.js (v18 or later recommended)
*   npm or yarn

### 1. Clone the repository

```bash
git clone <repository-url>
cd <project-directory>
```

### 2. Install Dependencies

Install the required npm packages:

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env.local` file in the root of the project and add any necessary environment variables.

### 4. Run the Development Server

Start the Next.js development server:

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

### 5. Building for Production

To create a production-ready build, run:

```bash
npm run build
```

This will generate an optimized build in the `.next` folder. To run the production server locally, use:

```bash
npm start
```
