import {
  CAPABILITIES,
  DEVELOPER_PROFILE,
  EXPERIENCE_TIMELINE,
  GAME_PROJECTS,
  WEB_PROJECTS,
} from './data/portfolioData';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { GameArchiveSection } from './components/GameArchiveSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { WebProjectsSection } from './components/WebProjectsSection';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#111111]">
      <Header profile={DEVELOPER_PROFILE} />
      <main className="flex-1">
        <HeroSection profile={DEVELOPER_PROFILE} />
        <AboutSection capabilities={CAPABILITIES} experiences={EXPERIENCE_TIMELINE} />
        <WebProjectsSection projects={WEB_PROJECTS} />
        <GameArchiveSection games={GAME_PROJECTS} />
      </main>
      <Footer profile={DEVELOPER_PROFILE} />
    </div>
  );
}
