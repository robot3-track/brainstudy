import { useState } from 'react';
import { DiagramId } from '../types/study';

export const BRAIN_LOBES_PLATE = '/images/brain-lobes-gray728.png';
export const NEURON_ANATOMY_PLATE = '/images/neuron-anatomy.png';
export const BRAIN_SAGITTAL_PLATE = '/images/brain-sagittal-gray720.png';

interface ScientificDiagramProps {
  id: DiagramId;
}

export function ScientificDiagram({ id }: ScientificDiagramProps) {
  switch (id) {
    case 'action-potential':
      return <ActionPotentialDiagram />;
    case 'lobes-map':
      return <LobesMapDiagram />;
    case 'visual-pathway':
      return <VisualPathwayDiagram />;
    case 'auditory-pathway':
      return (
        <PathwayTimeline
          title="How Sound Travels to the Brain"
          steps={[
            {
              title: 'Cochlea (inner ear)',
              summary: 'Base picks up high pitches; tip picks up low pitches',
              detail:
                'Fluid waves bend tiny hair cells inside the spiral cochlea. That mechanical bend opens channels and sends an electrical signal along the hearing nerve.',
            },
            {
              title: 'Superior olive (brainstem)',
              summary: 'Finds where a sound came from',
              detail:
                'Compares the tiny delay and loudness difference between your left and right ears to pinpoint the sound’s direction.',
            },
            {
              title: 'Thalamus (MGN)',
              summary: 'Main hearing relay station',
              detail:
                'Routes organized pitch information from the brainstem upward to the cerebral cortex.',
            },
            {
              title: 'Primary auditory cortex (A1)',
              summary: 'Temporal lobe',
              detail:
                'Keeps the pitch map intact and hands speech sounds off to nearby language areas so you understand words.',
            },
          ]}
        />
      );
    case 'motor-loop':
      return (
        <PathwayTimeline
          title="How Voluntary Movement Works"
          steps={[
            {
              title: 'Premotor & motor cortex (M1)',
              summary: 'Plans and launches the move',
              detail:
                'Sends movement commands down the spinal cord through the corticospinal tract. Most fibers cross sides in the lower brainstem.',
            },
            {
              title: 'Basal ganglia',
              summary: 'Picks the right action and pauses extras',
              detail:
                'Acts like a gatekeeper with a “go” path and a “brake” path. Dopamine from the midbrain helps tune how smoothly movement starts.',
            },
            {
              title: 'Cerebellum',
              summary: 'Checks timing and fixes errors',
              detail:
                'Compares what you tried to do with live feedback from your muscles and joints, keeping balance and motion smooth on the same side of the body.',
            },
            {
              title: 'Spinal motor neuron & muscle',
              summary: 'Turns signal into contraction',
              detail:
                'Lower motor neurons release acetylcholine directly onto muscle fibers, causing them to tighten and move your limb.',
            },
          ]}
        />
      );
    case 'memory-ltp':
      return (
        <PathwayTimeline
          title="How a Synapse Strengthens (LTP)"
          steps={[
            {
              title: 'Burst of glutamate',
              summary: 'Sending neuron fires rapidly',
              detail:
                'A strong burst of activity releases extra glutamate—the brain’s main “go” chemical—into the tiny gap between two hippocampal neurons.',
            },
            {
              title: 'AMPA receptors open',
              summary: 'Positive charge builds up',
              detail:
                'Sodium ions rush into the receiving neuron, shifting it more positive and knocking away the magnesium plug blocking nearby NMDA receptors.',
            },
            {
              title: 'NMDA lets calcium in',
              summary: 'Only opens when both fire together',
              detail:
                'Because NMDA needs both glutamate and strong voltage, it acts like a teamwork sensor. Entering calcium triggers enzymes that lock in the change.',
            },
            {
              title: 'Stronger future connection',
              summary: 'More receptors stay in place',
              detail:
                'The receiving neuron adds extra AMPA receptors to its surface and grows stronger spines, making future signals pass more easily.',
            },
          ]}
        />
      );
    case 'prefrontal-language':
      return (
        <PathwayTimeline
          title="Core Spoken Language Network"
          steps={[
            {
              title: 'Auditory cortex (A1)',
              summary: 'Hears the raw sounds',
              detail:
                'Captures speech sounds arriving from the ear and thalamus before sending them along for meaning.',
            },
            {
              title: 'Wernicke’s area',
              summary: 'Understands word meaning',
              detail:
                'Sits in the back of the left temporal lobe. Damage causes fluent-sounding sentences that lack meaning, paired with poor comprehension.',
            },
            {
              title: 'Arcuate fasciculus',
              summary: 'Cable linking both hubs',
              detail:
                'A bundle of white-matter fibers carrying signals forward. Damage makes repeating spoken sentences very hard even when comprehension stays clear.',
            },
            {
              title: 'Broca’s area',
              summary: 'Builds spoken words',
              detail:
                'Sits in the lower left frontal lobe. Damage leads to slow, effortful speech, though understanding usually remains much stronger.',
            },
          ]}
        />
      );
    case 'neurodevelopment':
      return (
        <PathwayTimeline
          title="Early Stages of Brain Building"
          steps={[
            {
              title: 'Neural tube (Weeks 3–4)',
              summary: 'First outline of brain and spine',
              detail:
                'A flat layer of cells folds into a hollow tube. Enough folate helps this tube close properly to prevent birth defects like spina bifida.',
            },
            {
              title: 'New cells & migration',
              summary: 'Cortex builds inside-out',
              detail:
                'New neurons climb guide fibers to their final layer. Deeper layers settle first; outer layers travel past them to stack on top.',
            },
            {
              title: 'Wiring & survival',
              summary: 'Axons follow chemical signs',
              detail:
                'Growing tips sniff out molecular guideposts to reach the right partners. Neurons that make useful contacts survive; extras fade away cleanly.',
            },
            {
              title: 'Pruning & insulation',
              summary: 'Shaped by real experience',
              detail:
                'Busy pathways get wrapped in myelin so they run faster, while rarely used connections are trimmed away during sensitive learning windows.',
            },
          ]}
        />
      );
    case 'adolescent-remodeling':
      return <AdolescentRemodelingDiagram />;
    case 'aging-reserve':
      return <AgingCurvesDiagram />;
    case 'sleep-hypnogram':
      return <SleepHypnogramDiagram />;
    case 'hpa-axis':
      return (
        <PathwayTimeline
          title="How the Body’s Stress Axis Works"
          steps={[
            {
              title: 'Hypothalamus',
              summary: 'Releases CRH',
              detail:
                'After receiving alarm signals from the amygdala, the hypothalamus kicks off the slower hormone stress response.',
            },
            {
              title: 'Pituitary gland',
              summary: 'Releases ACTH',
              detail:
                'CRH tells the pituitary gland right underneath to send ACTH into the bloodstream.',
            },
            {
              title: 'Adrenal glands',
              summary: 'Releases cortisol',
              detail:
                'Cortisol frees up blood sugar for quick energy, sharpens focus, and temporarily dials back non-urgent systems.',
            },
            {
              title: 'Shut-off feedback',
              summary: 'Hippocampus & prefrontal cortex',
              detail:
                'Once the threat passes, rising cortisol signals the brain to stop releasing more CRH and ACTH so the body can recover.',
            },
          ]}
        />
      );
    case 'childhood-circuits':
      return (
        <PathwayTimeline
          title="Key Circuits in Childhood Conditions"
          steps={[
            {
              title: 'Prefrontal cortex',
              summary: 'Focus and self-control (ADHD)',
              detail:
                'Slower maturation and lower dopamine or norepinephrine signaling make sustained attention and braking impulses harder.',
            },
            {
              title: 'Striatum & thalamus',
              summary: 'Movement and habit gating (Tourette)',
              detail:
                'Overactive feedback loops between cortex and deep movement nuclei relate to unwanted motor or vocal tics.',
            },
            {
              title: 'Left temporoparietal area',
              summary: 'Sound-to-letter matching (Dyslexia)',
              detail:
                'Shows less activation when connecting written letters to spoken sounds, making reading take extra effort.',
            },
            {
              title: 'Dendritic spines',
              summary: 'Tiny connection buds (Fragile X / ASD)',
              detail:
                'Differences in proteins that shape and trim small synapse buds can alter how local brain circuits balance signals.',
            },
          ]}
        />
      );
    case 'psychiatric-networks':
      return (
        <PathwayTimeline
          title="Brain Networks in Mental Health"
          steps={[
            {
              title: 'Prefrontal & anterior cingulate',
              summary: 'Emotional regulation',
              detail:
                'Helps weigh context, spot errors, and calm down fear signals when a situation is actually safe.',
            },
            {
              title: 'Amygdala',
              summary: 'Alarm and threat detection',
              detail:
                'Often becomes extra reactive in anxiety disorders and PTSD, keeping the body on high alert.',
            },
            {
              title: 'Orbitofrontal → caudate loop',
              summary: 'Error-checking cycle (OCD)',
              detail:
                'An overactive loop can keep sounding an “unfinished” alarm, driving repeated thoughts or checking behaviors.',
            },
            {
              title: 'Dopamine pathways',
              summary: 'Salience & motivation (Schizophrenia)',
              detail:
                'Too much signaling in reward-related pathways links to hallucinations; too little in frontal areas links to low drive and flat mood.',
            },
          ]}
        />
      );
    case 'dopamine-reward':
      return (
        <PathwayTimeline
          title="The Brain’s Reward Circuit"
          steps={[
            {
              title: 'Ventral tegmental area (VTA)',
              summary: 'Makes dopamine in the midbrain',
              detail:
                'Opioids quiet the calming cells holding VTA neurons back; nicotine turns VTA dopamine neurons on directly.',
            },
            {
              title: 'Nucleus accumbens',
              summary: 'Flags rewarding surprises',
              detail:
                'Gets sharp dopamine bursts when something turns out better than expected. Cocaine blocks dopamine cleanup here so the signal lingers.',
            },
            {
              title: 'Prefrontal cortex',
              summary: 'Weighs long-term consequences',
              detail:
                'Helps pause urges and choose future goals. Heavy substance use weakens this top-down braking control over time.',
            },
            {
              title: 'Dorsal striatum',
              summary: 'Turns actions into automatic habits',
              detail:
                'Shifts repeated drug use from a conscious choice into a fast, cue-triggered routine.',
            },
          ]}
        />
      );
    case 'stroke-injury':
      return (
        <PathwayTimeline
          title="What Happens During an Ischemic Stroke"
          steps={[
            {
              title: 'Blocked artery',
              summary: 'Oxygen and fuel stop flowing',
              detail:
                'A clot stops blood supply. Surrounding tissue called the penumbra stays stressed but can often be saved with fast treatment.',
            },
            {
              title: 'Energy runs out',
              summary: 'Cell pumps stall',
              detail:
                'Without ATP fuel, neuron ion pumps shut down and cells lose their normal resting electrical balance.',
            },
            {
              title: 'Glutamate floods the gap',
              summary: 'Over-stimulation begins',
              detail:
                'Stressed neurons dump too much glutamate while nearby support cells fail to clear it back up.',
            },
            {
              title: 'Calcium overload',
              summary: 'Cell damage cascade',
              detail:
                'Constant glutamate keeps NMDA channels open, letting harmful amounts of calcium rush in and trigger cell death.',
            },
          ]}
        />
      );
    case 'neurodegeneration':
      return <NeurodegenerationTable />;
    case 'imaging-methods':
      return <ImagingResolutionDiagram />;
    case 'translational-pipeline':
      return (
        <PathwayTimeline
          title="From Lab Discovery to Approved Treatment"
          steps={[
            {
              title: 'Lab & preclinical studies',
              summary: 'Find target and test safety',
              detail:
                'Researchers study how a circuit works, test treatments in cells or animal models, and check whether a drug crosses the blood-brain barrier.',
            },
            {
              title: 'Phase I trial',
              summary: 'Safety & dose range',
              detail:
                'A small group of volunteers helps confirm side effects, how the body clears the drug, and safe starting doses.',
            },
            {
              title: 'Phase II trial',
              summary: 'Early signs of benefit',
              detail:
                'Dozens to hundreds of patients test whether the treatment appears to work and fine-tune the best dose.',
            },
            {
              title: 'Phase III trial',
              summary: 'Large controlled comparison',
              detail:
                'Large multi-hospital studies compare the new therapy against current care or placebo before regulators approve it.',
            },
          ]}
        />
      );
    case 'neuroethics-overview':
      return (
        <PathwayTimeline
          title="Four Core Principles of Neuroethics"
          steps={[
            {
              title: 'Autonomy',
              summary: 'Respecting personal choice',
              detail:
                'Every capable person has the right to informed consent, to refuse procedures, and to keep their brain data private.',
            },
            {
              title: 'Beneficence',
              summary: 'Acting in the patient’s best interest',
              detail:
                'Doctors and researchers aim to deliver meaningful benefit and improve quality of life.',
            },
            {
              title: 'Non-maleficence',
              summary: 'Avoiding unnecessary harm',
              detail:
                'Teams must weigh surgical risks, side effects, and potential misuse of brain technologies.',
            },
            {
              title: 'Justice',
              summary: 'Fair access and inclusion',
              detail:
                'Clinical trials should include diverse populations, and effective treatments should be distributed fairly.',
            },
          ]}
        />
      );
    default:
      return <LobesMapDiagram />;
  }
}

function ActionPotentialDiagram() {
  const [phase, setPhase] = useState(0);
  const phases = [
    {
      label: 'Resting',
      mv: '−70 mV',
      desc: 'The neuron sits slightly negative inside. Special pumps move 3 sodium ions out for every 2 potassium ions in to keep it ready to fire.',
      cx: 65,
      cy: 158,
    },
    {
      label: 'Threshold',
      mv: '−55 mV',
      desc: 'Incoming signals add up to hit −55 mV. Once crossed, the neuron always fires a full-sized spike (all-or-none).',
      cx: 138,
      cy: 138,
    },
    {
      label: 'Rising',
      mv: '+30 mV',
      desc: 'Sodium channels snap open and positive sodium rushes in, flipping the inside voltage up to about +30 mV.',
      cx: 200,
      cy: 38,
    },
    {
      label: 'Falling',
      mv: '−40 mV',
      desc: 'Sodium channels close and potassium channels open, letting potassium flow out to bring voltage back down.',
      cx: 252,
      cy: 118,
    },
    {
      label: 'Undershoot',
      mv: '−80 mV',
      desc: 'Potassium channels close a moment late, briefly dipping extra negative. It takes a stronger push to fire again right away.',
      cx: 315,
      cy: 175,
    },
  ];
  const current = phases[phase];

  return (
    <figure className="border-t border-b border-[var(--gm-border)] py-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
        <figcaption className="text-sm font-semibold text-[var(--gm-ink)]">
          Action Potential Voltage Curve
        </figcaption>
        <span className="font-mono text-xs text-[var(--gm-ink-muted)] tabular-nums">
          {current.label} · {current.mv}
        </span>
      </div>

      <svg
        viewBox="0 0 520 215"
        className="w-full h-auto max-w-2xl"
        role="img"
        aria-label="Interactive action potential curve showing resting state, threshold, rising phase, falling phase, and undershoot"
      >
        <line x1="55" y1="38" x2="495" y2="38" stroke="var(--gm-border)" strokeDasharray="3 4" />
        <line x1="55" y1="138" x2="495" y2="138" stroke="var(--gm-svg-secondary)" strokeDasharray="4 4" />
        <line x1="55" y1="158" x2="495" y2="158" stroke="var(--gm-border)" strokeDasharray="3 4" />
        <line x1="55" y1="20" x2="55" y2="195" stroke="var(--gm-ink)" strokeWidth="1.2" />
        <line x1="55" y1="195" x2="495" y2="195" stroke="var(--gm-ink)" strokeWidth="1.2" />

        <text x="48" y="42" textAnchor="end" className="fill-[var(--gm-ink-muted)] font-mono text-[10px]">+30</text>
        <text x="48" y="92" textAnchor="end" className="fill-[var(--gm-ink-muted)] font-mono text-[10px]">0 mV</text>
        <text x="48" y="141" textAnchor="end" className="fill-[var(--gm-ink-3)] font-mono text-[10px]">−55</text>
        <text x="48" y="162" textAnchor="end" className="fill-[var(--gm-ink-muted)] font-mono text-[10px]">−70</text>
        <text x="48" y="182" textAnchor="end" className="fill-[var(--gm-ink-muted)] font-mono text-[10px]">−80</text>
        <text x="495" y="211" textAnchor="end" className="fill-[var(--gm-ink-muted)] font-mono text-[10px]">Time (0 → 5 ms)</text>
        <text x="490" y="133" textAnchor="end" className="fill-[var(--gm-ink-muted)] text-[10px]">Threshold</text>

        <path
          d="M 55 158 L 105 158 C 122 158, 130 148, 138 138 C 165 102, 182 38, 200 38 C 218 38, 232 82, 252 118 C 270 150, 290 175, 315 175 C 345 175, 370 158, 405 158 L 495 158"
          fill="none"
          stroke="var(--gm-ink)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {phases.map((p, idx) => (
          <g
            key={p.label}
            className="cursor-pointer"
            onClick={() => setPhase(idx)}
            role="button"
            tabIndex={0}
            aria-label={`Inspect ${p.label}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setPhase(idx);
              }
            }}
          >
            <circle cx={p.cx} cy={p.cy} r="14" fill="transparent" />
            <circle
              cx={p.cx}
              cy={p.cy}
              r={phase === idx ? 5.5 : 3.5}
              fill={phase === idx ? 'var(--gm-accent)' : 'var(--gm-surface)'}
              stroke="var(--gm-ink)"
              strokeWidth="1.5"
            />
          </g>
        ))}
      </svg>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--gm-border)] pt-3">
        {phases.map((p, idx) => (
          <button
            key={p.label}
            type="button"
            onClick={() => setPhase(idx)}
            className={`text-xs pb-1 border-b transition-colors whitespace-nowrap ${
              phase === idx
                ? 'border-[var(--gm-border-strong)] text-[var(--gm-ink)] font-semibold'
                : 'border-transparent text-[var(--gm-ink-muted)] hover:text-[var(--gm-ink)]'
            }`}
          >
            {idx + 1}. {p.label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-[var(--gm-ink-2)] leading-relaxed max-w-[68ch]">
        {current.desc}
      </p>
    </figure>
  );
}

function LobesMapDiagram() {
  const [selected, setSelected] = useState<
    'frontal' | 'parietal' | 'temporal' | 'occipital' | 'cerebellum' | 'brainstem'
  >('frontal');

  const info: Record<typeof selected, { title: string; role: string; where: string }> = {
    frontal: {
      title: 'Frontal lobe',
      role: 'Planning, focus, self-control, moving your body, and forming spoken words (Broca’s area).',
      where: 'Front of the brain, ahead of the central groove',
    },
    parietal: {
      title: 'Parietal lobe',
      role: 'Touch, pain, temperature, body awareness, and knowing where objects sit in space.',
      where: 'Top-middle, behind the central groove',
    },
    temporal: {
      title: 'Temporal lobe',
      role: 'Hearing, understanding spoken language (Wernicke’s area), recognizing faces, and forming memories.',
      where: 'Lower side, tucked beneath the lateral groove',
    },
    occipital: {
      title: 'Occipital lobe',
      role: 'Processing sight—edges, depth, color, and motion from both eyes.',
      where: 'Back pole of the brain',
    },
    cerebellum: {
      title: 'Cerebellum',
      role: 'Keeping balance, steady posture, and smooth timing when you move.',
      where: 'Lower back beneath the occipital lobe',
    },
    brainstem: {
      title: 'Brainstem',
      role: 'Automatic survival jobs like breathing, heart rate, blood pressure, and waking up.',
      where: 'Stalk joining the brain to the spinal cord',
    },
  };

  return (
    <figure className="border-t border-b border-[var(--gm-border)] py-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
        <figcaption className="text-sm font-semibold text-[var(--gm-ink)]">
          Surface Lobes & Major Regions
        </figcaption>
        <span className="text-xs text-[var(--gm-ink-muted)]">
          Gray&apos;s Anatomy (public domain)
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-7 bg-[var(--gm-plate-bg)] border border-[var(--gm-plate-border)] p-3">
          <img
            src={BRAIN_LOBES_PLATE}
            alt="Labeled anatomical diagram of the outer surface of the human brain from Gray's Anatomy"
            className="w-full h-auto atlas-plate"
          />
        </div>
        <div className="md:col-span-5 divide-y divide-[var(--gm-border)] border-t border-b border-[var(--gm-border)]">
          {(Object.keys(info) as Array<keyof typeof info>).map((key) => {
            const active = selected === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setSelected(key)}
                className={`w-full text-left py-2.5 px-2 transition-colors ${
                  active ? 'bg-[var(--gm-surface-elev)]' : 'hover:bg-[var(--gm-hover)]'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className={`text-xs ${active ? 'font-semibold text-[var(--gm-ink)]' : 'text-[var(--gm-ink-3)]'}`}>
                    {info[key].title}
                  </span>
                </div>
                {active && (
                  <div className="mt-1.5 space-y-1">
                    <p className="text-xs text-[var(--gm-ink-2)] leading-relaxed">
                      {info[key].role}
                    </p>
                    <p className="text-[11px] text-[var(--gm-ink-muted)]">{info[key].where}</p>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </figure>
  );
}

function VisualPathwayDiagram() {
  const [step, setStep] = useState(0);
  const steps = [
    {
      name: 'Retina',
      note: 'Light hits rods and cones at the back of the eye, triggering signals sent down the optic nerve.',
    },
    {
      name: 'Optic chiasm',
      note: 'Fibers from the inner (nose-side) half of each eye cross to the opposite brain hemisphere; outer fibers stay on the same side.',
    },
    {
      name: 'Thalamus (LGN)',
      note: 'Sorts incoming motion, contrast, color, and fine detail signals before sending them to the back of the brain.',
    },
    {
      name: 'Visual cortex (V1)',
      note: 'Builds what you see and splits work into two streams: a “what” path (temporal lobe) and a “where” path (parietal lobe).',
    },
  ];

  return (
    <figure className="border-t border-b border-[var(--gm-border)] py-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
        <figcaption className="text-sm font-semibold text-[var(--gm-ink)]">
          Visual Pathway & Optic Chiasm
        </figcaption>
        <span className="font-mono text-xs text-[var(--gm-ink-muted)]">
          Stage {step + 1} of 4
        </span>
      </div>

      <svg
        viewBox="0 0 560 155"
        className="w-full h-auto max-w-2xl"
        role="img"
        aria-label="Visual pathway from eyes through the optic chiasm and thalamus to the visual cortex"
      >
        <path d="M 95 42 C 165 42, 185 78, 225 78" fill="none" stroke="var(--gm-ink)" strokeWidth="1.5" />
        <path d="M 95 114 C 165 114, 185 78, 225 78" fill="none" stroke="var(--gm-ink)" strokeWidth="1.5" />
        <path d="M 225 78 C 275 78, 290 42, 355 42 L 455 42" fill="none" stroke="var(--gm-ink)" strokeWidth="1.5" />
        <path d="M 225 78 C 275 78, 290 114, 355 114 L 455 114" fill="none" stroke="var(--gm-svg-secondary)" strokeWidth="1.5" strokeDasharray="4 3" />

        <circle cx="72" cy="42" r="20" fill="var(--gm-surface)" stroke="var(--gm-ink)" strokeWidth={step === 0 ? 2.4 : 1.2} />
        <circle cx="72" cy="114" r="20" fill="var(--gm-surface)" stroke="var(--gm-ink)" strokeWidth={step === 0 ? 2.4 : 1.2} />
        <text x="72" y="45" textAnchor="middle" className="fill-[var(--gm-ink)] text-[9px] font-medium">L Eye</text>
        <text x="72" y="117" textAnchor="middle" className="fill-[var(--gm-ink)] text-[9px] font-medium">R Eye</text>

        <rect x="195" y="61" width="60" height="34" fill={step === 1 ? 'var(--gm-accent)' : 'var(--gm-surface)'} stroke="var(--gm-ink)" strokeWidth="1.2" />
        <text x="225" y="81" textAnchor="middle" className={`text-[9px] font-medium ${step === 1 ? 'fill-[var(--gm-accent-ink)]' : 'fill-[var(--gm-ink)]'}`}>Chiasm</text>

        <rect x="328" y="27" width="58" height="30" fill={step === 2 ? 'var(--gm-accent)' : 'var(--gm-surface)'} stroke="var(--gm-ink)" strokeWidth="1.2" />
        <rect x="328" y="99" width="58" height="30" fill={step === 2 ? 'var(--gm-accent)' : 'var(--gm-surface)'} stroke="var(--gm-ink)" strokeWidth="1.2" />
        <text x="357" y="45" textAnchor="middle" className={`text-[9px] font-medium ${step === 2 ? 'fill-[var(--gm-accent-ink)]' : 'fill-[var(--gm-ink)]'}`}>L LGN</text>
        <text x="357" y="117" textAnchor="middle" className={`text-[9px] font-medium ${step === 2 ? 'fill-[var(--gm-accent-ink)]' : 'fill-[var(--gm-ink)]'}`}>R LGN</text>

        <rect x="445" y="27" width="84" height="30" fill={step === 3 ? 'var(--gm-accent)' : 'var(--gm-surface)'} stroke="var(--gm-ink)" strokeWidth="1.2" />
        <rect x="445" y="99" width="84" height="30" fill={step === 3 ? 'var(--gm-accent)' : 'var(--gm-surface)'} stroke="var(--gm-ink)" strokeWidth="1.2" />
        <text x="487" y="45" textAnchor="middle" className={`text-[9px] font-medium ${step === 3 ? 'fill-[var(--gm-accent-ink)]' : 'fill-[var(--gm-ink)]'}`}>L V1 Cortex</text>
        <text x="487" y="117" textAnchor="middle" className={`text-[9px] font-medium ${step === 3 ? 'fill-[var(--gm-accent-ink)]' : 'fill-[var(--gm-ink)]'}`}>R V1 Cortex</text>

        <text x="12" y="148" className="fill-[var(--gm-ink-muted)] font-mono text-[9px]">
          Solid = left hemisphere · Dashed = right hemisphere
        </text>
      </svg>

      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-[var(--gm-border)] pt-3">
        {steps.map((s, idx) => (
          <button
            key={s.name}
            type="button"
            onClick={() => setStep(idx)}
            className={`text-xs pb-1 border-b transition-colors whitespace-nowrap ${
              step === idx
                ? 'border-[var(--gm-border-strong)] text-[var(--gm-ink)] font-semibold'
                : 'border-transparent text-[var(--gm-ink-muted)] hover:text-[var(--gm-ink)]'
            }`}
          >
            {idx + 1}. {s.name}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-[var(--gm-ink-2)] leading-relaxed max-w-[68ch]">
        {steps[step].note}
      </p>
    </figure>
  );
}

function AdolescentRemodelingDiagram() {
  return (
    <figure className="border-t border-b border-[var(--gm-border)] py-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
        <figcaption className="text-sm font-semibold text-[var(--gm-ink)]">
          Gray & White Matter Changes Across Growth
        </figcaption>
        <span className="font-mono text-xs text-[var(--gm-ink-muted)]">Ages 0 → 30 yrs</span>
      </div>

      <svg
        viewBox="0 0 520 185"
        className="w-full h-auto max-w-2xl"
        role="img"
        aria-label="Graph comparing cortical gray matter pruning and white matter myelination from birth to age 30"
      >
        <line x1="50" y1="18" x2="50" y2="152" stroke="var(--gm-ink)" strokeWidth="1.2" />
        <line x1="50" y1="152" x2="495" y2="152" stroke="var(--gm-ink)" strokeWidth="1.2" />
        <rect x="210" y="18" width="110" height="134" fill="var(--gm-svg-band)" />
        <text x="265" y="32" textAnchor="middle" className="fill-[var(--gm-ink-muted)] font-mono text-[9px]">Teen years</text>
        <path d="M 55 122 C 120 40, 185 40, 235 60 C 300 86, 390 103, 490 110" fill="none" stroke="var(--gm-ink)" strokeWidth="2" />
        <text x="488" y="100" textAnchor="end" className="fill-[var(--gm-ink)] text-[10px] font-medium">Gray matter (trimmed down)</text>
        <path d="M 55 145 C 140 118, 240 80, 355 56 C 415 46, 455 42, 490 40" fill="none" stroke="var(--gm-svg-secondary)" strokeWidth="2" strokeDasharray="5 3" />
        <text x="488" y="32" textAnchor="end" className="fill-[var(--gm-ink-3)] text-[10px] font-medium">White matter (myelination)</text>
        <text x="55" y="170" className="fill-[var(--gm-ink-muted)] font-mono text-[10px]">0</text>
        <text x="165" y="170" className="fill-[var(--gm-ink-muted)] font-mono text-[10px]">8</text>
        <text x="265" y="170" textAnchor="middle" className="fill-[var(--gm-ink-muted)] font-mono text-[10px]">15</text>
        <text x="380" y="170" className="fill-[var(--gm-ink-muted)] font-mono text-[10px]">22</text>
        <text x="490" y="170" textAnchor="end" className="fill-[var(--gm-ink-muted)] font-mono text-[10px]">30 yrs</text>
      </svg>
      <p className="mt-2 text-xs text-[var(--gm-ink-3)] leading-relaxed max-w-[68ch]">
        Less gray matter during the teen years is normal fine-tuning (clearing weak links), while more white matter means faster wiring into the mid-20s.
      </p>
    </figure>
  );
}

function AgingCurvesDiagram() {
  return (
    <figure className="border-t border-b border-[var(--gm-border)] py-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
        <figcaption className="text-sm font-semibold text-[var(--gm-ink)]">
          Fluid Speed vs. Stored Knowledge in Adulthood
        </figcaption>
        <span className="font-mono text-xs text-[var(--gm-ink-muted)]">Ages 20 → 80 yrs</span>
      </div>
      <svg
        viewBox="0 0 520 180"
        className="w-full h-auto max-w-2xl"
        role="img"
        aria-label="Graph comparing steady crystallized knowledge with gradually slowing fluid speed"
      >
        <line x1="50" y1="18" x2="50" y2="148" stroke="var(--gm-ink)" strokeWidth="1.2" />
        <line x1="50" y1="148" x2="495" y2="148" stroke="var(--gm-ink)" strokeWidth="1.2" />
        <path d="M 60 94 C 160 65, 290 48, 488 44" fill="none" stroke="var(--gm-ink)" strokeWidth="2" />
        <text x="488" y="36" textAnchor="end" className="fill-[var(--gm-ink)] text-[10px] font-medium">Stored knowledge (vocabulary, facts)</text>
        <path d="M 60 50 C 135 50, 250 74, 488 124" fill="none" stroke="var(--gm-svg-secondary)" strokeWidth="2" strokeDasharray="5 3" />
        <text x="488" y="138" textAnchor="end" className="fill-[var(--gm-ink-3)] text-[10px] font-medium">Processing speed</text>
        <text x="60" y="166" className="fill-[var(--gm-ink-muted)] font-mono text-[10px]">20</text>
        <text x="200" y="166" className="fill-[var(--gm-ink-muted)] font-mono text-[10px]">40</text>
        <text x="345" y="166" className="fill-[var(--gm-ink-muted)] font-mono text-[10px]">60</text>
        <text x="488" y="166" textAnchor="end" className="fill-[var(--gm-ink-muted)] font-mono text-[10px]">80 yrs</text>
      </svg>
    </figure>
  );
}

function SleepHypnogramDiagram() {
  return (
    <figure className="border-t border-b border-[var(--gm-border)] py-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
        <figcaption className="text-sm font-semibold text-[var(--gm-ink)]">
          Typical 8-Hour Sleep Cycle (~90 min loops)
        </figcaption>
        <span className="font-mono text-xs text-[var(--gm-ink-muted)]">Deep early · REM late</span>
      </div>
      <svg
        viewBox="0 0 540 185"
        className="w-full h-auto max-w-2xl"
        role="img"
        aria-label="Sleep stages across 8 hours showing deep N3 sleep early and longer REM sleep toward morning"
      >
        {['Awake', 'REM', 'N1', 'N2', 'N3'].map((stage, i) => (
          <g key={stage}>
            <line x1="58" y1={26 + i * 30} x2="515" y2={26 + i * 30} stroke="var(--gm-svg-grid)" />
            <text x="50" y={30 + i * 30} textAnchor="end" className="fill-[var(--gm-ink-muted)] font-mono text-[10px]">
              {stage}
            </text>
          </g>
        ))}
        <line x1="58" y1="18" x2="58" y2="154" stroke="var(--gm-ink)" strokeWidth="1.2" />
        <line x1="58" y1="154" x2="515" y2="154" stroke="var(--gm-ink)" strokeWidth="1.2" />
        <path
          d="M 58 26 L 72 26 L 72 86 L 86 86 L 86 116 L 106 116 L 106 146 L 146 146 L 146 116 L 160 116 L 160 56 L 172 56 L 172 116 L 194 116 L 194 146 L 228 146 L 228 116 L 244 116 L 244 56 L 266 56 L 266 116 L 296 116 L 296 146 L 314 146 L 314 116 L 340 116 L 340 56 L 372 56 L 372 86 L 386 86 L 386 116 L 424 116 L 424 56 L 478 56 L 478 86 L 496 86 L 496 26 L 515 26"
          fill="none"
          stroke="var(--gm-ink)"
          strokeWidth="2"
        />
        <rect x="160" y="52" width="12" height="8" fill="var(--gm-accent)" />
        <rect x="244" y="52" width="22" height="8" fill="var(--gm-accent)" />
        <rect x="340" y="52" width="32" height="8" fill="var(--gm-accent)" />
        <rect x="424" y="52" width="54" height="8" fill="var(--gm-accent)" />
        {[0, 2, 4, 6, 8].map((h) => (
          <text
            key={h}
            x={58 + (h / 8) * 457}
            y="172"
            textAnchor="middle"
            className="fill-[var(--gm-ink-muted)] font-mono text-[10px]"
          >
            {h}h
          </text>
        ))}
      </svg>
      <p className="mt-2 text-xs text-[var(--gm-ink-3)] leading-relaxed max-w-[68ch]">
        Black bars mark REM dream sleep, which grows longer before morning. Deep N3 sleep happens mostly in the first third of the night.
      </p>
    </figure>
  );
}

function NeurodegenerationTable() {
  const rows = [
    {
      disease: 'Alzheimer’s',
      protein: 'Amyloid plaques & Tau tangles',
      region: 'Hippocampus & memory cortex',
      hallmark: 'Gradual loss of recent memories',
    },
    {
      disease: 'Parkinson’s',
      protein: 'Alpha-synuclein clumps (Lewy bodies)',
      region: 'Dopamine cells in substantia nigra',
      hallmark: 'Resting tremor, slowness, stiffness',
    },
    {
      disease: 'Huntington’s',
      protein: 'Mutant huntingtin (CAG repeat)',
      region: 'Striatum (caudate & putamen)',
      hallmark: 'Inherited jerky movements & mood shifts',
    },
    {
      disease: 'ALS',
      protein: 'TDP-43 / SOD1',
      region: 'Upper & lower motor neurons',
      hallmark: 'Muscle weakness; thinking usually spared',
    },
  ];

  return (
    <figure className="border-t border-b border-[var(--gm-border)] py-6">
      <figcaption className="text-sm font-semibold text-[var(--gm-ink)] pb-3">
        Four Core Neurodegenerative Conditions
      </figcaption>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-[var(--gm-border-strong)] text-xs text-[var(--gm-ink-3)]">
              <th className="py-2.5 pr-4 font-medium">Condition</th>
              <th className="py-2.5 pr-4 font-medium">Key protein</th>
              <th className="py-2.5 pr-4 font-medium">Main area affected</th>
              <th className="py-2.5 font-medium">Main sign</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.disease} className="border-b border-[var(--gm-border)] last:border-b-0">
                <td className="py-3 pr-4 font-semibold text-[var(--gm-ink)] whitespace-nowrap">{r.disease}</td>
                <td className="py-3 pr-4 text-[var(--gm-ink-2)]">{r.protein}</td>
                <td className="py-3 pr-4 text-[var(--gm-ink-2)]">{r.region}</td>
                <td className="py-3 text-[var(--gm-ink-3)]">{r.hallmark}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

function ImagingResolutionDiagram() {
  const [active, setActive] = useState('fMRI');
  const methods = [
    {
      name: 'Patch clamp',
      x: 88,
      y: 142,
      note: 'Measures tiny electrical currents from a single neuron or channel in less than a millisecond.',
    },
    {
      name: 'EEG / MEG',
      x: 345,
      y: 136,
      note: 'Non-invasive scalp sensors that track brain waves in milliseconds, though exact location is fuzzy.',
    },
    {
      name: 'fMRI',
      x: 245,
      y: 66,
      note: 'Tracks oxygen-rich blood flow to pinpoint active spots within 1–2 mm, with a 1–2 second delay.',
    },
    {
      name: 'PET',
      x: 215,
      y: 36,
      note: 'Uses tiny safe tracer molecules to map receptors or plaques, though changes take longer to capture.',
    },
    {
      name: 'Optogenetics',
      x: 118,
      y: 118,
      note: 'Uses light flashes in animal studies to switch chosen neuron types on or off directly.',
    },
  ];
  const current = methods.find((m) => m.name === active) ?? methods[2];

  return (
    <figure className="border-t border-b border-[var(--gm-border)] py-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
        <figcaption className="text-sm font-semibold text-[var(--gm-ink)]">
          Space vs. Speed of Brain Research Tools
        </figcaption>
        <span className="font-mono text-xs text-[var(--gm-ink-muted)]">{current.name}</span>
      </div>
      <svg
        viewBox="0 0 460 180"
        className="w-full h-auto max-w-xl"
        role="img"
        aria-label="Chart comparing spatial detail and timing speed of brain research tools"
      >
        <line x1="65" y1="16" x2="65" y2="154" stroke="var(--gm-ink)" strokeWidth="1.2" />
        <line x1="65" y1="154" x2="435" y2="154" stroke="var(--gm-ink)" strokeWidth="1.2" />
        <text x="16" y="85" transform="rotate(-90 16 85)" textAnchor="middle" className="fill-[var(--gm-ink-muted)] font-mono text-[9px]">
          Faster timing ↓
        </text>
        <text x="250" y="172" textAnchor="middle" className="fill-[var(--gm-ink-muted)] font-mono text-[9px]">
          Tiny detail ← · → Whole brain
        </text>

        {methods.map((m) => (
          <g
            key={m.name}
            className="cursor-pointer"
            onClick={() => setActive(m.name)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActive(m.name);
              }
            }}
          >
            <circle cx={m.x} cy={m.y} r="14" fill="transparent" />
            <circle
              cx={m.x}
              cy={m.y}
              r={active === m.name ? 6 : 4}
              fill={active === m.name ? 'var(--gm-accent)' : 'var(--gm-surface)'}
              stroke="var(--gm-ink)"
              strokeWidth="1.5"
            />
            <text
              x={m.x + 10}
              y={m.y + 4}
              className={`text-[10px] ${
                active === m.name ? 'fill-[var(--gm-ink)] font-semibold' : 'fill-[var(--gm-ink-3)]'
              }`}
            >
              {m.name}
            </text>
          </g>
        ))}
      </svg>
      <p className="mt-2 text-sm text-[var(--gm-ink-2)] leading-relaxed max-w-[68ch]">
        {current.note}
      </p>
    </figure>
  );
}

interface TimelineStep {
  title: string;
  summary: string;
  detail: string;
}

/**
 * Clean editorial numbered sequence replacing boxy 4-card AI diagrams.
 */
function PathwayTimeline({
  title,
  steps,
}: {
  title: string;
  steps: TimelineStep[];
}) {
  const [selected, setSelected] = useState(0);
  return (
    <figure className="border-t border-b border-[var(--gm-border)] py-6">
      <figcaption className="text-sm font-semibold text-[var(--gm-ink)] pb-4">
        {title}
      </figcaption>
      <ol className="divide-y divide-[var(--gm-border)]">
        {steps.map((s, idx) => {
          const isOpen = selected === idx;
          return (
            <li key={s.title}>
              <button
                type="button"
                onClick={() => setSelected(idx)}
                className="w-full text-left py-3 flex items-start gap-4 group"
              >
                <span
                  className={`font-mono text-xs pt-0.5 tabular-nums shrink-0 ${
                    isOpen ? 'text-[var(--gm-ink)] font-semibold' : 'text-[var(--gm-ink-muted)]'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span
                      className={`text-sm ${
                        isOpen
                          ? 'font-semibold text-[var(--gm-ink)]'
                          : 'font-medium text-[var(--gm-ink-2)] group-hover:text-[var(--gm-ink)]'
                      }`}
                    >
                      {s.title}
                    </span>
                    <span className="text-xs text-[var(--gm-ink-muted)]">{s.summary}</span>
                  </div>
                  {isOpen && (
                    <p className="mt-2 text-sm text-[var(--gm-ink-3)] leading-relaxed max-w-[65ch]">
                      {s.detail}
                    </p>
                  )}
                </div>
              </button>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
