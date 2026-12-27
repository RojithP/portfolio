import { ArrowUp } from 'lucide-react';
import { profile } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon, XIcon } from './SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-slate-900/10 py-7 dark:border-white/10">
      <div className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center justify-between gap-4 px-6">
        <p className="m-0 text-[0.9rem] text-slate-600 dark:text-gray-400">
          &copy; {CURRENT_YEAR} {profile.name}. Built with React, TypeScript &amp; Tailwind CSS.
        </p>

        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="btn-3d-icon"
            >
              <GitHubIcon size={17} />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="btn-3d-icon"
            >
              <LinkedInIcon size={17} />
            </a>
            <a
              href={profile.socials.twitter}
              target="_blank"
              rel="noreferrer"
              aria-label="X (Twitter)"
              className="btn-3d-icon"
            >
              <XIcon size={17} />
            </a>
          </div>

          <a
            href="#top"
            className="btn-3d-primary-sm h-[38px]! w-[38px]! p-0!"
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
