"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestsService = void 0;
const common_1 = require("@nestjs/common");
const openai_1 = __importDefault(require("openai"));
let QuestsService = class QuestsService {
    openai;
    constructor() {
        this.openai = new openai_1.default({
            baseURL: 'https://dashscope-intl.aliyuncs.com/compatible-mode/v1',
            apiKey: process.env.QWEN_API_KEY || 'sk-pon-tu-key-aqui',
        });
    }
    async generateQuests(idea) {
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
            model: 'qwen-plus',
            messages: [{ role: 'user', content: prompt }],
            temperature: 0.7,
            max_tokens: 2000,
        });
        const content = response.choices[0].message.content || '{}';
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (!jsonMatch)
            throw new Error('La IA no devolvió un JSON válido');
        return JSON.parse(jsonMatch[0]);
    }
};
exports.QuestsService = QuestsService;
exports.QuestsService = QuestsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], QuestsService);
//# sourceMappingURL=quests.service.js.map