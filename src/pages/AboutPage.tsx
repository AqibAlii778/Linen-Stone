import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BUSINESS, IMAGES, type PageRoute } from '../data/restaurant';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [storyImgFailed, setStoryImgFailed] = useState(false);

  return (
    <div className="animate-fade-in">
      {/* Page Header & Story Split */}
      <section className="bg-[#141412] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#D4A548]">
                {BUSINESS.story.eyebrow}
              </p>
              <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.08] text-[#F5EFE6] sm:text-5xl lg:text-6xl">
                {BUSINESS.story.heading}
              </h1>
              <p className="mt-5 font-serif text-xl italic leading-relaxed text-[#E3DACB]">
                {BUSINESS.story.lead}
              </p>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#C2B8A8]">
                {BUSINESS.story.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-[#D4A548] px-6 py-3 text-sm font-semibold text-[#141412] transition-colors hover:bg-[#E0B866]"
                >
                  <span>View the Menu</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[320px] overflow-hidden rounded-sm border border-[#2a2822] bg-[#1b1a17]">
                {!storyImgFailed ? (
                  <img
                    src={IMAGES.saffronDessert}
                    alt="Warm saffron pistachio tart alongside poached pear and clotted cream on dark stoneware"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setStoryImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[320px] items-center justify-center bg-[#1c1b18] p-8 text-center">
                    <span className="font-serif text-3xl text-[#D4A548]">
                      {BUSINESS.name}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Band (Warm Cream Linen Contrast) */}
      <section className="bg-[#F2ECE1] py-20 text-[#1B1A17] sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#8F681D]">
              Our Values
            </p>
            <h2 className="mt-2 font-serif text-4xl font-medium text-[#1B1A17] sm:text-5xl">
              What guides every service
            </h2>
          </div>

          <div className="mt-12 grid gap-10 border-t border-[#d9d0c1] pt-10 md:grid-cols-3">
            {BUSINESS.values.map((value) => (
              <div key={value.index} className="space-y-3">
                <span className="font-serif text-2xl font-medium tabular-nums text-[#8F681D]">
                  {value.index}
                </span>
                <h3 className="font-serif text-3xl font-medium text-[#1B1A17]">
                  {value.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4b453c]">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kitchen Team Section */}
      <section className="bg-[#141412] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#D4A548]">
              Kitchen Team
            </p>
            <h2 className="mt-2 font-serif text-4xl font-medium text-[#F5EFE6] sm:text-5xl">
              The people behind the hearth
            </h2>
            <p className="mt-3 text-base text-[#C2B8A8]">
              A focused culinary team dedicated to seasonal preparation, steady
              embers, and warm table service.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {BUSINESS.team.map((member) => (
              <article
                key={member.id}
                className="flex flex-col border-t border-[#312e28] pt-6"
              >
                <div
                  aria-hidden="true"
                  className="flex h-20 w-20 items-center justify-center rounded-full border border-[#D4A548]/60 bg-[#1c1b18] font-serif text-2xl font-medium tracking-wider text-[#D4A548]"
                >
                  {member.initials}
                </div>

                <h3 className="mt-5 font-serif text-3xl font-medium text-[#F5EFE6]">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#D4A548]">
                  {member.role}
                  <span aria-hidden="true" className="mx-1.5 text-[#5a544a]">
                    ·
                  </span>
                  <span className="text-[#C2B8A8]">{member.discipline}</span>
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#C2B8A8]">
                  {member.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
