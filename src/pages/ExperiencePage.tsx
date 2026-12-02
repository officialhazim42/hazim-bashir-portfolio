import { ExperienceAndImpactSection } from '../components/sections/ExperienceAndImpactSection';
import { GitHubActivitySection } from '../components/sections/GitHubActivitySection';
import { usePageSeo } from '../lib/usePageSeo';

export function ExperiencePage() {
  usePageSeo({
    title: 'Experience & Initiatives — HAZIM BASHIR FAQEER',
    description:
      'Leadership, entrepreneurship, and independent software development initiatives of Hazim Bashir Faqeer — Co-Founder of Net Gallery HB and CyberGuard YUVA.',
    path: '/experience',
  });

  return (
    <div className="pt-16">
      <ExperienceAndImpactSection />
      <GitHubActivitySection />
    </div>
  );
}
