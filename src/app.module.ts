import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ResumeModule } from './resume/resume.module';
import { PrismaModule } from './common/prisma/prisma.module';

@Module({
  imports: [ResumeModule, PrismaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
