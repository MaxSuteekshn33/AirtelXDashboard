import { Nav } from "@/components/nav";
import { Hero } from "@/components/sections/hero";
import { Convergence } from "@/components/sections/convergence";
import { FeatureSection } from "@/components/sections/feature-section";
import { SearchDemo } from "@/components/demos/search-demo";
import { GamingDemo } from "@/components/demos/gaming-demo";
import { XRDemo } from "@/components/demos/xr-demo";
import { SathiChat } from "@/components/demos/sathi-chat";
import { PlayEarnDemo } from "@/components/demos/play-earn-demo";
import { HomeCommandDemo } from "@/components/demos/home-command-demo";
import { EPGStrip } from "@/components/sections/epg-strip";
import { Plans } from "@/components/sections/plans";
import { Comparison } from "@/components/sections/comparison";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <Nav />
      <main className="flex-1">
        <Hero />
        <Convergence />

        <div id="features">
          <FeatureSection
            id="entertainment"
            eyebrow="ONE ENTERTAINMENT"
            title="Stop searching four apps. Search once."
            description="Live TV, Netflix, Prime Video, JioHotstar, SonyLIV and 20+ more, in a single search. No more app-hopping to find what to watch."
            outcome="One search bar. Every screen you pay for."
            demo={<SearchDemo />}
          />

          <FeatureSection
            id="gaming"
            eyebrow="XTELIFY PLAY"
            title="A game console you never have to buy."
            description="AAA and casual games stream straight from Airtel's cloud edge nodes. No box to plug in, no game to download, no controller left to charge."
            outcome="Your box just became a console."
            reversed
            demo={<GamingDemo />}
          />

          <FeatureSection
            id="xr"
            eyebrow="XR ROOMS"
            title="Front row seats that don't exist."
            description="Watch cricket from a virtual stadium, catch a concert from the front row, or walk through a showroom before you buy. Rendered live, worn on your face or lived on your screen."
            outcome="Presence, not just a picture."
            demo={<XRDemo />}
          />

          <FeatureSection
            id="sathi"
            eyebrow="AI CONCIERGE"
            title="Meet Sathi. It knows your family."
            description="Ask what to watch tonight. Set a screen limit for the kids. Get last night's match recap. Sathi learns every profile in the house and answers like it already knows the answer."
            outcome="One assistant, four profiles, zero confusion."
            reversed
            demo={<SathiChat />}
          />

          <FeatureSection
            id="play-earn"
            eyebrow="PLAY & EARN"
            title="Watching pays you back."
            description="Every show, game and quiz earns Xstream Coins. Redeem them against your bill or with partner brands. Compete with friends and family on the leaderboard."
            outcome="Your remote just became a rewards card."
            demo={<PlayEarnDemo />}
          />

          <FeatureSection
            id="home-command"
            eyebrow="HOME COMMAND"
            title="The TV is now the hub of your home."
            description="Doorbell rings, camera pops up picture-in-picture, mid-movie. Control your lights, AC and locks without reaching for another app. A cybersecurity shield runs quietly in the background."
            outcome="One screen commands the whole house."
            reversed
            demo={<HomeCommandDemo />}
          />
        </div>

        <EPGStrip />
        <Plans />
        <Comparison />
      </main>
      <Footer />
    </div>
  );
}
