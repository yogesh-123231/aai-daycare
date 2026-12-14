/**
 * Trustee message page (URL: /about/trustee-message). Only arranges kit components.
 * Content: src/data/trustee.js
 */
import { LuBookOpen, LuHeartPulse, LuHandHeart } from "@/lib/icons";
import PageBanner from "@/components/ui/PageBanner";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import PersonPhoto from "@/components/ui/PersonPhoto";
import PullQuote from "@/components/ui/PullQuote";
import BodyText from "@/components/ui/BodyText";
import StatStrip from "@/components/ui/StatStrip";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ContactCard from "@/components/ui/ContactCard";
import JoinBand from "@/components/ui/JoinBand";
import Reveal from "@/components/motion/Reveal";
import { trusteeData } from "@/data/trustee";
import { site } from "@/data/site";

export const metadata = { title: "Trustee message" };

const pillarIcons = [LuBookOpen, LuHeartPulse, LuHandHeart];

export default function AboutTrusteeMessagePage() {
  const pillars = trusteeData.pillars.map((p, i) => ({
    ...p,
    icon: pillarIcons[i],
  }));

  return (
    <>
      <PageBanner
        label={trusteeData.banner.label}
        title={trusteeData.banner.title}
        image={trusteeData.banner.image}
      />

      <Section tone="white">
        <div className="grid items-center gap-[clamp(2rem,5vw,4.5rem)] md:grid-cols-[0.9fr_1.1fr]">
          <Reveal from="right">
            <PersonPhoto
              photo={trusteeData.founder.photo}
              name={trusteeData.founder.name}
              role={trusteeData.founder.role}
            />
          </Reveal>

          <Reveal from="left" className="space-y-[clamp(1rem,1.8vw,1.5rem)]">
            <PullQuote>{trusteeData.quote}</PullQuote>
            {trusteeData.message.map((para) => (
              <BodyText key={para}>{para}</BodyText>
            ))}
          </Reveal>
        </div>
      </Section>

      <StatStrip items={trusteeData.stats} />

      <Section tone="mist">
        <SectionTitle
          title="Our promise to every family"
          text="Three pillars that guide our daily work at Aai Day Care Sanstha."
        />
        <ul className="mt-[clamp(2rem,4vw,3rem)] grid gap-[clamp(1rem,1.8vw,1.5rem)] sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p, i) => (
            <li key={p.title}>
              <Reveal from="up" delay={i * 0.08} className="h-full">
                <SpotlightCard
                  icon={p.icon}
                  number={i + 1}
                  title={p.title}
                  text={p.text}
                />
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="white">
        <ContactCard
          title={trusteeData.contact.title}
          name={trusteeData.contact.name}
          role={trusteeData.contact.role}
          address={trusteeData.contact.address}
          phones={site.phones}
        />
      </Section>

      <JoinBand />
    </>
  );
}
