/**
 * Training page (URL: /programmes/training).
 * Content: src/data/programmesAndSupport.js
 */
import PageBanner from "@/components/ui/PageBanner";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import TrainingCardGrid from "@/components/programmes/TrainingCardGrid";
import JoinBand from "@/components/ui/JoinBand";
import { trainingData } from "@/data/programmesAndSupport";

export const metadata = { title: "Training" };

export default function ProgrammesTrainingPage() {
  return (
    <>
      <PageBanner
        label={trainingData.banner.label}
        title={trainingData.banner.title}
        image={trainingData.banner.image}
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
          <span className="inline-block rounded-full bg-sun px-3.5 py-1 text-xs font-bold text-violet-dark">
            {trainingData.tag}
          </span>
        </div>
        <div className="mt-3">
          <SectionTitle title={trainingData.title} text={trainingData.text} />
        </div>
      </Section>

      <Section tone="mist" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 right-[6%] h-20 w-20 rounded-full bg-sun"
        />
        <TrainingCardGrid items={trainingData.items} />
      </Section>

      <JoinBand />
    </>
  );
}
