export interface ReferenceLink {
  title: string;
  publisher: string;
  url: string;
  note: string;
}

export const CORE_SOURCES: ReferenceLink[] = [
  {
    title: 'Brain Facts: A Primer on the Brain and Nervous System (8th ed., 2018)',
    publisher: 'Society for Neuroscience',
    url: 'https://www.brainfacts.org',
    note: 'Primary official syllabus text for the UCI Irvine Brain Bee and USA National Brain Bee.',
  },
  {
    title: 'Brain Basics: Know Your Brain',
    publisher: 'National Institute of Neurological Disorders and Stroke (NIH)',
    url: 'https://www.ninds.nih.gov/health-information/public-education/brain-basics/brain-basics-know-your-brain',
    note: 'Public-domain overview of brain anatomy, lobes, neurotransmitters, and neural systems.',
  },
  {
    title: 'Brain Basics: The Life and Death of a Neuron',
    publisher: 'National Institute of Neurological Disorders and Stroke (NIH)',
    url: 'https://www.ninds.nih.gov/health-information/public-education/brain-basics/brain-basics-life-and-death-neuron',
    note: 'Neuron anatomy, neurogenesis, synapses, and degenerative processes.',
  },
  {
    title: 'Anatomy and Physiology 2e — The Central Nervous System',
    publisher: 'OpenStax (Rice University, CC BY 4.0)',
    url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/13-2-the-central-nervous-system',
    note: 'Peer-reviewed college textbook reference on cerebral cortex, diencephalon, brainstem, and cerebellum.',
  },
  {
    title: 'FreeSurfer fsaverage Template (pial & aseg)',
    publisher: 'Athinoula A. Martinos Center / Harvard Medical School',
    url: 'https://surfer.nmr.mgh.harvard.edu/registration.html',
    note: 'Source MRI-derived cortical surface and subcortical segmentation meshes (Fischl et al., 1999; 2002).',
  },
];

export const CHAPTER_REFERENCES: Record<string, ReferenceLink[]> = {
  'ch-01': [
    {
      title: 'OpenStax 12.2 — Nervous Tissue',
      publisher: 'OpenStax',
      url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/12-2-nervous-tissue',
      note: 'Neuron morphology, CNS/PNS glial cells, and myelin.',
    },
    {
      title: 'OpenStax 12.4 — The Action Potential',
      publisher: 'OpenStax',
      url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/12-4-the-action-potential',
      note: 'Voltage-gated ion channels, threshold, and refractory periods.',
    },
    {
      title: 'NINDS — Know Your Brain',
      publisher: 'NIH / NINDS',
      url: 'https://www.ninds.nih.gov/health-information/public-education/brain-basics/brain-basics-know-your-brain',
      note: 'Forebrain, midbrain, hindbrain, and lobes overview.',
    },
  ],
  'ch-02': [
    {
      title: 'OpenStax 14.1 — Sensory Perception',
      publisher: 'OpenStax',
      url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/14-1-sensory-perception',
      note: 'Sensory transduction, special senses, and cortical maps.',
    },
    {
      title: 'Brain Facts — Senses & Perception',
      publisher: 'Society for Neuroscience',
      url: 'https://www.brainfacts.org',
      note: 'Official chapter covering vision, audition, touch, taste, and smell.',
    },
  ],
  'ch-03': [
    {
      title: 'OpenStax 13.2 — The Central Nervous System',
      publisher: 'OpenStax',
      url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/13-2-the-central-nervous-system',
      note: 'Motor cortex, basal nuclei, and cerebellum.',
    },
    {
      title: 'NINDS — Brain Basics',
      publisher: 'NIH / NINDS',
      url: 'https://www.ninds.nih.gov/health-information/public-education/brain-basics',
      note: 'Motor pathways and spinal coordination.',
    },
  ],
  'ch-04': [
    {
      title: 'Brain Facts — Learning, Memory & Emotions',
      publisher: 'Society for Neuroscience',
      url: 'https://www.brainfacts.org',
      note: 'Memory taxonomy, hippocampal consolidation, and LTP.',
    },
    {
      title: 'OpenStax 13.2 — Limbic System & Memory',
      publisher: 'OpenStax',
      url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/13-2-the-central-nervous-system',
      note: 'Amygdala, hippocampus, and diencephalon.',
    },
  ],
  'ch-05': [
    {
      title: 'OpenStax 13.2 — Cerebral Cortex & Language',
      publisher: 'OpenStax',
      url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/13-2-the-central-nervous-system',
      note: 'Prefrontal functions, Broca’s and Wernicke’s areas.',
    },
    {
      title: 'Brain Facts — Thinking, Planning & Language',
      publisher: 'Society for Neuroscience',
      url: 'https://www.brainfacts.org',
      note: 'Executive function and hemispheric specialization.',
    },
  ],
  'ch-06': [
    {
      title: 'NINDS — The Life and Death of a Neuron',
      publisher: 'NIH / NINDS',
      url: 'https://www.ninds.nih.gov/health-information/public-education/brain-basics/brain-basics-life-and-death-neuron',
      note: 'Neurogenesis, migration, differentiation, and apoptosis.',
    },
  ],
  'ch-07': [
    {
      title: 'Brain Facts — Infant, Child & Adolescent Brain',
      publisher: 'Society for Neuroscience',
      url: 'https://www.brainfacts.org',
      note: 'Postnatal synaptogenesis, pruning, and prefrontal maturation.',
    },
  ],
  'ch-08': [
    {
      title: 'Brain Facts — Adult & Aging Brain',
      publisher: 'Society for Neuroscience',
      url: 'https://www.brainfacts.org',
      note: 'Healthy cognitive aging, plasticity, and reserve.',
    },
  ],
  'ch-09': [
    {
      title: 'NINDS — Brain Basics: Understanding Sleep',
      publisher: 'NIH / NINDS',
      url: 'https://www.ninds.nih.gov/health-information/public-education/brain-basics/brain-basics-understanding-sleep',
      note: 'Sleep stages, circadian SCN regulation, and sleep disorders.',
    },
  ],
  'ch-10': [
    {
      title: 'OpenStax 15.1 — Divisions of the Autonomic Nervous System',
      publisher: 'OpenStax',
      url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/15-1-divisions-of-the-autonomic-nervous-system',
      note: 'Sympathetic and parasympathetic homeostasis.',
    },
  ],
  'ch-11': [
    {
      title: 'Brain Facts — Childhood Disorders',
      publisher: 'Society for Neuroscience',
      url: 'https://www.brainfacts.org',
      note: 'Neurodevelopmental conditions including ASD, ADHD, and dyslexia.',
    },
  ],
  'ch-12': [
    {
      title: 'Brain Facts — Psychiatric Disorders',
      publisher: 'Society for Neuroscience',
      url: 'https://www.brainfacts.org',
      note: 'Depression, bipolar disorder, anxiety, PTSD, OCD, and schizophrenia.',
    },
  ],
  'ch-13': [
    {
      title: 'Brain Facts — Addiction',
      publisher: 'Society for Neuroscience',
      url: 'https://www.brainfacts.org',
      note: 'Mesolimbic dopamine signaling, tolerance, and drug mechanisms.',
    },
  ],
  'ch-14': [
    {
      title: 'NINDS — Health Information (Stroke, MS, Epilepsy, TBI)',
      publisher: 'NIH / NINDS',
      url: 'https://www.ninds.nih.gov/health-information/disorders',
      note: 'Clinical overview pages maintained by the National Institutes of Health.',
    },
  ],
  'ch-15': [
    {
      title: 'NINDS — Neurological Disorders Directory',
      publisher: 'NIH / NINDS',
      url: 'https://www.ninds.nih.gov/health-information/disorders',
      note: 'Research-verified summaries of Alzheimer’s, Parkinson’s, Huntington’s, and ALS.',
    },
  ],
  'ch-16': [
    {
      title: 'Brain Facts — Kinds of Research',
      publisher: 'Society for Neuroscience',
      url: 'https://www.brainfacts.org',
      note: 'Neuroimaging resolution trade-offs, electrophysiology, and optogenetics.',
    },
  ],
  'ch-17': [
    {
      title: 'Brain Facts — Solving Human Problems',
      publisher: 'Society for Neuroscience',
      url: 'https://www.brainfacts.org',
      note: 'Neural prosthetics, DBS, cochlear implants, and clinical trial phases.',
    },
  ],
  'ch-18': [
    {
      title: 'Brain Facts — Neuroscience in Society',
      publisher: 'Society for Neuroscience',
      url: 'https://www.brainfacts.org',
      note: 'Neuroethics, privacy, neuromyths, and courtroom neuroscience.',
    },
  ],
};
