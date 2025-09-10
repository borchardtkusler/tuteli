export const Difficulty = {
  DYSLEXIA: 'dislexia',
  ADHD: 'tdah',
  DYSCALCULIA: 'discalculia',
  AUTISM_SPECTRUM: 'espectro_autista',
  CONCENTRATION: 'dificuldade_de_concentracao',
} as const;

export const LearningStyle = {
  VISUAL: 'visual',      
  AUDITORY: 'auditivo',   
  READING: 'leitura',     
  KINESTHETIC: 'cinestesico',
} as const;

export const Sender = {
  AI: 'ai',
  USER: 'user',
} as const;

export type Sender = (typeof Sender)[keyof typeof Sender];
export type LearningStyle = (typeof LearningStyle)[keyof typeof LearningStyle];
export type Difficulty = (typeof Difficulty)[keyof typeof Difficulty];