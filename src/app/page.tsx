import { SiteNav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { Craft } from "@/components/site/craft";
import { Process } from "@/components/site/process";
import { Gallery } from "@/components/site/gallery";
import { Calendar } from "@/components/site/calendar";
import { Consultation } from "@/components/site/consultation";
import { Footer } from "@/components/site/footer";
import { ChimeOnboarding } from "@/components/site/chime-toast";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <SiteNav />
      <main className="flex-1">
        <Hero />
        <Craft />
        <Process />
        <Gallery />
        <Calendar />
        <Consultation />
      </main>
      <Footer />
      <ChimeOnboarding />
    </div>
  );
}
