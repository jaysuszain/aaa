"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, MapPin, Download, ArrowRight, Layers, Wand2 } from "lucide-react";

type Link = { label: string; href: string };
type Step = { id: string; title: string; description: string; timeMin?: number; timeMax?: number; costBand?: "$"|"$$"|"$$$"; links?: Link[] };
type Phase = { name: string; steps: Step[] };
type Route = { name: string; phases: Phase[] };
type Template = { id: string; fromRole: string; toRole: string; localeTags: string[]; routes: Route[] };

const phaseColors: Record<string, string> = {
  Education: "bg-blue-50 border-blue-200",
  Skills: "bg-green-50 border-green-200",
  Experience: "bg-purple-50 border-purple-200",
  Portfolio: "bg-amber-50 border-amber-200",
  Network: "bg-pink-50 border-pink-200",
  Milestones: "bg-cyan-50 border-cyan-200",
  Optional: "bg-slate-50 border-slate-200",
};

const templates: Template[] = [
  {
    id: "gd-to-cd-fashion",
    fromRole: "graphic designer",
    toRole: "creative director (fashion media)",
    localeTags: ["Global", "UAE"],
    routes: [
      {
        name: "Academic",
        phases: [
          {
            name: "Education",
            steps: [
              { id: "ed1", title: "Bachelor's in Graphic Design or related", description: "Foundational degree with focus on typography, editorial systems, and art direction.", timeMin: 36, timeMax: 48, costBand: "$$$", links: [{ label: "edX Graphic Design", href: "https://www.edx.org/learn/graphic-design" }] },
              { id: "ed2", title: "Optional Master's/MDes", description: "Deepen leadership and editorial specialization.", timeMin: 12, timeMax: 24, costBand: "$$$" },
            ],
          },
          {
            name: "Skills",
            steps: [
              { id: "sk1", title: "Editorial design & typography mastery", description: "Design magazine spreads, grids, and headline hierarchies to professional standards.", timeMin: 3, timeMax: 6, costBand: "$", links: [{ label: "Type Network", href: "https://typenetwork.com/" }] },
              { id: "sk2", title: "Leadership & art direction", description: "Practice briefs with photographers and stylists; run critiques.", timeMin: 6, timeMax: 12 },
            ],
          },
          {
            name: "Experience",
            steps: [
              { id: "ex1", title: "2–4 yrs Designer (agency/media)", description: "Ship editorial and brand campaigns with measurable outcomes.", timeMin: 24, timeMax: 48 },
              { id: "ex2", title: "2–3 yrs Senior/Lead, then 1–2 yrs Art Director", description: "Own cover stories; manage 3–5 designers.", timeMin: 36, timeMax: 60 },
            ],
          },
          {
            name: "Portfolio",
            steps: [{ id: "pf1", title: "Curate editorial spreads & campaigns", description: "Showcase 8–12 high‑impact projects with process notes.", timeMin: 4, timeMax: 6 }],
          },
          {
            name: "Network",
            steps: [{ id: "nw1", title: "Join design associations & fashion weeks", description: "Target speaking slots, juries, and collabs with editors.", timeMin: 6, timeMax: 12 }],
          },
          {
            name: "Milestones",
            steps: [
              { id: "ms1", title: "Lead multi‑channel cover story", description: "Concept → shoot → layout → rollout; document KPIs.", timeMin: 6, timeMax: 12 },
              { id: "ms2", title: "Awards/Shortlists (D&AD/ADC)", description: "Enter annual cycles with strongest work.", timeMin: 3, timeMax: 6 },
            ],
          },
        ],
      },
      {
        name: "Vocational",
        phases: [
          { name: "Education", steps: [{ id: "edv1", title: "Bootcamps & apprenticeships", description: "Intensive layout, art direction, and production workflows.", timeMin: 3, timeMax: 9, costBand: "$$" }] },
          { name: "Experience", steps: [{ id: "exv1", title: "Assistant Art Director → Art Director", description: "Shadow shoots; co‑own issues and brand campaigns.", timeMin: 18, timeMax: 36 }] },
          { name: "Portfolio", steps: [{ id: "pfv1", title: "Build live editorial work", description: "Pitch to indie mags; collaborate with photographers.", timeMin: 4, timeMax: 8 }] },
        ],
      },
    ],
  },
  {
    id: "student-to-english-teacher",
    fromRole: "student",
    toRole: "english teacher",
    localeTags: ["Global", "UAE"],
    routes: [
      {
        name: "Academic",
        phases: [
          { name: "Education", steps: [
            { id: "ba1", title: "BA in English/Education", description: "Degree with pedagogy & practicum.", timeMin: 36, timeMax: 48, costBand: "$$$" },
            { id: "pgce1", title: "PGCE / Teaching License (local)", description: "Meets ministry requirements; check locale.", timeMin: 9, timeMax: 12, costBand: "$$$" },
          ]},
          { name: "Experience", steps: [{ id: "exet1", title: "Classroom practicum", description: "Supervised teaching placement.", timeMin: 3, timeMax: 6 }]},
          { name: "Milestones", steps: [{ id: "mset1", title: "Licensure approved", description: "Eligible for public/private school roles.", timeMin: 1, timeMax: 2 }]},
        ],
      },
      {
        name: "Vocational",
        phases: [
          { name: "Education", steps: [
            { id: "celta1", title: "CELTA (Cambridge)", description: "4–12 weeks; assessed teaching practice; adult learners.", timeMin: 1, timeMax: 3, costBand: "$$", links: [{ label: "CELTA overview", href: "https://www.cambridgeenglish.org/teaching-english/teaching-qualifications/celta/" }] },
          ]},
          { name: "Experience", steps: [{ id: "expvoc1", title: "6–12 months ESL teaching", description: "Language center or online platform; gather references.", timeMin: 6, timeMax: 12 }]},
          { name: "Milestones", steps: [{ id: "del1", title: "DELTA (optional)", description: "Advance to senior roles; specialize (EAP/Young Learners/Business).", timeMin: 6, timeMax: 12, costBand: "$$$" }]},
        ],
      },
    ],
  },
];

const providers = [
  { id: "uae-aus-gd", name: "American University of Sharjah", type: "University", locales: ["UAE"], url: "https://www.aus.edu/", estCost: "$$$$", duration: "4 years" },
  { id: "uae-uos-gd", name: "University of Sharjah", type: "University", locales: ["UAE"], url: "https://www.sharjah.ac.ae/", estCost: "$$$$", duration: "4 years" },
  { id: "global-edx", name: "edX (Graphic Design)", type: "Online Course", locales: ["Global"], url: "https://www.edx.org/", estCost: "$–$$", duration: "Self‑paced" },
  { id: "cam-celta", name: "Cambridge CELTA Providers", type: "Certificate", locales: ["Global","UAE"], url: "https://www.cambridgeenglish.org/", estCost: "$$", duration: "4–12 weeks" },
  { id: "iatefl", name: "IATEFL", type: "Association", locales: ["Global"], url: "https://iatefl.org/", estCost: "$", duration: "Ongoing" },
];

function normalize(s: string) { return s.trim().toLowerCase(); }
function matchTemplate(aNow: string, bThen: string): Template | null {
  const a = normalize(aNow); const b = normalize(bThen);
  const candidates = templates.filter((t) => a.includes(t.fromRole) && b.includes(t.toRole.split(" (")[0]));
  if (candidates.length) return candidates[0];
  const loose = templates.find((t) => a.includes(t.fromRole) || b.includes(t.toRole.split(" (")[0]));
  return loose || null;
}
function sumMonths(phases: Phase[]) {
  let min=0, max=0;
  phases.forEach((p)=>p.steps.forEach((s)=>{ if(typeof s.timeMin==="number") min+=s.timeMin!; if(typeof s.timeMax==="number") max+=s.timeMax!; }));
  return { min, max };
}
function monthsToYearsRange(min: number, max: number) {
  const y1 = (min/12).toFixed(1), y2 = (max/12).toFixed(1); return `${y1}–${y2} yrs`;
}
function chooseLocales(locationText: string) {
  const txt = normalize(locationText);
  if (txt.includes("uae") || txt.includes("dubai") || txt.includes("sharjah") || txt.includes("abu dhabi")) return ["UAE","Global"];
  return ["Global"];
}

const Chip: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="inline-flex items-center rounded-full border border-slate-300 px-3 py-1 text-sm text-slate-700 bg-white shadow-sm">{children}</span>
);
const ProviderCard: React.FC<{ p: any }> = ({ p }) => (
  <a href={p.url} target="_blank" rel="noreferrer" className="block border rounded-xl p-3 hover:shadow-md transition bg-white">
    <div className="text-sm font-semibold">{p.name}</div>
    <div className="text-xs text-slate-600">{p.type} • {p.duration} • Cost {p.estCost}</div>
  </a>
);
const PhaseCard: React.FC<{ phase: Phase; checked: Record<string, boolean>; onToggle: (id:string)=>void }> = ({ phase, checked, onToggle }) => (
  <div className={`min-w-[280px] max-w-sm rounded-2xl border ${phaseColors[phase.name] || "bg-slate-50 border-slate-200"} p-4 mr-4`}>
    <div className="font-semibold mb-2 flex items-center gap-2"><Layers className="w-4 h-4"/>{phase.name}</div>
    <ul className="space-y-3">
      {phase.steps.map((s)=> (
        <li key={s.id} className="bg-white/60 backdrop-blur rounded-xl border border-white px-3 py-2">
          <label className="flex items-start gap-2">
            <input type="checkbox" className="mt-1" checked={!!checked[s.id]} onChange={()=>onToggle(s.id)} />
            <div>
              <div className="text-sm font-medium">{s.title}</div>
              <div className="text-xs text-slate-600">{s.description}</div>
              <div className="text-[10px] text-slate-500 mt-1">
                {typeof s.timeMin==="number" && typeof s.timeMax==="number" && (<span>Time {s.timeMin}–{s.timeMax} mo</span>)}
                {s.costBand && <span className="ml-2">Cost {s.costBand}</span>}
              </div>
              {s.links && s.links.length>0 && (
                <div className="mt-1 flex flex-wrap gap-2">
                  {s.links.map((l)=> (<a key={l.href} className="text-[11px] underline" href={l.href} target="_blank" rel="noreferrer">{l.label}</a>))}
                </div>
              )}
            </div>
          </label>
        </li>
      ))}
    </ul>
  </div>
);

export default function Page() {
  const [iam, setIam] = useState("");
  const [abt, setAbt] = useState("");
  const [loc, setLoc] = useState("Sharjah, UAE");
  const [submitted, setSubmitted] = useState(false);
  const [activeRoute, setActiveRoute] = useState(0);
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const chosenTemplate = useMemo(()=>matchTemplate(iam, abt), [iam, abt]);
  const locales = useMemo(()=>chooseLocales(loc), [loc]);
  const providerList = useMemo(()=>providers.filter((p)=>p.locales.some((l:string)=>locales.includes(l))), [locales]);
  const route = chosenTemplate?.routes?.[activeRoute];
  const totals = useMemo(()=> (route ? sumMonths(route.phases) : { min:0, max:0 }), [route]);

  function onGenerate(e: React.FormEvent) { e.preventDefault(); setSubmitted(true); }
  function reset() { setSubmitted(false); setActiveRoute(0); setChecked({}); }
  function toggleCheck(id:string) { setChecked((c)=>({ ...c, [id]: !c[id] })); }
  function printable() { if (typeof window !== "undefined") window.print(); }

  return (
    <div className="min-h-screen">
      <header className="px-6 md:px-10 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-slate-900 text-white grid place-items-center font-bold">A2B</div>
          <div className="font-semibold">About2Be</div>
        </div>
        <div className="flex items-center gap-2 print:hidden">
          <span className="inline-flex items-center rounded-full border border-slate-300 px-3 py-1 text-sm text-slate-700 bg-white shadow-sm">
            <MapPin className="w-4 h-4 mr-1" />
            <input value={loc} onChange={(e)=>setLoc(e.target.value)} className="outline-none bg-transparent w-40" />
          </span>
        </div>
      </header>

      <main className="px-6 md:px-10">
        <AnimatePresence initial={false}>
          {!submitted && (
            <motion.section key="stage-input" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="max-w-3xl mx-auto text-center py-12">
              <h1 className="text-3xl md:text-5xl font-semibold tracking-tight">From who you are to who you’re about to be.</h1>
              <p className="mt-3 text-slate-600">Enter your current role and your target. We’ll map the key steps in seconds.</p>
              <form onSubmit={onGenerate} className="mt-8 space-y-4">
                <motion.div layout className="bg-white/70 backdrop-blur rounded-2xl p-4 shadow border">
                  <label className="text-sm font-medium text-slate-700">I am…</label>
                  <input value={iam} onChange={(e)=>setIam(e.target.value)} placeholder="e.g., Graphic designer / Student" className="w-full mt-1 px-3 py-3 rounded-xl border outline-none focus:ring-2 focus:ring-slate-300"/>
                </motion.div>
                <motion.div layout className="bg-white/70 backdrop-blur rounded-2xl p-4 shadow border">
                  <label className="text-sm font-medium text-slate-700">About to be…</label>
                  <input value={abt} onChange={(e)=>setAbt(e.target.value)} placeholder="e.g., Creative Director at Vogue / English Teacher" className="w-full mt-1 px-3 py-3 rounded-xl border outline-none focus:ring-2 focus:ring-slate-300"/>
                </motion.div>
                <div className="flex justify-center gap-3 pt-2">
                  <button type="submit" className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-900 text-white font-medium hover:opacity-90">
                    <Wand2 className="w-4 h-4"/> Generate roadmap <ArrowRight className="w-4 h-4"/>
                  </button>
                </div>
              </form>
              <div className="mt-6 text-xs text-slate-500">This is guidance, not a guarantee. Requirements vary by country and institution.</div>
            </motion.section>
          )}

          {submitted && (
            <motion.section key="stage-results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="grid lg:grid-cols-[1fr_320px] gap-6 items-start py-4">
                <div>
                  <div className="bg-white rounded-2xl border p-5 shadow-sm">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div>
                        <div className="text-xs uppercase tracking-wide text-slate-500">Path</div>
                        <div className="text-xl md:text-2xl font-semibold">{iam || "(your role)"} → {abt || "(target)"}</div>
                      </div>
                      <div className="flex items-center gap-2 print:hidden">
                        <button onClick={printable} className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border bg-white hover:bg-slate-50">
                          <Download className="w-4 h-4"/> Save PDF
                        </button>
                        <button onClick={reset} className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border bg-white hover:bg-slate-50">Start over</button>
                      </div>
                    </div>

                    {chosenTemplate ? (
                      <div className="mt-4 flex items-center gap-3">
                        {chosenTemplate.routes.map((r, idx) => (
                          <button key={r.name} onClick={()=>setActiveRoute(idx)} className={`px-3 py-2 rounded-xl text-sm border ${idx===activeRoute? "bg-slate-900 text-white border-slate-900":"bg-white hover:bg-slate-50"}`}>
                            {r.name}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="mt-3 text-sm text-slate-600">We don’t have a perfect template yet, so here’s a generic roadmap with core phases.</div>
                    )}

                    <div className="mt-5 overflow-x-auto flex pb-4">
                      {(route ? route.phases : [
                        { name: "Education", steps: [{ id: "g1", title: "Identify essential credentials", description: "List typical degrees/certifications for your target role." }] },
                        { name: "Skills", steps: [{ id: "g2", title: "Map core skills", description: "Hard & soft skills; choose learning resources." }] },
                        { name: "Experience", steps: [{ id: "g3", title: "Plan experience ladder", description: "Intern → junior → mid → senior steps." }] },
                        { name: "Portfolio", steps: [{ id: "g4", title: "Build evidence of work", description: "Case studies, outcomes, references." }] },
                        { name: "Network", steps: [{ id: "g5", title: "Join communities", description: "Associations, meetups, conferences." }] },
                      ]).map((ph) => (
                        <div key={ph.name}>
                          <div className={`min-w-[280px] max-w-sm rounded-2xl border ${(phaseColors as any)[(ph as any).name] || "bg-slate-50 border-slate-200"} p-4 mr-4`}>
                            <div className="font-semibold mb-2 flex items-center gap-2"><Layers className="w-4 h-4"/>{(ph as any).name}</div>
                            <ul className="space-y-3">
                              {(ph as any).steps.map((s: any) => (
                                <li key={s.id} className="bg-white/60 backdrop-blur rounded-xl border border-white px-3 py-2">
                                  <label className="flex items-start gap-2">
                                    <input type="checkbox" className="mt-1" checked={!!checked[s.id]} onChange={()=>toggleCheck(s.id)} />
                                    <div>
                                      <div className="text-sm font-medium">{s.title}</div>
                                      <div className="text-xs text-slate-600">{s.description}</div>
                                      <div className="text-[10px] text-slate-500 mt-1">
                                        {typeof s.timeMin==="number" && typeof s.timeMax==="number" && (<span>Time {s.timeMin}–{s.timeMax} mo</span>)}
                                        {s.costBand && <span className="ml-2">Cost {s.costBand}</span>}
                                      </div>
                                      {s.links && s.links.length>0 && (
                                        <div className="mt-1 flex flex-wrap gap-2">
                                          {s.links.map((l: Link) => (<a key={l.href} className="text-[11px] underline" href={l.href} target="_blank" rel="noreferrer">{l.label}</a>))}
                                        </div>
                                      )}
                                    </div>
                                  </label>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ))}
                    </div>

                    {route && (<div className="mt-2 text-sm text-slate-600"><span className="font-medium">Estimated timeline:</span> {monthsToYearsRange(totals.min, totals.max)}</div>)}
                  </div>
                </div>

                <aside className="space-y-3">
                  <div className="bg-white rounded-2xl border p-4">
                    <div className="text-sm font-semibold mb-2">Suggested providers ({locales.join(", ")})</div>
                    <div className="grid gap-2">
                      {providerList.map((p)=> <ProviderCard key={p.id} p={p} />)}
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl border p-4">
                    <div className="text-sm font-semibold mb-1">Feedback</div>
                    <p className="text-xs text-slate-600">Was this helpful? This MVP does not store personal data.</p>
                    <div className="mt-2 flex gap-2">
                      {[1,2,3,4,5].map((n)=> (
                        <button key={n} className="w-8 h-8 grid place-items-center rounded-lg border hover:bg-slate-50" aria-label={`Rate ${n}`}>
                          <span className="text-sm">{n}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </aside>
              </div>

              <div className="px-2 md:px-0 mt-2 text-[11px] text-slate-500">
                © Ahmed Zain. A2B (About2Be) is proprietary. This is guidance, not a guarantee. Requirements vary by locale and institution.
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
