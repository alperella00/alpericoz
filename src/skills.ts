// The skills list on the home page. Projects name their skills in frontmatter (`skills:`), and a name that is not
// here fails the build. `work` lists jobs where the skill was used.
interface Group { name: string; skills: { name: string; tools?: string; work?: string[] }[] }

export const skillGroups: Group[] = [
  {
    name: 'LLMs and agents',
    skills: [
      { name: 'Agents and tool use', tools: 'Claude API, LangGraph, Mastra' },
      { name: 'Checking model output in code', tools: 'numbers, quotes and dates traced to a source' },
      { name: 'Structured output', tools: 'Pydantic, Zod, JSON Schema' },
      { name: 'RAG', tools: 'Chroma' },
      { name: 'Speech', tools: 'Gemini Live, WeSpeaker, Parakeet, ElevenLabs Scribe' },
    ],
  },
  {
    name: 'Machine learning',
    skills: [
      { name: 'Risk prediction', tools: 'LightGBM, XGBoost, scikit-learn, SHAP' },
      { name: 'Backtesting', tools: 'tuning and test data kept apart' },
      { name: 'Running models on a laptop', tools: 'MLX, ONNX' },
      { name: 'Serving models on a cloud GPU', tools: 'MedGemma on Google Cloud', work: ['SlothWise'] },
    ],
  },
  {
    name: 'Backend and data',
    skills: [
      { name: 'APIs', tools: 'FastAPI, Django', work: ['SlothWise'] },
      { name: 'Databases', tools: 'PostgreSQL, Supabase, Redis', work: ['SlothWise'] },
      { name: 'Queues and retries', tools: 'PostgreSQL, Celery', work: ['SlothWise'] },
      { name: 'Docker', work: ['SlothWise'] },
      { name: 'AWS', work: ['SlothWise'] },
    ],
  },
  {
    name: 'Languages and apps',
    skills: [
      { name: 'Python', work: ['SlothWise'] },
      { name: 'TypeScript' },
      { name: 'React', tools: 'web, React Native with Expo' },
      { name: 'Rust', tools: 'smart contracts', work: ['Stellar competitions'] },
    ],
  },
];

export const skillNames = skillGroups.flatMap((g) => g.skills.map((s) => s.name));
