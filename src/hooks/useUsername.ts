const KEY = 'tetris_username';

export function getStoredUsername(): string {
    return localStorage.getItem(KEY) || '';
}

export function setStoredUsername(name: string): void {
    if (name) {
        localStorage.setItem(KEY, name);
    }
}

export function clearStoredUsername(): void {
    localStorage.removeItem(KEY);
}
