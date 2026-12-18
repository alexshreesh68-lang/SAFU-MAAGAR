import { useEffect, useState } from 'react';
import { ArrowUpRight, Calendar, X } from 'lucide-react';
import {
  NEXT_STEPS,
  ROADMAP_MONTHS,
  ROADMAP_PHASES,
  ROADMAP_TASKS,
  STUDIO_PROJECTS,
} from '../data/seedData';
import type { StudioProject } from '../types/studio';
import { RevealSection } from './RevealSection';
import { SafeImage } from './SafeImage';

const COL_START_CLASS: Record<number, string> = {
  1: 'col-start-1',
  2: 'col-start-2',
  3: 'col-start-3',
  4: 'col-start-4',
  5: 'col-start-5',
  6: 'col-start-6',
  7: 'col-start-7',
  8: 'col-start-8',
};

const COL_SPAN_CLASS: Record<number, string> = {
  1: 'col-span-1',
  2: 'col-span-2',
  3: 'col-span-3',
  4: 'col-span-4',
};

export function ProjectsRoadmap() {
  const [activeProject, setActiveProject] = useState<StudioProject | null>(null);
  const [phaseFilter, setPhaseFilter] = useState<0 | 1 | 2 | 3>(0);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  const visibleTasks =
    phaseFilter === 0
      ? ROADMAP_TASKS
      : ROADMAP_TASKS.filter((task) => task.phase === phaseFilter);

  return (
    <>
      {/* Projects Overview */}
      <RevealSection id="projects" className="border-b border-line py-16 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono text-xs tabular-nums text-accent">
                Section 04 · Current & Upcoming Projects
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-ink leading-[1.04]">
                Productions in motion
              </h2>
              <p className="text-base text-muted leading-relaxed">
                Flagship music releases, repeatable short FB video systems, and upcoming
                commercial ad design suites.
              </p>
            </div>
            <p className="font-mono text-xs tabular-nums text-muted">
              03 Active Tracks · AKA ALEX Studio
            </p>
          </div>

          <div className="space-y-6">
            {STUDIO_PROJECTS.map((project, idx) => {
              const reversed = idx === 1;
              return (
                <article
                  key={project.id}
                  className="rounded-2xl border border-line bg-surface overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
                >
                  <div
                    className={`lg:col-span-5 min-h-[260px] sm:min-h-[320px] lg:min-h-0 overflow-hidden bg-surface-elevated ${
                      reversed ? 'lg:order-2' : ''
                    }`}
                  >
                    <SafeImage
                      src={project.coverImage}
                      alt={project.title}
                      fallbackLabel={project.title}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>

                  <div
                    className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 ${
                      reversed ? 'lg:order-1' : ''
                    }`}
                  >
                    <div className="space-y-3">
                      <p className="font-mono text-xs tabular-nums text-muted">
                        <span className="text-accent font-medium">{project.index}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{project.category}</span>
                        <span aria-hidden="true"> · </span>
                        <span className="text-ink">{project.status}</span>
                        <span aria-hidden="true"> · </span>
                        <span>Target {project.deliveryDate}</span>
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
                        {project.title}
                      </h3>
                      <p className="text-sm sm:text-base text-muted leading-relaxed max-w-[58ch]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pt-5 border-t border-line">
                      <dl className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3 text-sm">
                        <div>
                          <dt className="font-mono text-xs text-muted">Lead</dt>
                          <dd className="font-medium text-ink">{project.lead}</dd>
                        </div>
                        <div>
                          <dt className="font-mono text-xs text-muted">Client</dt>
                          <dd className="font-medium text-ink">{project.client}</dd>
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <dt className="font-mono text-xs text-muted">Next milestone</dt>
                          <dd className="font-medium text-ink">{project.nextMilestone}</dd>
                        </div>
                      </dl>

                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        aria-label={`Open project brief for ${project.title}`}
                        className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-xl border border-line bg-canvas text-sm font-medium text-ink hover:border-accent transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Project Brief
                        <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </RevealSection>

      {/* Implementation Plan & Interactive Jan–Aug Gantt Chart */}
      <RevealSection id="roadmap" className="border-b border-line py-16 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono text-xs tabular-nums text-accent">
                Section 05 · Implementation Plan & Timeline
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-ink leading-[1.04]">
                Three phases, January to August
              </h2>
              <p className="text-base text-muted leading-relaxed">
                Select any phase below to isolate its milestones across the production schedule.
              </p>
            </div>
            <div
              role="tablist"
              aria-label="Filter roadmap by phase"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-surface border border-line self-start lg:self-auto"
            >
              {(
                [
                  { id: 0, label: 'All Phases' },
                  { id: 1, label: 'Phase 01' },
                  { id: 2, label: 'Phase 02' },
                  { id: 3, label: 'Phase 03' },
                ] as { id: 0 | 1 | 2 | 3; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={phaseFilter === item.id}
                  onClick={() => setPhaseFilter(item.id)}
                  className={`h-9 px-3.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    phaseFilter === item.id
                      ? 'bg-accent text-accent-ink font-semibold'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3-Phase Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ROADMAP_PHASES.map((phase) => {
              const selected = phaseFilter === phase.phase;
              return (
                <button
                  key={phase.phase}
                  type="button"
                  onClick={() => setPhaseFilter(selected ? 0 : phase.phase)}
                  className={`p-6 rounded-2xl border text-left transition-colors cursor-pointer space-y-3 ${
                    selected
                      ? 'border-accent bg-accent-soft'
                      : 'border-line bg-surface hover:bg-surface-elevated'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-xs tabular-nums">
                    <span className="text-accent font-medium">Phase {phase.code}</span>
                    <span className="text-muted">{phase.window}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-ink tracking-tight">
                    {phase.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">{phase.summary}</p>
                </button>
              );
            })}
          </div>

          {/* Gantt Schedule */}
          <div className="rounded-2xl border border-line bg-surface overflow-x-auto">
            <div className="min-w-[820px] p-6 space-y-4">
              <div className="grid grid-cols-12 gap-4 items-center pb-3 border-b border-line font-mono text-xs text-muted">
                <div className="col-span-4 flex items-center gap-2">
                  <Calendar className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>Task & Owner</span>
                </div>
                <div className="col-span-8 grid grid-cols-8 gap-2 text-center">
                  {ROADMAP_MONTHS.map((month) => (
                    <span key={month}>{month}</span>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-line/60" data-testid="gantt-rows">
                {visibleTasks.map((task) => {
                  const barTone =
                    task.status === 'Done'
                      ? 'bg-ink/85 text-canvas'
                      : task.status === 'Active'
                        ? 'bg-accent text-accent-ink'
                        : 'bg-surface-elevated text-ink border border-line';
                  return (
                    <div
                      key={task.id}
                      data-testid="gantt-row"
                      className="grid grid-cols-12 gap-4 items-center py-3"
                    >
                      <div className="col-span-4 min-w-0 pr-2">
                        <p className="text-sm font-medium text-ink truncate">{task.title}</p>
                        <p className="text-xs font-mono text-muted tabular-nums truncate">
                          P0{task.phase} · {task.owner} · {task.status}
                        </p>
                      </div>
                      <div className="col-span-8 grid grid-cols-8 gap-2 items-center">
                        <div
                          className={`${COL_START_CLASS[task.startCol] ?? 'col-start-1'} ${
                            COL_SPAN_CLASS[task.spanCols] ?? 'col-span-1'
                          } h-8 rounded-lg px-2 flex items-center min-w-0 overflow-hidden text-[11px] font-mono tabular-nums font-medium ${barTone}`}
                          title={`${task.title} (${task.dateRange})`}
                        >
                          <span className="block w-full text-center truncate">
                            {task.dateRange}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Next Steps Strip */}
          <div className="space-y-6 pt-2">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
              Next steps & studio rollout
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {NEXT_STEPS.map((item) => (
                <div key={item.step} className="pt-5 border-t border-line space-y-2">
                  <p className="font-mono text-xs tabular-nums text-muted">
                    <span className="text-accent font-medium">Step {item.step}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{item.owner}</span>
                  </p>
                  <h4 className="font-display text-lg font-bold text-ink leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-sm text-muted leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Project Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-line bg-canvas text-ink overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-line flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-accent tabular-nums">
                  Project {activeProject.index} · {activeProject.status} · {activeProject.deliveryDate}
                </p>
                <h3 id="project-modal-title" className="font-display text-xl font-extrabold">
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close project brief"
                onClick={() => setActiveProject(null)}
                className="inline-flex items-center justify-center h-10 w-10 rounded-lg border border-line hover:bg-surface cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
              <div className="aspect-[16/9] rounded-xl overflow-hidden border border-line bg-surface">
                <SafeImage
                  src={activeProject.coverImage}
                  alt={activeProject.title}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="space-y-1.5">
                <p className="font-mono text-xs text-muted">Overview</p>
                <p className="text-sm sm:text-base text-ink/90 leading-relaxed">
                  {activeProject.summary}
                </p>
              </div>
              <div className="space-y-1.5">
                <p className="font-mono text-xs text-muted">Objective</p>
                <p className="text-sm text-muted leading-relaxed">{activeProject.objective}</p>
              </div>
              <div className="space-y-2 pt-3 border-t border-line">
                <p className="font-mono text-xs text-muted">Key Deliverables</p>
                <ul className="space-y-2">
                  {activeProject.deliverables.map((item) => (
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
    </>
  );
}
