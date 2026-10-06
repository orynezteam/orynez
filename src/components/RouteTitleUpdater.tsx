'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function RouteTitleUpdater() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;

    // Map exact pathnames to tab titles
    if (pathname === '/') {
      document.title = 'Orynez | Built to last. Engineered to scale.';
      return;
    }

    if (pathname === '/services') {
      document.title = 'Services | Orynez';
      return;
    }

    if (pathname === '/services/web-applications') {
      document.title = 'Web Applications | Services | Orynez';
      return;
    }

    if (pathname === '/services/website-development') {
      document.title = 'Website Development | Services | Orynez';
      return;
    }

    if (pathname === '/about') {
      document.title = 'About Us | Orynez';
      return;
    }

    if (pathname === '/products') {
      document.title = 'Products | Orynez';
      return;
    }

    if (pathname === '/industries') {
      document.title = 'Industries | Orynez';
      return;
    }

    if (pathname === '/careers') {
      document.title = 'Careers | Orynez';
      return;
    }

    if (pathname === '/contact') {
      document.title = 'Contact Us | Orynez';
      return;
    }

    if (pathname === '/privacy') {
      document.title = 'Privacy Policy | Orynez';
      return;
    }

    if (pathname === '/terms') {
      document.title = 'Terms & Conditions | Orynez';
      return;
    }

    if (pathname === '/security') {
      document.title = 'Security & Compliance | Orynez';
      return;
    }

    if (pathname === '/learn') {
      document.title = 'Orynez Learn | Tech Education';
      return;
    }

    if (pathname === '/admin') {
      document.title = 'Admin Dashboard | Orynez';
      return;
    }

    // Dynamic routes fallback
    if (pathname.startsWith('/products/')) {
      const slug = pathname.replace('/products/', '').replace(/-/g, ' ');
      const formatted = slug.charAt(0).toUpperCase() + slug.slice(1);
      document.title = `${formatted} | Products | Orynez`;
      return;
    }

    if (pathname.startsWith('/industries/')) {
      const slug = pathname.replace('/industries/', '').replace(/-/g, ' ');
      const formatted = slug.charAt(0).toUpperCase() + slug.slice(1);
      document.title = `${formatted} | Industries | Orynez`;
      return;
    }

    if (pathname.startsWith('/learn/workshops/')) {
      document.title = 'Workshops | Orynez Learn';
      return;
    }

    // Generic fallback for any other route
    const pageSegment = pathname.split('/').filter(Boolean).pop() || '';
    if (pageSegment) {
      const formattedPage = pageSegment.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
      document.title = `${formattedPage} | Orynez`;
    }
  }, [pathname]);

  return null;
}
