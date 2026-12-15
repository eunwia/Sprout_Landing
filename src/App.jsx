import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StoryStrip from './components/StoryStrip';
import PhoneSnapshots from './components/PhoneSnapshots';
import IntyPlayground from './components/IntyPlayground';
import RanksAndStory from './components/RanksAndStory';
import FaqSection from './components/FaqSection';
import FinalCtaFooter from './components/FinalCtaFooter';
import DownloadModal from './components/DownloadModal';

export default function App() {
  const [dark, setDark] = useState(false);
  const [downloadOpen, setDownloadOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <>
      <Navbar
        dark={dark}
        onToggleTheme={() => setDark((d) => !d)}
        onOpenDownload={() => setDownloadOpen(true)}
      />

      <main>
        <Hero onOpenDownload={() => setDownloadOpen(true)} />
        <StoryStrip />
        <PhoneSnapshots />
        <IntyPlayground />
        <RanksAndStory />
        <FaqSection />
        <FinalCtaFooter onOpenDownload={() => setDownloadOpen(true)} />
      </main>

      <DownloadModal
        open={downloadOpen}
        onClose={() => setDownloadOpen(false)}
      />
    </>
  );
}
