// packages/frontend/src/app/page.tsx
'use client';

import React, { useState } from 'react';
import TechTree from './components/TechTree';
import { useQuests } from './hooks/useQuests';

export default function Home() {
  const [idea, setIdea] = useState('');
  const { questTree, loading, error, generateQuests } = useQuests();

  const handleGenerate = () => {
    if (idea.trim()) generateQuests(idea);
  };

  return (
    <main style={{ padding: '20px', minHeight: '100vh', backgroundColor: '#0a0a1a', color: 'white' }}>
      <h1 style={{ textAlign: 'center', color: '#00ff88', marginBottom: '20px' }}>⚔️ DevQuest</h1>

      {/* Input de idea */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '30px', justifyContent: 'center' }}>
        <input
          type="text"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="Describe tu proyecto (ej: Backend para guardar partidas)"
          style={{
            padding: '10px 15px',
            width: '400px',
            borderRadius: '8px',
            border: '1px solid #00ff88',
            backgroundColor: '#1a1a2e',
            color: 'white',
            fontSize: '16px',
          }}
          onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
        />
        <button
          onClick={handleGenerate}
          disabled={loading}
          style={{
            padding: '10px 20px',
            backgroundColor: loading ? '#555' : '#00ff88',
            color: '#0a0a1a',
            border: 'none',
            borderRadius: '8px',
            fontWeight: 'bold',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '16px',
          }}
        >
          {loading ? '⏳ Generando...' : '🚀 Generar Misiones'}
        </button>
      </div>

      {/* Mensajes de estado */}
      {error && <p style={{ color: '#ff4444', textAlign: 'center' }}>❌ {error}</p>}
      {loading && <p style={{ textAlign: 'center', color: '#00ff88' }}>La IA está dividiendo tu proyecto en micro-tareas...</p>}

      {/* Tech Tree */}
      {questTree && (
        <div>
          <h2 style={{ color: '#00ff88', marginBottom: '10px' }}>📋 {questTree.projectName}</h2>
          <TechTree questTree={questTree} />
        </div>
      )}
    </main>
  );
}