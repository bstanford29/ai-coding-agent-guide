import { PlatformGuide } from '@/components/platform-guide';

export const metadata = {
  title: 'Mac walkthroughs',
  description:
    'Start in Finder. See how to open Claude or ChatGPT with Spotlight and choose the right practice folder.',
};

export default function Page() {
  return <PlatformGuide platform="mac" {...metadata} />;
}
