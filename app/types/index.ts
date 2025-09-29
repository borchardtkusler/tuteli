export const DifficultyNames = {
	DYSLEXIA: 'Dislexia',
	ADHD: 'TDAH (Déficit de Atenção)',
	DYSCALCULIA: 'Discalculia',
	AUTISM_SPECTRUM: 'Espectro Autista',
	CONCENTRATION: 'Dificuldade de concentração',
} as const;

export const DifficultyIds = {
	DYSLEXIA: 1,
	ADHD: 2,
	DYSCALCULIA: 3,
	AUTISM_SPECTRUM: 4,
	CONCENTRATION: 5,
} as const;

export const LearningStyleNames = {
	VISUAL: 'Vendo imagens e vídeos',
	AUDITORY: 'Ouvindo explicações',
	READING: 'Lendo textos resumidos',
	KINESTHETIC: 'Praticando com jogos',
} as const;

export const LearningStyleIds = {
	VISUAL: 1,
	AUDITORY: 2,
	READING: 3,
	KINESTHETIC: 4,
} as const;

export const Sender = {
	AI: 'ai',
	USER: 'user',
} as const;

export type SenderType = (typeof Sender)[keyof typeof Sender];
export type LearningStyleName = (typeof LearningStyleNames)[keyof typeof LearningStyleNames];
export type LearningStyleId = (typeof LearningStyleIds)[keyof typeof LearningStyleIds];
export type DifficultyName = (typeof DifficultyNames)[keyof typeof DifficultyNames];
export type DifficultyId = (typeof DifficultyIds)[keyof typeof DifficultyIds];

export const getDifficultyNameById = (id: DifficultyId): DifficultyName => {
	const difficultyMap: Record<DifficultyId, DifficultyName> = {
		1: 'Dislexia',
		2: 'TDAH (Déficit de Atenção)',
		3: 'Discalculia',
		4: 'Espectro Autista',
		5: 'Dificuldade de concentração',
	};
	return difficultyMap[id];
};

export const getDifficultyIdByName = (name: DifficultyName): DifficultyId => {
	const difficultyMap: Record<DifficultyName, DifficultyId> = {
		Dislexia: 1,
		'TDAH (Déficit de Atenção)': 2,
		Discalculia: 3,
		'Espectro Autista': 4,
		'Dificuldade de concentração': 5,
	};
	return difficultyMap[name];
};

export const getLearningStyleNameById = (id: LearningStyleId): LearningStyleName => {
	const learningStyleMap: Record<LearningStyleId, LearningStyleName> = {
		1: 'Vendo imagens e vídeos',
		2: 'Ouvindo explicações',
		3: 'Lendo textos resumidos',
		4: 'Praticando com jogos',
	};
	return learningStyleMap[id];
};

export const getLearningStyleIdByName = (name: LearningStyleName): LearningStyleId => {
	const learningStyleMap: Record<LearningStyleName, LearningStyleId> = {
		'Vendo imagens e vídeos': 1,
		'Ouvindo explicações': 2,
		'Lendo textos resumidos': 3,
		'Praticando com jogos': 4,
	};
	return learningStyleMap[name];
};
