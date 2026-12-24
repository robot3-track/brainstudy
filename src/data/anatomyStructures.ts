export type AnatomyCategory =
  | 'cortex'
  | 'subcortical'
  | 'cerebellum'
  | 'brainstem'
  | 'ventricle';

export interface BrainMeshMeta {
  meshName: string;
  label: string;
  hemisphere: 'Left' | 'Right' | 'Midline';
  category: AnatomyCategory;
  sourceLabel: string;
  faces: number;
  volumeMm3: number | null;
  surfaceAreaMm2: number | null;
  referenceRangeMm3: [number, number] | null;
  summary: string;
  functions: string[];
  clinicalNote: string;
  relatedChapterIds: string[];
  colorHex: string;
}

const REGION_DETAILS: Record<
  string,
  {
    baseLabel: string;
    category: AnatomyCategory;
    summary: string;
    functions: string[];
    clinicalNote: string;
    relatedChapterIds: string[];
    colorHex: string;
  }
> = {
  Cortex: {
    baseLabel: 'Cerebral Cortex',
    category: 'cortex',
    summary:
      'Outer folded gray-matter sheet (2–4 mm thick, six neocortical layers) reconstructed from FreeSurfer fsaverage pial surfaces. Houses perception, voluntary motor control, language, memory, and executive reasoning.',
    functions: [
      'Frontal lobe: executive function, working memory, primary motor cortex (precentral gyrus), Broca’s area',
      'Parietal lobe: somatosensation (postcentral gyrus), spatial attention, dorsal visual stream',
      'Temporal lobe: primary auditory cortex, Wernicke’s area, ventral visual recognition',
      'Occipital lobe: primary visual cortex (V1) surrounding the calcarine sulcus',
    ],
    clinicalNote:
      'Cortical folding (gyri and sulci) packs roughly 1,500 cm² of combined left/right pial surface area inside the cranial vault.',
    relatedChapterIds: ['ch-01', 'ch-02', 'ch-05'],
    colorHex: '#D8D4CC',
  },
  Thalamus: {
    baseLabel: 'Thalamus',
    category: 'subcortical',
    summary:
      'Paired egg-shaped diencephalic nuclei flanking the third ventricle. Acts as the primary relay and gating hub between subcortical sensory/motor pathways and the cerebral cortex.',
    functions: [
      'Relays vision (LGN), audition (MGN), and somatosensation (VPL/VPM) to primary cortex',
      'Integrates basal ganglia and cerebellar feedback loops targeting motor cortex',
      'Generates 12–14 Hz sleep spindles during Stage N2 non-REM sleep',
    ],
    clinicalNote:
      'All sensory modalities relay through the thalamus on their first cortical projection except olfaction.',
    relatedChapterIds: ['ch-01', 'ch-02', 'ch-09'],
    colorHex: '#8E99A2',
  },
  Caudate: {
    baseLabel: 'Caudate Nucleus',
    category: 'subcortical',
    summary:
      'C-shaped component of the dorsal striatum curving around the lateral ventricle. Works with the putamen and prefrontal cortex to guide goal-directed action and habit formation.',
    functions: [
      'Goal-directed action selection, cognitive flexibility, and procedural learning',
      'Participates in the orbitofrontal–striato–thalamic loop monitoring behavioral errors',
    ],
    clinicalNote:
      'Early progressive atrophy of the caudate head is a structural hallmark of Huntington’s disease.',
    relatedChapterIds: ['ch-03', 'ch-12', 'ch-15'],
    colorHex: '#7A837E',
  },
  Putamen: {
    baseLabel: 'Putamen',
    category: 'subcortical',
    summary:
      'Lateral portion of the dorsal striatum (paired with the caudate to form the striatum). Coordinates motor execution, vigor, and automated movement sequences.',
    functions: [
      'Receives dense dopaminergic input from the substantia nigra pars compacta',
      'Modulates movement initiation via direct (D1) and indirect (D2) basal ganglia pathways',
    ],
    clinicalNote:
      'Striatal dopamine depletion produces the bradykinesia and rigidity characteristic of Parkinson’s disease.',
    relatedChapterIds: ['ch-03', 'ch-15'],
    colorHex: '#8F8A7E',
  },
  Pallidum: {
    baseLabel: 'Globus Pallidus',
    category: 'subcortical',
    summary:
      'Medial wedge-shaped nucleus sitting directly inside the putamen. Its internal segment (GPi) serves as a primary inhibitory (GABAergic) output node of the basal ganglia.',
    functions: [
      'Sends tonic inhibitory output to motor thalamic nuclei to gate voluntary movements',
      'Target of deep brain stimulation (GPi) in advanced Parkinson’s disease and dystonia',
    ],
    clinicalNote:
      'Notice the FreeSurfer aseg volume closely aligns with adult MRI manual-tracing ranges (1,500–2,200 mm³).',
    relatedChapterIds: ['ch-03', 'ch-17'],
    colorHex: '#6F6D68',
  },
  Hippocampus: {
    baseLabel: 'Hippocampus',
    category: 'subcortical',
    summary:
      'Curved archicortical structure folded into the medial temporal lobe. Essential for consolidating new declarative (episodic and semantic) memories and spatial cognitive maps.',
    functions: [
      'Trisynaptic loop (entorhinal cortex → dentate gyrus → CA3 → CA1) supporting memory encoding',
      'Long-term potentiation (LTP) mediated by AMPA and NMDA glutamate receptors',
      'Place cells encode spatial location in coordination with entorhinal grid cells',
    ],
    clinicalNote:
      'Bilateral medial temporal damage causes severe anterograde amnesia (classic case of Patient H.M.); among the earliest structures affected in Alzheimer’s disease.',
    relatedChapterIds: ['ch-04', 'ch-08', 'ch-15'],
    colorHex: '#566473',
  },
  Amygdala: {
    baseLabel: 'Amygdala',
    category: 'subcortical',
    summary:
      'Almond-shaped nuclear complex sitting directly anterior to the hippocampal head in the medial temporal lobe. Evaluates emotional salience, threat detection, and fear conditioning.',
    functions: [
      'Rapid threat detection and autonomic arousal via hypothalamus and brainstem projections',
      'Associative fear conditioning and emotional enhancement of memory consolidation',
    ],
    clinicalNote:
      'Heightened amygdala reactivity paired with weaker vmPFC inhibition is widely documented in PTSD and anxiety disorders.',
    relatedChapterIds: ['ch-04', 'ch-12'],
    colorHex: '#46494F',
  },
  Accumbens: {
    baseLabel: 'Nucleus Accumbens',
    category: 'subcortical',
    summary:
      'Ventral striatal hub positioned where the caudate head and putamen meet anteriorly. Core target of mesolimbic dopamine neurons from the midbrain ventral tegmental area (VTA).',
    functions: [
      'Encodes reward prediction error, incentive salience ("wanting"), and reinforcement learning',
      'Integrates motivational signals from VTA, prefrontal cortex, hippocampus, and amygdala',
    ],
    clinicalNote:
      'Nearly all major addictive substances elevate extracellular dopamine signaling in the nucleus accumbens.',
    relatedChapterIds: ['ch-07', 'ch-13'],
    colorHex: '#3A3D42',
  },
  Cerebellum: {
    baseLabel: 'Cerebellum',
    category: 'cerebellum',
    summary:
      'Posterior fossa structure dorsal to the pons and medulla containing more than half of all neurons in the human brain. FreeSurfer aseg combines cerebellar cortex and white matter.',
    functions: [
      'Computes timing and error-correction signals for smooth ipsilateral movement',
      'Maintains balance, posture, and vestibulo-ocular reflex calibration',
      'Supports classical conditioning and procedural motor adaptation',
    ],
    clinicalNote:
      'Unilateral cerebellar lesions produce ipsilateral ataxia, intention tremor, and dysmetria (past-pointing).',
    relatedChapterIds: ['ch-01', 'ch-03'],
    colorHex: '#B6B1A8',
  },
  BrainStem: {
    baseLabel: 'Brainstem',
    category: 'brainstem',
    summary:
      'Vital stalk connecting the forebrain to the spinal cord (comprising midbrain, pons, and medulla as one combined FreeSurfer aseg label). Contains cranial nerve nuclei III–XII.',
    functions: [
      'Midbrain: visual/auditory colliculi, substantia nigra, ventral tegmental area (VTA)',
      'Pons: cerebellar relay bridge, respiratory modulation, REM sleep circuitry',
      'Medulla oblongata: autonomic control of breathing, heart rate, and blood pressure',
    ],
    clinicalNote:
      'Ascending reticular activating system (ARAS) projections maintain cortical arousal and consciousness.',
    relatedChapterIds: ['ch-01', 'ch-09', 'ch-10'],
    colorHex: '#9A968F',
  },
  VentralDC: {
    baseLabel: 'Ventral Diencephalon',
    category: 'brainstem',
    summary:
      'Composite FreeSurfer aseg region encompassing the hypothalamus, subthalamic nucleus, substantia nigra, red nucleus, mammillary bodies, and optic tract fibers.',
    functions: [
      'Hypothalamic homeostasis: temperature, hunger, circadian clock (SCN), and HPA stress axis',
      'Contains basal ganglia relay nuclei (STN, substantia nigra) essential for motor scaling',
    ],
    clinicalNote:
      'Deep brain stimulation (DBS) targets the subthalamic nucleus within this region for advanced Parkinson’s disease.',
    relatedChapterIds: ['ch-09', 'ch-10', 'ch-17'],
    colorHex: '#7A766F',
  },
  LateralVentricle: {
    baseLabel: 'Lateral Ventricle',
    category: 'ventricle',
    summary:
      'Largest paired C-shaped cerebrospinal fluid (CSF) chambers inside each hemisphere (FreeSurfer merges body and inferior horn). Lined by ependymal cells and choroid plexus.',
    functions: [
      'Choroid plexus produces cerebrospinal fluid for mechanical cushioning and waste clearance',
      'Drains via the interventricular foramen (of Monro) into the third ventricle',
    ],
    clinicalNote:
      'Ventricular enlargement (hydrocephalus or ex vacuo dilation) is a standard clinical MRI marker in aging and neurodegeneration.',
    relatedChapterIds: ['ch-01', 'ch-12', 'ch-15'],
    colorHex: '#B8C4CC',
  },
  ThirdVentricle: {
    baseLabel: 'Third Ventricle',
    category: 'ventricle',
    summary:
      'Narrow slit-like midline CSF cavity situated between the paired thalami and above the hypothalamus.',
    functions: [
      'Connects the lateral ventricles anteriorly to the cerebral aqueduct posteriorly',
    ],
    clinicalNote:
      'Midline mass lesions obstructing outflow at the cerebral aqueduct can rapidly elevate intracranial pressure.',
    relatedChapterIds: ['ch-01'],
    colorHex: '#A7B6C0',
  },
  FourthVentricle: {
    baseLabel: 'Fourth Ventricle',
    category: 'ventricle',
    summary:
      'Diamond-shaped midline CSF cavity tucked between the dorsal pons/medulla and the anterior cerebellum.',
    functions: [
      'Channels CSF from the cerebral aqueduct out into the subarachnoid space and spinal central canal',
    ],
    clinicalNote:
      'Exits through the median aperture (of Magendie) and paired lateral apertures (of Luschka).',
    relatedChapterIds: ['ch-01'],
    colorHex: '#9BAAB5',
  },
};

function makeMeta(
  meshName: string,
  baseKey: keyof typeof REGION_DETAILS,
  hemisphere: 'Left' | 'Right' | 'Midline',
  sourceLabel: string,
  faces: number,
  volumeMm3: number | null,
  surfaceAreaMm2: number | null,
  referenceRangeMm3: [number, number] | null,
): BrainMeshMeta {
  const base = REGION_DETAILS[baseKey];
  return {
    meshName,
    label: hemisphere === 'Midline' ? base.baseLabel : `${base.baseLabel} (${hemisphere})`,
    hemisphere,
    category: base.category,
    sourceLabel,
    faces,
    volumeMm3,
    surfaceAreaMm2,
    referenceRangeMm3,
    summary: base.summary,
    functions: base.functions,
    clinicalNote: base.clinicalNote,
    relatedChapterIds: base.relatedChapterIds,
    colorHex: base.colorHex,
  };
}

export const FREESURFER_STRUCTURES: Record<string, BrainMeshMeta> = {
  Cortex_L: makeMeta('Cortex_L', 'Cortex', 'Left', 'surface:lh.pial', 60000, null, 76432.9, null),
  Cortex_R: {
    ...makeMeta('Cortex_R', 'Cortex', 'Right', 'surface:rh.pial', 60000, null, 76360.9, null),
    colorHex: '#AEBDD1',
  },
  Thalamus_L: makeMeta('Thalamus_L', 'Thalamus', 'Left', 'aseg:10', 5000, 8610, null, [6000, 8000]),
  Thalamus_R: makeMeta('Thalamus_R', 'Thalamus', 'Right', 'aseg:49', 5000, 8589, null, [6000, 8000]),
  Caudate_L: makeMeta('Caudate_L', 'Caudate', 'Left', 'aseg:11', 5000, 3627, null, [3000, 4000]),
  Caudate_R: makeMeta('Caudate_R', 'Caudate', 'Right', 'aseg:50', 5000, 3852, null, [3000, 4000]),
  Putamen_L: makeMeta('Putamen_L', 'Putamen', 'Left', 'aseg:12', 5000, 7242, null, [4000, 5500]),
  Putamen_R: makeMeta('Putamen_R', 'Putamen', 'Right', 'aseg:51', 5000, 6872, null, [4000, 5500]),
  Pallidum_L: makeMeta('Pallidum_L', 'Pallidum', 'Left', 'aseg:13', 2776, 1765, null, [1500, 2200]),
  Pallidum_R: makeMeta('Pallidum_R', 'Pallidum', 'Right', 'aseg:52', 2792, 1804, null, [1500, 2200]),
  Hippocampus_L: makeMeta('Hippocampus_L', 'Hippocampus', 'Left', 'aseg:17', 5000, 5165, null, [3000, 4500]),
  Hippocampus_R: makeMeta('Hippocampus_R', 'Hippocampus', 'Right', 'aseg:53', 5000, 5387, null, [3000, 4500]),
  Amygdala_L: makeMeta('Amygdala_L', 'Amygdala', 'Left', 'aseg:18', 2856, 1941, null, [1200, 1900]),
  Amygdala_R: makeMeta('Amygdala_R', 'Amygdala', 'Right', 'aseg:54', 3132, 2228, null, [1200, 1900]),
  Accumbens_L: makeMeta('Accumbens_L', 'Accumbens', 'Left', 'aseg:26', 1712, 778, null, [400, 700]),
  Accumbens_R: makeMeta('Accumbens_R', 'Accumbens', 'Right', 'aseg:58', 1672, 757, null, [400, 700]),
  Cerebellum_L: makeMeta('Cerebellum_L', 'Cerebellum', 'Left', 'aseg:8+7', 22000, 77618, null, [55000, 75000]),
  Cerebellum_R: makeMeta('Cerebellum_R', 'Cerebellum', 'Right', 'aseg:47+46', 22000, 77851, null, [55000, 75000]),
  BrainStem: makeMeta('BrainStem', 'BrainStem', 'Midline', 'aseg:16', 8000, 26629, null, [20000, 35000]),
  VentralDC_L: makeMeta('VentralDC_L', 'VentralDC', 'Left', 'aseg:28', 6000, 5142, null, null),
  VentralDC_R: makeMeta('VentralDC_R', 'VentralDC', 'Right', 'aseg:60', 6000, 5076, null, null),
  LateralVentricle_L: makeMeta('LateralVentricle_L', 'LateralVentricle', 'Left', 'aseg:4+5', 12000, 22020, null, null),
  LateralVentricle_R: makeMeta('LateralVentricle_R', 'LateralVentricle', 'Right', 'aseg:43+44', 12000, 20176, null, null),
  ThirdVentricle: makeMeta('ThirdVentricle', 'ThirdVentricle', 'Midline', 'aseg:14', 3244, 1941, null, null),
  FourthVentricle: makeMeta('FourthVentricle', 'FourthVentricle', 'Midline', 'aseg:15', 3752, 2237, null, null),
};

export const CATEGORY_LABELS: Record<AnatomyCategory, string> = {
  cortex: 'Cerebral Cortex',
  subcortical: 'Limbic & Basal Ganglia',
  cerebellum: 'Cerebellum',
  brainstem: 'Brainstem & Diencephalon',
  ventricle: 'Ventricular System (CSF)',
};
