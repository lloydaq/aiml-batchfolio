/**
 * Public demo mode (NEXT_PUBLIC_DEMO=1): a static build with invented students,
 * no backend and no sign-in. Normal builds are unaffected.
 */
export const DEMO = process.env.NEXT_PUBLIC_DEMO === '1';
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const INSTITUTE = DEMO ? 'Demo Institute' : 'MITE';

const PEOPLE = [
  'Ada Quill', 'Bram Ostler', 'Cleo Marsh', 'Dev Larkin', 'Esha Thorne', 'Felix Arden',
  'Gia Rowan', 'Hugo Pell', 'Iris Calder', 'Jonah Wick', 'Kira Sable', 'Leo Fenwick',
  'Mira Holt', 'Nico Vale', 'Orla Finch', 'Pax Merritt', 'Quinn Alder', 'Rhea Stroud',
  'Sol Bexley', 'Tara Wren', 'Uma Locke', 'Vik Harrow', 'Wren Ashby', 'Zane Corbin',
];

const PROFILES = [
  ['Building practical ML systems, from data pipelines to deployed models.', ['Python', 'PyTorch', 'Computer Vision', 'FastAPI', 'Docker']],
  ['Interested in language models and retrieval. Enjoys shipping small tools.', ['Python', 'LangChain', 'RAG', 'Hugging Face']],
  ['Full-stack developer exploring applied AI for education.', ['React', 'Next.js', 'TypeScript', 'PostgreSQL']],
  ['Data science and visualisation, with a soft spot for clean charts.', ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'Matplotlib']],
  ['Working on reinforcement learning for robotics simulations.', ['Reinforcement Learning', 'Python', 'C++', 'Linux']],
];

/** Rows shaped like the API's GET /students response. Every person here is fictional. */
export function demoStudentRows() {
  return PEOPLE.map((name, i) => {
    // Every fourth profile is left empty, so that state is visible too.
    const filled = i % 4 !== 3;
    const [bio, skills] = PROFILES[i % PROFILES.length];
    return {
      id: i + 1,
      name,
      usn: `DEMO${String(i + 1).padStart(3, '0')}`,
      dept: 'AIML',
      email: null,
      bio: filled ? bio : null,
      skills: filled ? skills : [],
      profile_picture_url: null,
      github_url: filled ? 'https://github.com/' : null,
      linkedin_url: null,
      instagram_url: null,
      portfolio_website_url: filled && i % 3 === 0 ? 'https://example.com' : null,
      resume_url: filled && i % 2 === 0 ? `${BASE_PATH}/demo/sample-resume.pdf` : null,
      updated_at: new Date(Date.UTC(2026, 10, 27) - i * 5 * 3600e3).toISOString(),
    };
  });
}
