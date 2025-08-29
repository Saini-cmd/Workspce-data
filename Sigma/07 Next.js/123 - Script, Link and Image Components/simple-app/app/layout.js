/* Theory - Font Optimization in Next.js
   - Purpose: Automatically optimize custom fonts for performance
   - Key Benefits:
     1. Self-hosts fonts (no external requests)
     2. Automatic subsetting (only includes used characters)
     3. CSS variable injection for easy usage
     4. Zero layout shift (fonts load seamlessly)
*/



/* Theory - Layout Component in Next.js
   - Purpose: Shared wrapper for route segments
   - Key Benefits:
     1. Persistent UI between page transitions
     2. Automatic nesting of layouts
     3. Supports route-specific metadata
*/





import { Geist, Geist_Mono } from "next/font/google"; // Next.js font optimization utility
import "./globals.css"; // Global CSS styles
import Navbar from "@/components/Navbar"; // Navigation component
import Footer from "@/components/Footer"; // Footer component



// Configure Geist Sans font with:
// - CSS variable name for easy reference
// - Latin subset for reduced file size
const geistSans = Geist({
  variable: "--font-geist-sans", // Will be available as CSS variable
  subsets: ["latin"], // Only load latin character set
});



// Configure Geist Mono font with same optimization
const geistMono = Geist_Mono({
  variable: "--font-geist-mono", // Separate CSS variable for mono font
  subsets: ["latin"],
});



// Metadata object exports for SEO optimization
// - Automatically injected into page <head>
export const metadata = {
  title: "Home Page", // Default page title
  description: "This is the Home page.", // SEO description
};



// RootLayout is the top-level component that wraps all pages
export default function RootLayout({ children }) { // 'children' are the page components
  return (

    // HTML document with language attribute
    <html lang="en">
      {/* 
        Body element with:
        - Font classes applied via CSS variables
        - Antialiased for smoother font rendering
      */}
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Persistent navigation across all pages */}
        <Navbar />

        {/* Dynamic page content inserted here */}
        {children}

        {/* Persistent footer across all pages */}
        <Footer />
      </body>
    </html>

  );
}
