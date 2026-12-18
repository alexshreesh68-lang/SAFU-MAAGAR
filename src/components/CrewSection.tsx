import { useEffect, useState } from 'react';
import { ArrowUpRight, Award, X } from 'lucide-react';
import { CREW_MEMBERS, STUDIO_PHOTOS } from '../data/seedData';
import type { CrewMember } from '../types/studio';
import { RevealSection } from './RevealSection';
import { SafeImage } from './SafeImage';

function MonogramPlate({ monogram, label }: { monogram: string; label: string }) {
  return (
    <div
      role="img"
      aria-label={`${label} studio monogram`}
      className="relative h-full w-full bg-surface-elevated flex flex-col justify-between p-6 overflow-hidden"
    >
      <div className="flex items-center justify-between text-xs font-mono text-muted">
        <span>AKA ALEX</span>
        <span className="text-accent">02/04/2025</span>
      </div>
      <div className="my-auto flex items-end justify-between gap-4">
        <span className="font-display text-6xl sm:text-7xl font-extrabold tracking-tight text-ink leading-none">
          {monogram}
        </span>
        <svg
          viewBox="0 0 64 40"
          className="h-10 w-16 text-accent shrink-0"
          aria-hidden="true"
        >
          <rect x="2" y="18" width="5" height="22" rx="1.5" fill="currentColor" opacity="0.4" />
          <rect x="13" y="10" width="5" height="30" rx="1.5" fill="currentColor" opacity="0.7" />
          <rect x="24" y="4" width="5" height="36" rx="1.5" fill="currentColor" />
          <rect x="35" y="12" width="5" height="28" rx="1.5" fill="currentColor" opacity="0.8" />
          <rect x="46" y="7" width="5" height="33" rx="1.5" fill="currentColor" opacity="0.55" />
          <rect x="57" y="16" width="5" height="24" rx="1.5" fill="currentColor" opacity="0.35" />
        </svg>
      </div>
      <p className="font-mono text-xs text-muted truncate">{label}</p>
    </div>
  );
}

export function CrewSection() {
  const [selectedMember, setSelectedMember] = useState<CrewMember | null>(null);

  useEffect(() => {
    if (!selectedMember) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedMember(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedMember]);

  return (
    <RevealSection id="crew" className="border-b border-line py-16 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 space-y-14">
        {/* Contrasting Editorial Founder Spotlight */}
        <div className="rounded-2xl overflow-hidden bg-paper text-paper-ink grid grid-cols-1 lg:grid-cols-12 items-stretch border border-line">
          <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <p className="font-mono text-xs tabular-nums text-paper-accent font-medium">
                Section 03 · Welcome to the Studio · AKA ALEX
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.02]">
                Alex Shreesh
              </h2>
              <p className="text-base sm:text-lg font-medium opacity-80">
                Founder, Lead Artist & Executive Producer
              </p>
              <p className="text-sm sm:text-base leading-relaxed opacity-75 max-w-[48ch]">
                Built around authentic studio sound and bold visual storytelling, Alex Shreesh
                Music Studio connects original music with VFX, vertical Facebook videos, and
                commercial ad design under one consistent creative voice.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-current/15">
              <div>
                <p className="font-mono text-xs opacity-60">Alias</p>
                <p className="font-display text-lg font-bold">AKA ALEX</p>
              </div>
              <div>
                <p className="font-mono text-xs opacity-60">Focus</p>
                <p className="font-display text-lg font-bold">Music & VFX</p>
              </div>
              <div>
                <p className="font-mono text-xs opacity-60">Direct</p>
                <p className="font-display text-lg font-bold">WWW.ALEX</p>
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-6 min-h-[320px] sm:min-h-[420px] lg:min-h-0 bg-[#efedee]">
            <SafeImage
              src={STUDIO_PHOTOS.editorialWhite}
              alt="Editorial studio portrait of Alex Shreesh wearing a black cap and dark denim jacket against a clean off-white backdrop"
              fallbackLabel="ALEX SHREESH"
              className="h-full w-full object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="hidden lg:block absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-paper via-paper/50 to-transparent pointer-events-none"
            />
          </div>
        </div>

        {/* Crew & 02/04/2025 Promotions */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs tabular-nums text-accent">
                Meet the Crew · 02/04/2025 Promotions
              </p>
              <h3 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-ink">
                Congratulations on your promotions
              </h3>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                Recognizing the team members stepping into expanded leadership across VFX, ad
                design, production workflow, and short-form video.
              </p>
            </div>
            <p className="font-mono text-xs tabular-nums text-muted inline-flex items-center gap-2 shrink-0">
              <Award className="h-4 w-4 text-accent" aria-hidden="true" />
              Announced 02/04/2025 · AKA ALEX
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CREW_MEMBERS.map((member) => (
              <article key={member.id} className="group flex flex-col gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedMember(member)}
                  aria-label={`Read bio for ${member.name}`}
                  className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-line bg-surface text-left cursor-pointer"
                >
                  {member.photo ? (
                    <SafeImage
                      src={member.photo}
                      alt={member.name}
                      fallbackLabel={member.name}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <MonogramPlate monogram={member.monogram} label={member.name} />
                  )}
                </button>

                <div className="space-y-1.5 px-0.5">
                  <p className="font-mono text-xs tabular-nums text-muted">
                    <span className="text-accent">{member.discipline}</span>
                    {member.promotedDate && (
                      <>
                        <span aria-hidden="true"> · </span>
                        <span>Promoted {member.promotedDate}</span>
                      </>
                    )}
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-xl font-bold text-ink tracking-tight">
                      <button
                        type="button"
                        onClick={() => setSelectedMember(member)}
                        className="text-left hover:text-accent transition-colors cursor-pointer"
                      >
                        {member.name}
                      </button>
                    </h4>
                    <ArrowUpRight
                      className="h-4 w-4 text-muted group-hover:text-accent shrink-0 transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-sm font-medium text-ink/85">{member.role}</p>
                  <p className="text-sm text-muted leading-relaxed line-clamp-2">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Member Bio Modal */}
      {selectedMember && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="crew-modal-title"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-line bg-canvas text-ink overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-line flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-accent tabular-nums">
                  {selectedMember.discipline}
                  {selectedMember.promotedDate ? ` · Promoted ${selectedMember.promotedDate}` : ''}
                </p>
                <h3 id="crew-modal-title" className="font-display text-xl font-extrabold">
                  {selectedMember.name}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close team profile"
                onClick={() => setSelectedMember(null)}
                className="inline-flex items-center justify-center h-10 w-10 rounded-lg border border-line hover:bg-surface cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-6 space-y-5">
              <div>
                <p className="text-sm font-semibold text-ink">{selectedMember.role}</p>
                {selectedMember.previousRole && (
                  <p className="text-xs text-muted mt-0.5">
                    Previously: {selectedMember.previousRole}
                  </p>
                )}
              </div>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {selectedMember.bio}
              </p>
              <div className="space-y-2 pt-3 border-t border-line">
                <p className="font-mono text-xs text-muted">Key Responsibilities</p>
                <ul className="space-y-2">
                  {selectedMember.responsibilities.map((item) => (
                    <li key={item} className="text-sm text-ink flex items-start gap-2.5">
                      <span className="font-mono text-xs text-accent mt-0.5" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </RevealSection>
  );
}
