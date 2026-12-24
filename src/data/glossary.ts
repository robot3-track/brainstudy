export interface GlossaryEntry {
  term: string;
  aliases?: string[];
  simpleDefinition: string;
  chapterId?: string;
}

/**
 * Plain-English neuroscience glossary aligned with Brain Facts (8th ed.)
 * and OpenStax Anatomy & Physiology 2e. Written for easy quick reference
 * when reading chapters.
 */
export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    term: 'neuron',
    aliases: ['neurons'],
    simpleDefinition:
      'A nerve cell that receives, processes, and sends electrical and chemical messages throughout the body.',
    chapterId: 'ch-02',
  },
  {
    term: 'glia',
    aliases: ['glial cells'],
    simpleDefinition:
      'Support cells in the nervous system that insulate, feed, protect, and clean up around neurons.',
    chapterId: 'ch-02',
  },
  {
    term: 'dendrite',
    aliases: ['dendrites'],
    simpleDefinition:
      'Short, tree-like branches on a neuron that catch incoming chemical signals from other neurons.',
    chapterId: 'ch-02',
  },
  {
    term: 'axon',
    aliases: ['axons'],
    simpleDefinition:
      'The long cable of a neuron that carries electrical signals away from the cell body to other cells.',
    chapterId: 'ch-02',
  },
  {
    term: 'soma',
    simpleDefinition:
      'The main cell body of a neuron, which holds the nucleus and keeps the cell alive.',
    chapterId: 'ch-02',
  },
  {
    term: 'synapse',
    aliases: ['synapses', 'synaptic cleft'],
    simpleDefinition:
      'The tiny gap where one neuron passes a message to the next neuron using chemical messengers.',
    chapterId: 'ch-02',
  },
  {
    term: 'myelin',
    aliases: ['myelin sheath', 'myelination', 'myelinated'],
    simpleDefinition:
      'A fatty wrapping around an axon that acts like insulation on a wire, making nerve signals travel much faster.',
    chapterId: 'ch-02',
  },
  {
    term: 'oligodendrocytes',
    aliases: ['oligodendrocyte'],
    simpleDefinition:
      'Support cells inside the brain and spinal cord that wrap myelin around multiple axons at once.',
    chapterId: 'ch-02',
  },
  {
    term: 'Schwann cells',
    aliases: ['Schwann cell'],
    simpleDefinition:
      'Support cells outside the brain and spinal cord that wrap myelin around a single nerve segment.',
    chapterId: 'ch-02',
  },
  {
    term: 'astrocytes',
    aliases: ['astrocyte'],
    simpleDefinition:
      'Star-shaped support cells that feed neurons, clear extra chemicals, and help guard the blood-brain barrier.',
    chapterId: 'ch-02',
  },
  {
    term: 'microglia',
    simpleDefinition:
      'The brain’s built-in immune cells that clean up waste, fight germs, and trim unused connections.',
    chapterId: 'ch-02',
  },
  {
    term: 'action potential',
    aliases: ['action potentials'],
    simpleDefinition:
      'A brief, all-or-nothing electrical spike that zips down an axon to deliver a signal.',
    chapterId: 'ch-02',
  },
  {
    term: 'depolarization',
    aliases: ['depolarizes', 'depolarized'],
    simpleDefinition:
      'When the inside of a neuron becomes less negative (more positive) because sodium ions rush in.',
    chapterId: 'ch-02',
  },
  {
    term: 'repolarization',
    aliases: ['repolarizes'],
    simpleDefinition:
      'When a neuron resets its electrical charge back toward resting level by letting potassium ions flow out.',
    chapterId: 'ch-02',
  },
  {
    term: 'hyperpolarization',
    aliases: ['hyperpolarized'],
    simpleDefinition:
      'When a neuron briefly dips even more negative than usual, making it harder to fire right away.',
    chapterId: 'ch-02',
  },
  {
    term: 'saltatory conduction',
    simpleDefinition:
      'The fast way signals “jump” from one tiny gap in myelin to the next along an axon.',
    chapterId: 'ch-02',
  },
  {
    term: 'neurotransmitter',
    aliases: ['neurotransmitters'],
    simpleDefinition:
      'A chemical messenger released across a synapse to excite, calm, or adjust the next neuron.',
    chapterId: 'ch-02',
  },
  {
    term: 'glutamate',
    simpleDefinition:
      'The brain’s main “go” (excitatory) chemical messenger; heavily involved in learning and memory.',
    chapterId: 'ch-02',
  },
  {
    term: 'GABA',
    simpleDefinition:
      'The brain’s main “stop” (inhibitory) chemical messenger, which calms down electrical activity.',
    chapterId: 'ch-02',
  },
  {
    term: 'dopamine',
    simpleDefinition:
      'A chemical messenger linked to motivation, reward learning, focus, and smooth body movement.',
    chapterId: 'ch-13',
  },
  {
    term: 'serotonin',
    simpleDefinition:
      'A chemical messenger that helps steady mood, sleep cycles, appetite, and pain perception.',
    chapterId: 'ch-12',
  },
  {
    term: 'acetylcholine',
    simpleDefinition:
      'A chemical messenger that triggers muscles to move and supports attention and memory in the brain.',
    chapterId: 'ch-04',
  },
  {
    term: 'norepinephrine',
    simpleDefinition:
      'A chemical messenger that boosts alertness, focus, and the body’s stress response.',
    chapterId: 'ch-10',
  },
  {
    term: 'hippocampus',
    simpleDefinition:
      'A curved inner-brain structure shaped like a seahorse that builds new memories and tracks locations.',
    chapterId: 'ch-05',
  },
  {
    term: 'amygdala',
    simpleDefinition:
      'An almond-shaped brain area that quickly spots danger and attaches strong emotion—like fear—to memories.',
    chapterId: 'ch-05',
  },
  {
    term: 'thalamus',
    simpleDefinition:
      'The brain’s central switchboard that directs almost all incoming senses (except smell) to the right cortex area.',
    chapterId: 'ch-01',
  },
  {
    term: 'hypothalamus',
    simpleDefinition:
      'A small control center below the thalamus that manages hunger, thirst, body temperature, hormones, and sleep timing.',
    chapterId: 'ch-01',
  },
  {
    term: 'basal ganglia',
    simpleDefinition:
      'A group of deep brain structures that help start smooth movements, pause unwanted ones, and build habits.',
    chapterId: 'ch-04',
  },
  {
    term: 'cerebellum',
    simpleDefinition:
      'The tucked-under back part of the brain that keeps balance, posture, and movement timing smooth and accurate.',
    chapterId: 'ch-04',
  },
  {
    term: 'corpus callosum',
    simpleDefinition:
      'A thick bridge of nerve fibers that lets the left and right halves of the brain share information.',
    chapterId: 'ch-01',
  },
  {
    term: 'brainstem',
    simpleDefinition:
      'The lower stalk of the brain connecting to the spinal cord; controls automatic survival tasks like breathing and heart rate.',
    chapterId: 'ch-01',
  },
  {
    term: 'prefrontal cortex',
    simpleDefinition:
      'The front area of the brain responsible for planning, self-control, weighing choices, and holding thoughts in mind.',
    chapterId: 'ch-06',
  },
  {
    term: 'cortex',
    aliases: ['cerebral cortex'],
    simpleDefinition:
      'The wrinkled outer layer of the brain where thinking, perception, language, and planned movement happen.',
    chapterId: 'ch-01',
  },
  {
    term: 'sulcus',
    aliases: ['sulci'],
    simpleDefinition:
      'A groove or valley folded into the outer surface of the brain.',
    chapterId: 'ch-01',
  },
  {
    term: 'gyrus',
    aliases: ['gyri'],
    simpleDefinition:
      'A raised ridge between grooves on the folded surface of the brain.',
    chapterId: 'ch-01',
  },
  {
    term: 'ventricles',
    aliases: ['ventricle'],
    simpleDefinition:
      'Hollow fluid-filled spaces inside the brain that cushion it and help wash away cellular waste.',
    chapterId: 'ch-01',
  },
  {
    term: 'blood-brain barrier',
    simpleDefinition:
      'A tightly sealed lining around brain blood vessels that keeps out germs and toxins while letting nutrients pass.',
    chapterId: 'ch-02',
  },
  {
    term: 'optic chiasm',
    simpleDefinition:
      'The X-shaped crossing where visual nerves from both eyes swap sides so each brain half sees the opposite visual field.',
    chapterId: 'ch-03',
  },
  {
    term: 'cochlea',
    simpleDefinition:
      'The spiral, fluid-filled inner ear tube that turns sound vibrations into electrical nerve signals.',
    chapterId: 'ch-03',
  },
  {
    term: 'tonotopy',
    aliases: ['tonotopic'],
    simpleDefinition:
      'A neat frequency map inside the ear and hearing cortex where high and low pitches sit in separate spots.',
    chapterId: 'ch-03',
  },
  {
    term: 'proprioception',
    simpleDefinition:
      'Your automatic sense of where your arms, legs, and body are in space without needing to look.',
    chapterId: 'ch-03',
  },
  {
    term: 'homeostasis',
    simpleDefinition:
      'How the body keeps inner conditions—like temperature, blood sugar, and fluid balance—steady and healthy.',
    chapterId: 'ch-01',
  },
  {
    term: 'plasticity',
    aliases: ['neuroplasticity', 'synaptic plasticity'],
    simpleDefinition:
      'The brain’s lifelong ability to rewire and strengthen connections based on learning, practice, or injury.',
    chapterId: 'ch-05',
  },
  {
    term: 'long-term potentiation',
    aliases: ['LTP'],
    simpleDefinition:
      'A lasting boost in signal strength between two neurons that fire together often—a key way memories form.',
    chapterId: 'ch-05',
  },
  {
    term: 'NMDA',
    simpleDefinition:
      'A special glutamate receptor that only opens when two things happen at once, helping lock in new memories.',
    chapterId: 'ch-05',
  },
  {
    term: 'AMPA',
    simpleDefinition:
      'A fast glutamate receptor that lets sodium rush in to pass quick excitatory signals across a synapse.',
    chapterId: 'ch-05',
  },
  {
    term: 'consolidation',
    simpleDefinition:
      'The process of turning fragile short-term memories into sturdy long-term storage, especially during sleep.',
    chapterId: 'ch-05',
  },
  {
    term: 'aphasia',
    simpleDefinition:
      'Difficulty speaking, finding words, or understanding language caused by damage to brain language areas.',
    chapterId: 'ch-06',
  },
  {
    term: 'prosody',
    simpleDefinition:
      'The melody, tone, and rhythm of speech that show emotion or whether a sentence is a question.',
    chapterId: 'ch-06',
  },
  {
    term: 'ataxia',
    simpleDefinition:
      'Clumsy, unsteady movements or poor balance, usually linked to damage in the cerebellum.',
    chapterId: 'ch-04',
  },
  {
    term: 'bradykinesia',
    simpleDefinition:
      'Noticeable slowness when starting or completing movements, a hallmark sign of Parkinson’s disease.',
    chapterId: 'ch-04',
  },
  {
    term: 'chorea',
    simpleDefinition:
      'Brief, jerky, unplanned movements caused by disrupted signaling in the basal ganglia.',
    chapterId: 'ch-15',
  },
  {
    term: 'neurogenesis',
    simpleDefinition:
      'The birth of brand-new neurons from neural stem cells.',
    chapterId: 'ch-07',
  },
  {
    term: 'apoptosis',
    simpleDefinition:
      'Planned, tidy cell death that shapes healthy brain circuits during development by removing extra cells.',
    chapterId: 'ch-07',
  },
  {
    term: 'synaptic pruning',
    aliases: ['pruning'],
    simpleDefinition:
      'When the brain clears away weak or rarely used connections so the busiest pathways run faster.',
    chapterId: 'ch-07',
  },
  {
    term: 'cognitive reserve',
    simpleDefinition:
      'The brain’s backup strength built through learning and mental activity, helping it cope longer with aging or damage.',
    chapterId: 'ch-08',
  },
  {
    term: 'circadian',
    aliases: ['circadian rhythm'],
    simpleDefinition:
      'The body’s built-in 24-hour clock that guides sleepiness, alertness, hormones, and body temperature.',
    chapterId: 'ch-09',
  },
  {
    term: 'melatonin',
    simpleDefinition:
      'A nighttime hormone released by the pineal gland that tells the brain it is dark and time to sleep.',
    chapterId: 'ch-09',
  },
  {
    term: 'orexin',
    aliases: ['hypocretin'],
    simpleDefinition:
      'A brain chemical that keeps you steadily awake; losing orexin neurons causes narcolepsy.',
    chapterId: 'ch-09',
  },
  {
    term: 'cortisol',
    simpleDefinition:
      'The body’s main stress hormone, released by the adrenal glands to free up energy during a challenge.',
    chapterId: 'ch-10',
  },
  {
    term: 'HPA axis',
    simpleDefinition:
      'The stress-signal chain linking the hypothalamus, pituitary gland, and adrenal glands.',
    chapterId: 'ch-10',
  },
  {
    term: 'excitotoxicity',
    simpleDefinition:
      'Cell damage caused when too much glutamate overstimulates neurons and floods them with calcium.',
    chapterId: 'ch-14',
  },
  {
    term: 'penumbra',
    simpleDefinition:
      'The ring of stressed but still living brain tissue around a stroke core that fast treatment can save.',
    chapterId: 'ch-14',
  },
  {
    term: 'ischemic',
    aliases: ['ischemia'],
    simpleDefinition:
      'A shortage of blood flow—such as when a clot blocks a brain artery—depriving tissue of oxygen.',
    chapterId: 'ch-14',
  },
  {
    term: 'demyelination',
    simpleDefinition:
      'Loss or damage of the protective myelin sheath around axons, slowing or blocking nerve signals.',
    chapterId: 'ch-15',
  },
  {
    term: 'amyloid',
    aliases: ['beta-amyloid'],
    simpleDefinition:
      'A protein fragment that can clump into sticky plaques between neurons in Alzheimer’s disease.',
    chapterId: 'ch-15',
  },
  {
    term: 'tau',
    simpleDefinition:
      'A support protein inside neurons that can twist into tangles in diseases like Alzheimer’s.',
    chapterId: 'ch-15',
  },
  {
    term: 'fMRI',
    simpleDefinition:
      'Functional MRI—a brain scan that tracks shifts in oxygen-rich blood to show which brain areas are working hard.',
    chapterId: 'ch-16',
  },
  {
    term: 'BOLD',
    simpleDefinition:
      'The blood-oxygen signal measured by fMRI; active brain regions draw in extra oxygen-rich blood.',
    chapterId: 'ch-16',
  },
  {
    term: 'EEG',
    simpleDefinition:
      'A cap of scalp sensors that listens to rapid waves of electrical activity from millions of cortex neurons.',
    chapterId: 'ch-16',
  },
  {
    term: 'optogenetics',
    simpleDefinition:
      'A research method that adds light-sensitive switches to specific neurons so flashes of light can turn them on or off.',
    chapterId: 'ch-16',
  },
  {
    term: 'tolerance',
    simpleDefinition:
      'When the brain adapts to a repeated drug so a person needs a larger dose to get the same effect.',
    chapterId: 'ch-13',
  },
  {
    term: 'withdrawal',
    simpleDefinition:
      'Uncomfortable physical or mood symptoms that appear when someone suddenly stops a substance their brain adapted to.',
    chapterId: 'ch-13',
  },
];

// Build lookup map & deduplicated regex (longest phrases first so "action potential" beats "axon", etc.)
const termLookup = new Map<string, GlossaryEntry>();
const allPhrases: string[] = [];

for (const entry of GLOSSARY_ENTRIES) {
  const keys = [entry.term, ...(entry.aliases ?? [])];
  for (const key of keys) {
    const normalized = key.toLowerCase();
    if (!termLookup.has(normalized)) {
      termLookup.set(normalized, entry);
      allPhrases.push(key);
    }
  }
}

allPhrases.sort((a, b) => b.length - a.length);

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export const GLOSSARY_PATTERN = new RegExp(
  `\\b(${allPhrases.map(escapeRegex).join('|')})\\b`,
  'gi',
);

export function lookupGlossaryTerm(raw: string): GlossaryEntry | undefined {
  return termLookup.get(raw.toLowerCase());
}
