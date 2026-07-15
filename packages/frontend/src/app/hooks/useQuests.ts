// packages/frontend/src/app/hooks/useQuests.ts
'use client';

import { useState } from 'react';

interface Quest {
    id: string;
    title: string;
    description: string;
    dependencies: string[];
    estimatedMinutes: number;
    commands: string[];
    docs: string[];
}

interface QuestTree {
    projectName: string;
    tasks: Quest[];
}

export function useQuests() {
    const [questTree, setQuestTree] = useState<QuestTree | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const generateQuests = async (idea: string) => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch('/api/quests/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ idea }),
            });
            const data = await response.json();
            if (data.error) {
                setError(data.error);
            } else {
                setQuestTree(data);
            }
        } catch (err) {
            setError('Error al conectar con el servidor');
        } finally {
            setLoading(false);
        }
    };

    return { questTree, loading, error, generateQuests };
}