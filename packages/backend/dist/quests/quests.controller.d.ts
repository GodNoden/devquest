import { QuestsService } from './quests.service';
export declare class QuestsController {
    private readonly questsService;
    constructor(questsService: QuestsService);
    generate(idea: string): Promise<any>;
}
