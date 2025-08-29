/**
 * THEORY: Root Layout in Next.js
 * - The root layout (app/layout.js) is the top-most layout that wraps ALL pages in your application.
 * - It's required in Next.js 13+ and must include <html> and <body> tags.
 * - Perfect for global elements that should persist across all routes (Navbar, Footer, etc.).
 * - Changes to the root layout trigger a full page reload (unlike nested layouts).
 * - Supports font loading, metadata, and global CSS.
 */



// Importing Google Fonts via Next.js font optimization
import { Geist, Geist_Mono } from "next/font/google";

// Global CSS styles (applies to all routes)
import "./globals.css";

// Reusable components
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";



/**
 * THEORY: Font Optimization in Next.js
 * - next/font automatically optimizes and self-hosts Google Fonts.
 * - Reduces layout shift by preloading fonts.
 * - 'variable' option enables CSS variables for font families.
 */

const geistSans = Geist({
  variable: "--font-geist-sans", // CSS variable name
  subsets: ["latin"], // Character subsets to preload
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



/**
 * THEORY: Metadata in Next.js
 * - Exporting metadata from layout.js sets default SEO tags for all pages.
 * - Can be overridden in individual pages.
 */

export const metadata = {
  title: "Home Page",
  description: "This will be changed dynamically by 'generateMetadata()' function",
};



/*
 * RootLayout Component
 * @param {ReactNode} children - The page content to be rendered
 */

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      /* 
      Applying font variables to body for global usage 
      'antialiased' smooths font rendering
      */
      >
        <div className="relative h-screen bg-teal-900" /* Full-screen container with teal background */>
          <Navbar /* Global Navbar - appears on every page */ />
          {children
          /* 
            Dynamic page content injected here 
            This changes during client-side navigation
          */}
          <Footer /* Global Footer - appears on every page */ />
        </div>
      </body>
    </html>
  );
}
