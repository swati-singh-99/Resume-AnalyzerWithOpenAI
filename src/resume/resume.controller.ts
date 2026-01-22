import { Controller, UseInterceptors, Post, Body, UploadedFile } from '@nestjs/common';
import { ResumeService } from './resume.service';
import { AnalyzeResumeDto } from './dto/resume.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import * as multer from 'multer';
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Resume-Analyzer')
@Controller('resume')
export class ResumeController {
    constructor(private resumeService: ResumeService) {}
    
    @Post('analyze')
    @ApiOperation({ summary: 'Analyze Resume with AI' })
    @ApiBody({ type: AnalyzeResumeDto })
    @ApiResponse({  status: 200, description: 'Resume Analyzing Successful!' }) 
    @UseInterceptors(FileInterceptor('resumeFile',  {
      storage: multer.memoryStorage(),
    }))
    async analyzeResume(
        @Body() dto: AnalyzeResumeDto,
        @UploadedFile() file?: Express.Multer.File
    ) {
        return this.resumeService.analyzeResume(
            dto.role,
            dto.resumeText ?? '',
            file,
            dto.jobDescription
        )
    }
}
