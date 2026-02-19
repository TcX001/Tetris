const STORAGE_KEY = 'tetris_scores';

export interface IScoreRequest {
    id?: number;
    projectName: string;
    score: number;
    name: string;
}

function loadScores(): IScoreRequest[] {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
        return [];
    }
}

function saveScores(scores: IScoreRequest[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
}

export const addAppScore = async ({ projectName, score, name }: IScoreRequest): Promise<IScoreRequest> => {
    const scores = loadScores();
    const newEntry: IScoreRequest = {
        id: Date.now(),
        projectName,
        score,
        name,
    };
    scores.push(newEntry);
    saveScores(scores);
    return newEntry;
};

export const getAllAppScores = async (projectName: string): Promise<IScoreRequest[]> => {
    return loadScores().filter((s) => s.projectName === projectName);
};

export const deleteAppScore = async (scoreID: number): Promise<void> => {
    const scores = loadScores().filter((s) => s.id !== scoreID);
    saveScores(scores);
};

export default {};
