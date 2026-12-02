import { ContactAndProfileSection } from '../components/sections/ContactAndProfileSection';
import { usePageSeo } from '../lib/usePageSeo';

export function ContactPage() {
  usePageSeo({
    title: 'Contact — HAZIM BASHIR FAQEER | Let’s Build Something Meaningful',
    description:
      'Get in touch with Hazim Bashir Faqeer for software development, Android applications, digital products, and collaboration opportunities.',
    path: '/contact',
  });

  return (
    <div className="pt-16">
      <ContactAndProfileSection />
    </div>
  );
}
