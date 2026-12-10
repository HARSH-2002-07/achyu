import { SiteNav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { WhatsAppButton } from "@/components/site/whatsapp";
import { ChimeOnboarding } from "@/components/site/chime-toast";
import { IMAGES } from "@/components/site/images";
import { GroupHero } from "@/components/group/hero";
import { Worlds } from "@/components/group/worlds";
import { Chapter } from "@/components/group/chapter";
import { ContactSection } from "@/components/group/contact";
import { RanthamboreBody } from "@/components/ranthambore/ranthambore-body";
import { Craft } from "@/components/site/craft";
import { Process } from "@/components/site/process";
import { Gallery } from "@/components/site/gallery";
import { Calendar } from "@/components/site/calendar";
import { Consultation } from "@/components/site/consultation";

/**
 * The whole Achyu Group site is one continuous page: a cinematic group hero,
 * the two businesses, then each business as its own "chapter".
 */
export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <SiteNav />
      <main className="flex-1">
        <GroupHero />
        <Worlds />

        <Chapter
          id="ranthambore"
          n="01"
          title="Achyu"
          accent="Ranthambore"
          body="Tiger safaris, a good place to stay, and someone local to sort it all out — for travellers from across India and around the world."
          image={IMAGES.ranthambore.chapter}
          alt="Lake and forest of Ranthambore seen through an opening in the fort wall"
          tags={["Sanctuary safari", "Hotels & rooms", "Gypsy & Canter", "Photography", "Wedding shoots"]}
          cta={{ href: "#book", label: "Book a safari or stay" }}
        />
        <RanthamboreBody />

        <Chapter
          id="events"
          n="02"
          title="Achyu"
          accent="Events"
          body="Weddings, birthdays, and the parties in between — planned so they feel like you. Unhurried, warm, and a little personal."
          image={IMAGES.events.chapter}
          alt="An outdoor wedding ceremony set up with elegant seating"
          tags={["Weddings", "Birthdays", "Parties & anniversaries", "Work events"]}
          cta={{ href: "#consult", label: "Plan your event" }}
          logo
        />
        <Craft />
        <Process />
        <Gallery />
        <Calendar />
        <Consultation />

        <ContactSection />
      </main>
      <Footer />
      <ChimeOnboarding />
      <WhatsAppButton message="Hi Achyu, I have a question." />
    </div>
  );
}
