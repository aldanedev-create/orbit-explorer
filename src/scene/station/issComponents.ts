export interface ISSComponentInfo {
  id: string
  name: string
  description: string
  facts: string[]
  sourceUrl: string
}

const NASA_ISS_OVERVIEW =
  'https://www.nasa.gov/international-space-station/space-station-overview/'

export const ISS_COMPONENTS: Record<string, ISSComponentInfo> = {
  truss: {
    id: 'truss',
    name: 'Integrated Truss Structure',
    description:
      "The station's backbone — a long metal framework that runs across the ISS and carries the solar arrays, radiators and external equipment.",
    facts: [
      'About 109 m (357 ft) long — roughly the length of a football field',
      'Built up in sections over multiple Space Shuttle missions from 2000 to 2009',
      'Holds the solar arrays, thermal radiators and external science payloads',
      'Modules and equipment can be moved along it by the Canadarm2 robotic arm',
    ],
    sourceUrl: NASA_ISS_OVERVIEW,
  },
  'solar-arrays': {
    id: 'solar-arrays',
    name: 'Solar Array Wings',
    description:
      'Eight large solar-panel wings convert sunlight into electricity for the station. Each wing is roughly 35 metres long.',
    facts: [
      'Eight wings arranged as four pairs — two pairs on each side of the truss',
      'Each wing is ~35 m (115 ft) long and ~12 m (39 ft) wide',
      'Combined area of about 2,500 m² — more than half a football pitch',
      'Generate up to roughly 120 kW of power in full sunlight',
    ],
    sourceUrl: NASA_ISS_OVERVIEW,
  },
  radiators: {
    id: 'radiators',
    name: 'Thermal Radiators',
    description:
      'The station generates a lot of heat from electronics and the crew. Radiators dump that heat into space as infrared radiation.',
    facts: [
      'Three main radiator assemblies mounted on the truss',
      'Each assembly can be folded or unfolded by ground controllers',
      'Radiate heat as infrared light — space is a vacuum, so air cannot carry heat away',
      'Part of the External Active Thermal Control System',
    ],
    sourceUrl: NASA_ISS_OVERVIEW,
  },
  modules: {
    id: 'modules',
    name: 'Pressurised Modules',
    description:
      'The pressurised modules are where the crew lives and works. They are connected like corridors and hold laboratories, living quarters and docking ports.',
    facts: [
      'Multiple modules were launched by different countries and docked together in orbit',
      'Key modules: Zvezda, Destiny, Unity, Harmony, Columbus, Kibo, Quest and Cupola',
      'The station has been continuously crewed since 2 November 2000',
      'The interior contains laboratories, sleeping quarters, a gym and an observation cupola',
    ],
    sourceUrl: NASA_ISS_OVERVIEW,
  },
}

// Interior module info (used by consoles inside the station)
export const INTERIOR_MODULE_INFO: Record<string, ISSComponentInfo> = {
  'interior-unity': {
    id: 'interior-unity',
    name: 'Unity (Node 1)',
    description:
      'The first US-built module, Unity acts as the central connecting node between the Russian segment and the rest of the US orbital segment.',
    facts: [
      'Launched on Space Shuttle Endeavour in December 1998',
      'The first US module of the ISS to reach orbit',
      'Has six berthing ports connecting modules, a docking port and equipment',
      'Named after the principle of international cooperation the station represents',
    ],
    sourceUrl: NASA_ISS_OVERVIEW,
  },
  'interior-destiny': {
    id: 'interior-destiny',
    name: 'Destiny (US Lab)',
    description:
      "The primary US research laboratory — a pressurised module holding experiment racks, glovebox facilities and systems for studying physics, biology and materials in microgravity.",
    facts: [
      'Launched on Space Shuttle Atlantis in February 2001',
      'About 8.5 m long and 4.3 m in diameter',
      'Holds 24 rack locations for experiments and station systems',
      'The main US laboratory for microgravity research',
    ],
    sourceUrl: NASA_ISS_OVERVIEW,
  },
  'interior-harmony': {
    id: 'interior-harmony',
    name: 'Harmony (Node 2)',
    description:
      'The forward connecting node that links the US lab to the European and Japanese laboratories, and provides attachment points for visiting vehicles.',
    facts: [
      'Launched on Space Shuttle Discovery in October 2007',
      'Connects Destiny to Columbus (ESA) and Kibo (JAXA)',
      'Provides a docking port for Space Shuttle and visiting vehicles',
      'Contains avionics and life-support equipment for the US segment',
    ],
    sourceUrl: NASA_ISS_OVERVIEW,
  },
}

export const ASTRONAUT_INFO: Record<string, ISSComponentInfo> = {
  'astro-1': {
    id: 'astro-1',
    name: 'Astronaut A. Chen (simulated)',
    description:
      'Fictional crew member rendered for this educational simulation. Position and motion are purely simulated and do not represent real ISS crew activity.',
    facts: [
      'Autonomous motion follows waypoints in the interior corridor',
      'Can be directly controlled: select, then press F',
      'Simulated — not live crew telemetry',
    ],
    sourceUrl: 'https://www.nasa.gov/international-space-station/space-station-overview/',
  },
  'astro-2': {
    id: 'astro-2',
    name: 'Astronaut M. Okafor (simulated)',
    description:
      'Fictional crew member rendered for this educational simulation. Position and motion are purely simulated and do not represent real ISS crew activity.',
    facts: [
      'Autonomous motion follows waypoints in the interior corridor',
      'Can be directly controlled: select, then press F',
      'Simulated — not live crew telemetry',
    ],
    sourceUrl: 'https://www.nasa.gov/international-space-station/space-station-overview/',
  },
  'astro-3': {
    id: 'astro-3',
    name: 'Astronaut R. Volkov (simulated)',
    description:
      'Fictional crew member rendered for this educational simulation. Position and motion are purely simulated and do not represent real ISS crew activity.',
    facts: [
      'Autonomous motion follows waypoints in the interior corridor',
      'Can be directly controlled: select, then press F',
      'Simulated — not live crew telemetry',
    ],
    sourceUrl: 'https://www.nasa.gov/international-space-station/space-station-overview/',
  },
}

export const EVA_ASTRONAUT_INFO: Record<string, ISSComponentInfo> = {
  'eva-1': {
    id: 'eva-1',
    name: 'EVA Astronaut 1 (simulated)',
    description:
      'A fictional astronaut on a simulated spacewalk outside the station. Position and motion are generated by the app — this is not live crew tracking.',
    facts: [
      'Simulated EVA activity — not real crew data',
      'Exaggerated scale for visibility from orbit distance — not to scale',
      'Floating outside the truss, near the starboard solar arrays',
    ],
    sourceUrl:
      'https://www.nasa.gov/international-space-station/space-station-overview/',
  },
  'eva-2': {
    id: 'eva-2',
    name: 'EVA Astronaut 2 (simulated)',
    description:
      'A fictional astronaut on a simulated spacewalk outside the station. Position and motion are generated by the app — this is not live crew tracking.',
    facts: [
      'Simulated EVA activity — not real crew data',
      'Exaggerated scale for visibility from orbit distance — not to scale',
      'Floating off the port side of the truss',
    ],
    sourceUrl:
      'https://www.nasa.gov/international-space-station/space-station-overview/',
  },
  'eva-3': {
    id: 'eva-3',
    name: 'EVA Astronaut 3 (simulated)',
    description:
      'A fictional astronaut on a simulated spacewalk outside the station. Position and motion are generated by the app — this is not live crew tracking.',
    facts: [
      'Simulated EVA activity — not real crew data',
      'Exaggerated scale for visibility from orbit distance — not to scale',
      'Floating below the forward modules, between the station and Earth',
    ],
    sourceUrl:
      'https://www.nasa.gov/international-space-station/space-station-overview/',
  },
}
