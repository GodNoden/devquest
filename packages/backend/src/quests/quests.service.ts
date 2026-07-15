import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';

@Injectable()
export class QuestsService {
    private openai: OpenAI;

    constructor() {
        this.openai = new OpenAI({
            baseURL: 'https://dashscope-intl.aliyuncs.com/compatible-mode/v1',
            apiKey: process.env.QWEN_API_KEY || 'sk-pon-tu-key-aqui',
        });
    }

    async generateQuests(idea: string) {
        const prompt = `
Eres un arquitecto de software experto en dividir proyectos en micro-tareas de 25 minutos.
Dada la siguiente idea de proyecto, genera un árbol de tareas en formato JSON. Cada tarea debe tener:
- id: string único (ej: "task-1")
- title: descripción corta
- description: qué hacer exactamente
- dependencies: array de ids de tareas que deben completarse antes (vacío si es inicial)
- estimatedMinutes: 25
- commands: array de comandos opcionales para ejecutar al iniciar (ej: "code .", "docker-compose up -d")
- docs: array de URLs de documentación útil (puede estar vacío)

El JSON debe tener esta estructura exacta:
{
  "projectName": "nombre del proyecto",
  "tasks": [ ... ]
}

Devuelve SOLO el JSON, sin markdown ni texto adicional.

Idea: ${idea}
`;

        const response = await this.openai.chat.completions.create({
            model: 'qwen-plus',  // o 'qwen-turbo' para respuesta más rápida
            messages: [{ role: 'user', content: prompt }],
            temperature: 0.7,
            max_tokens: 2000,
        });

        const content = response.choices[0].message.content || '{}';

        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (!jsonMatch) throw new Error('La IA no devolvió un JSON válido');

        return JSON.parse(jsonMatch[0]);
    }
}