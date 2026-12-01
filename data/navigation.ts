export interface NavLink {
  label: string;
  href: string;
}

export const PRIMARY_NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Our Flavours', href: '/flavours' },
  { label: 'Ingredients', href: '/ingredients' },
  { label: 'Made With Care', href: '/made-with-care' },
  { label: 'Contact Us', href: '/contact' },
];

export const MAIN_NAV_LINKS: NavLink[] = [
  { label: 'About Us', href: '/about' },
  { label: 'Our Ingredients', href: '/ingredients' },
  { label: 'Made With Care', href: '/made-with-care' },
  { label: 'Find a Store', href: '/find-a-store' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Sustainability', href: '/sustainability' },
];

export const FOOTER_SUPPORT_LINKS: NavLink[] = [
  { label: 'Contact Us', href: '/contact' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Privacy Policy', href: '/privacy' },
];
