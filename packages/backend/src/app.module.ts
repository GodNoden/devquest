import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { QuestsModule } from './quests/quests.module';

@Module({
  imports: [
    ConfigModule.forRoot(), // Carga variables de entorno
    QuestsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }