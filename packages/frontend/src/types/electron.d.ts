// packages/frontend/src/types/electron.d.ts
export { };

declare global {
    interface Window {
        devquest: {
            executeCommand: (command: string) => Promise<{ stdout: string; stderr: string; }>;
            openPath: (filePath: string) => Promise<boolean>;
            openExternal: (url: string) => Promise<boolean>;
        };
    }
}