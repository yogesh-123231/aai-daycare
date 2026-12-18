/**
 * Testimonials page (URL: /about/testimonials).
 */
import ScrollCard from "@/components/motion/ScrollCard";
import PageBanner from "@/components/ui/PageBanner";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import JoinBand from "@/components/ui/JoinBand";
import Reveal from "@/components/motion/Reveal";

export const metadata = { title: "Testimonials" };

const testimonials = [
  {
    initial: "S",
    name: "Mrs Seema Singh",
    role: "Parent",
    quote:
      "\"What began with just a few parents has today become a lifeline for many families. For ours, Aai Day Care stands as a shining example of what compassion, commitment, and a strong sense of community can achieve. My son is autistic, and since joining Aai Day Care, there has been a remarkable and positive change in his behaviour and hyperactivity.\"",
    tone: "violet",
  },
  {
    initial: "A",
    name: "Smt. Anita Dokade",
    role: "Parent",
    quote:
      "\"Aai Day Care has been a true blessing for our family. Since joining, my daughter has become more confident, expressive, and independent. The staff is loving, patient, and truly understands the unique needs of every child.\"",
    tone: "white",
  },
  {
    initial: "M",
    name: "Smt. Malati Keskar",
    role: "Parent",
    quote:
      "\"For us, Aai Day Care is not just a centre... it is my son's second home. The warmth, love, and personal attention given to each child are deeply reassuring. As parents, we feel supported, understood, and never alone on this journey.\"",
    tone: "sun",
  },
  {
    initial: "A",
    name: "Mr. Amar Varde",
    role: "Parent",
    quote:
      "\"Before coming to Aai Day Care, we were worried about our son's future. Today, we see hope, progress, and happiness in him. The team here treats every child with respect and helps them grow at their own pace.\"",
    tone: "white",
  },
  {
    initial: "D",
    name: "Shri Dharmesh Pote",
    role: "Parent",
    quote:
      "\"Aai Day Care has brought a positive change into our daughter's life. She is autistic and earlier struggled with attention and hyperactivity. With the care, therapies, and structured activities here, she has learned to sit calmly and focus better, and today she is able to attend school for the entire day. We are truly grateful to the entire team.\"",
    tone: "violet",
  },
  {
    initial: "U",
    name: "Shri Umesh More",
    role: "Parent",
    quote:
      "\"As parents, nothing matters more than knowing your child is safe, loved, and understood. At Aai Day Care, our daughter, who is pursuing her SSC Board examination under NIOS, receives not only therapy and training, but also affection, patience, and encouragement every day.\"",
    tone: "sun",
  },
  {
    initial: "N",
    name: "Mrs. Neelima Dighe",
    role: "Parent",
    quote:
      "\"The therapies, activities, and emotional support provided at Aai Day Care have made a remarkable difference in my child's life. Every child here is treated with dignity and respect, and we will always be grateful to this compassionate team.\"",
    tone: "white",
  },
];

const toneStyles = {
  violet: "bg-violet text-white -rotate-1",
  sun: "bg-sun text-violet-dark -rotate-1",
  white: "bg-white text-ink rotate-1",
};

const badgeStyles = {
  violet: "bg-sun text-violet-dark",
  sun: "bg-violet-dark text-white",
  white: "bg-violet text-white",
};

export default function AboutTestimonialsPage() {
  return (
    <>
      <PageBanner
        label="About us"
        title="Testimonials"
        image="/images/shared/annual11-scaled.jpg"
      />

      <Section tone="white" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[6vw] top-[15%] h-[16vw] w-[16vw] rounded-full bg-mist"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-[22%] h-8 w-8 rounded-full bg-sun"
        />
        <div className="mx-auto max-w-2xl text-center">
          <span className="info-pill bg-sun font-bold text-violet-dark">
            Real Stories. Real Journeys. Testimonials
          </span>
        </div>
        <div className="mt-3">
          <SectionTitle
            title="What parents say about Aai"
            text="Every family here has a story. These are a few of them, in their own words."
          />
        </div>
      </Section>

      <Section tone="mist" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-12 right-[4%] h-14 w-14 rounded-full bg-sun"
        />
        <div className="grid gap-[clamp(1.25rem,2.4vw,2rem)] md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} from="up" delay={i * 0.06}>
              <ScrollCard
                as="article"
                className={`relative rounded-2xl p-[clamp(1.4rem,2.4vw,2rem)] shadow-md transition card-hover:rotate-0 card-hover:shadow-lg ${
                  toneStyles[t.tone]
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-base font-bold ${
                        badgeStyles[t.tone]
                      }`}
                    >
                      {t.initial}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold leading-tight">
                        {t.name}
                      </h3>
                      <p className="text-xs opacity-75">{t.role}</p>
                    </div>
                  </div>
                  <span aria-hidden="true" className="font-display text-3xl leading-none opacity-25">
                    &rdquo;
                  </span>
                </div>
                <p className="mt-4 text-[clamp(0.88rem,0.95vw,0.96rem)] leading-relaxed opacity-90">
                  {t.quote}
                </p>
              </ScrollCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <JoinBand />
    </>
  );
}
