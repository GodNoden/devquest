// packages/frontend/src/app/components/TechTree.tsx
'use client';

import React, { useMemo } from 'react';
import ReactFlow, {
    Node,
    Edge,
    Background,
    Controls,
    MiniMap,
} from 'reactflow';
import 'reactflow/dist/style.css';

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

interface TechTreeProps {
    questTree: QuestTree;
}

// Componente personalizado para cada nodo
const QuestNode: React.FC<{ data: { label: string; description: string; time: number; }; }> = ({ data }) => (
    <div
        style={{
            padding: '10px 15px',
            background: 'linear-gradient(135deg, #1a1a2e, #16213e)',
            border: '2px solid #0f3460',
            borderRadius: '8px',
            color: 'white',
            minWidth: '180px',
            textAlign: 'center',
            boxShadow: '0 4px 15px rgba(0, 255, 136, 0.2)',
        }}
    >
        <strong style={{ display: 'block', marginBottom: '5px' }}>{data.label}</strong>
        <small style={{ color: '#a0a0a0' }}>{data.description.substring(0, 60)}...</small>
        <div style={{ marginTop: '5px', fontSize: '12px', color: '#00ff88' }}>⏱ {data.time} min</div>
    </div>
);

const nodeTypes = { questNode: QuestNode };

const TechTree: React.FC<TechTreeProps> = ({ questTree }) => {
    // Convertir tareas a nodos y aristas de React Flow
    const { nodes, edges } = useMemo(() => {
        const taskMap = new Map(questTree.tasks.map((t) => [t.id, t]));

        const nodes: Node[] = questTree.tasks.map((task, index) => ({
            id: task.id,
            type: 'questNode',
            position: {
                // Layout simple: dependencias a la izquierda, tareas independientes al centro
                x: task.dependencies.length * 250,
                y: index * 120,
            },
            data: {
                label: task.title,
                description: task.description,
                time: task.estimatedMinutes,
            },
        }));

        const edges: Edge[] = [];
        questTree.tasks.forEach((task) => {
            task.dependencies.forEach((depId) => {
                if (taskMap.has(depId)) {
                    edges.push({
                        id: `${depId}->${task.id}`,
                        source: depId,
                        target: task.id,
                        animated: true,
                        style: { stroke: '#00ff88', strokeWidth: 2 },
                    });
                }
            });
        });

        return { nodes, edges };
    }, [questTree]);

    return (
        <div style={{ width: '100%', height: '500px', border: '1px solid #333', borderRadius: '10px' }}>
            <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} fitView>
                <Background color="#1a1a2e" gap={16} />
                <Controls />
                <MiniMap
                    nodeColor="#0f3460"
                    maskColor="rgba(0,0,0,0.7)"
                    style={{ backgroundColor: '#1a1a2e' }}
                />
            </ReactFlow>
        </div>
    );
};

export default TechTree;