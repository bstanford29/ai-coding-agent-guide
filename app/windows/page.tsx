import { PlatformGuide } from '@/components/platform-guide';

export const metadata = {
  title: 'Windows walkthroughs',
  description:
    'Start in File Explorer. See how to open Claude or ChatGPT from Start and choose the right practice folder.',
};

export default function Page() {
  return <PlatformGuide platform="windows" {...metadata} />;
}
