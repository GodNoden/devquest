// packages/frontend/src/app/components/TestLauncher.tsx
'use client';

import React from 'react';

const TestLauncher: React.FC = () => {
    const handleOpenVSCode = async () => {
        try {
            if (window.devquest) {
                // Intenta abrir VS Code en la carpeta actual (o una de prueba)
                await window.devquest.executeCommand('code .');
                alert('✅ VS Code debería haberse abierto.');
            } else {
                alert('⚠️ No se detecta el entorno de Electron. Ejecuta la app desde el launcher.');
            }
        } catch (error) {
            alert('❌ Error al abrir VS Code: ' + JSON.stringify(error));
        }
    };

    return (
        <div style={{ margin: '20px' }}>
            <h2>🧪 Prueba del Botón JUGAR</h2>
            <button
                onClick={handleOpenVSCode}
                style={{
                    padding: '15px 40px',
                    fontSize: '20px',
                    fontWeight: 'bold',
                    backgroundColor: '#4CAF50',
                    color: 'white',
                    border: 'none',
                    borderRadius: '10px',
                    cursor: 'pointer',
                }}
            >
                🚀 INICIAR PARTIDA (Prueba)
            </button>
            <p style={{ marginTop: '10px', color: '#888' }}>
                (Debe abrir VS Code en el directorio del proyecto)
            </p>
        </div>
    );
};

export default TestLauncher;