import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronRight } from 'lucide-react';
import { OUR_STORY_CONTENT, MAMIO_DIFFERENCE_PILLARS } from '../../data/content/siteContent';
import { MAMIO_CHARACTERS } from '../../data/characters/characters';
import { MamioLogo } from '../../components/common/MamioLogo';
import { WoodSignHeading } from '../../components/common/WoodSignHeading';
import { MeadowDivider, StorybookSkyBackdrop } from '../../components/common/StorybookDecor';
import { useStoryScrollEffects } from '../../hooks/useStoryScrollEffects';
import { usePageMeta } from '../../hooks/usePageMeta';

export const OurStoryPage: React.FC = () => {
  usePageMeta(
    'Our Story — A Little Dream, A Big Smile!',
    'Discover the philosophy, mission, and imaginative world behind MAMIO kids’ soaps.'
  );
  const pageRef = useRef<HTMLDivElement | null>(null);
  useStoryScrollEffects(pageRef);

  return (
    <div ref={pageRef} className="min-h-screen relative overflow-hidden surface-storybook-sky pt-28">
      <StorybookSkyBackdrop showRainbow />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 pb-16 space-y-14">
        {/* Hero Storybook Card */}
        <div className="story-card rounded-[2.5rem] p-8 sm:p-12 text-center space-y-5">
          <div className="flex justify-center">
            <MamioLogo size="lg" glow shimmer priority />
          </div>
          <WoodSignHeading
            title="Our Story"
            subtitle="A Little Dream, A Big Smile!"
            showHearts
          />
          <p className="mx-auto max-w-2xl text-base sm:text-lg font-semibold leading-relaxed text-[#36547A]">
            {OUR_STORY_CONTENT.introduction}
          </p>
        </div>

        {/* Mission & Philosophy */}
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <div data-scroll-split-left className="lg:col-span-5 story-card rounded-[2.25rem] p-8 space-y-4">
            <span className="inline-block rounded-full bg-[#FFE15A] px-4 py-1 text-xs font-extrabold text-[#5B2B04]">
              Our Brand Mission
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#14335B]">
              Honest Soaps & Happy Bath Times
            </h2>
            <p className="text-sm sm:text-base font-semibold leading-relaxed text-[#36547A]">
              {OUR_STORY_CONTENT.mission}
            </p>
            <p className="rounded-2xl border-2 border-dashed border-[#5ECBFF] bg-[#EDF9FF] p-4 text-xs font-bold text-[#0A4DA2]">
              {OUR_STORY_CONTENT.editableHistoryPlaceholder}
            </p>
          </div>

          <div data-scroll-stagger className="lg:col-span-7 space-y-4">
            {OUR_STORY_CONTENT.philosophy.map((item, idx) => (
              <div data-scroll-item key={item.title} className="story-card rounded-3xl p-7">
                <span className="inline-block rounded-full bg-[#DCF6FF] px-3 py-1 text-xs font-extrabold text-[#087DEB]">
                  Chapter 0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#14335B]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base font-semibold leading-relaxed text-[#36547A]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Parent Trust Pillars */}
        <div className="space-y-8">
          <WoodSignHeading title="The Mamio Difference" subtitle="Built around trust and clarity for parents." />
          <div className="grid gap-5 md:grid-cols-2">
            {MAMIO_DIFFERENCE_PILLARS.map((pillar) => (
              <div key={pillar.title} className="story-card rounded-3xl p-7 space-y-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#087DEB]">
                  <CheckCircle2 className="h-4 w-4 text-[#1FA11A]" />
                  {pillar.tag}
                </span>
                <h3 className="font-display text-2xl font-bold text-[#14335B]">{pillar.title}</h3>
                <p className="text-sm font-semibold leading-relaxed text-[#36547A]">
                  {pillar.description}
                </p>
                {pillar.placeholderNote && (
                  <p className="rounded-xl bg-[#FFF6D6] px-3 py-2 text-xs font-bold text-[#8A5416]">
                    {pillar.placeholderNote}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <MeadowDivider />
    </div>
  );
};
