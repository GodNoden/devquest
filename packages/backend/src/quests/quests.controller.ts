import { Controller, Post, Body } from '@nestjs/common';
import { QuestsService } from './quests.service';

@Controller('api/quests')
export class QuestsController {
    constructor(private readonly questsService: QuestsService) { }

    @Post('generate')
    async generate(@Body('idea') idea: string) {
        if (!idea) {
            return { error: 'Falta la idea del proyecto' };
        }
        try {
            const questTree = await this.questsService.generateQuests(idea);
            return questTree;
        } catch (error: any) {
            return { error: error.message || 'Error desconocido' };
        }
    }
}