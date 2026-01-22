import { Injectable} from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { OpenAIService } from './openai.service';
import extractPdfText from 'pdf-extraction';

@Injectable()
export class ResumeService {
    constructor(
        private prisma: PrismaService,
        private openai: OpenAIService
    ) {}

    async analyzeResume(
        role: string,
        resumeText?: string,
        file?: Express.Multer.File,
        jobDescription?: string
    ) {

      if(file) {
        const parsed = await extractPdfText(file.buffer);
        resumeText = parsed.text;
      }
      
      // AI analyzing resume
      const aiResult = await this.openai.analyzer(
       role,
       resumeText ?? ''
      );

      //AI matching with Job Descreption
      const jobMatch = await this.openai.jobDescAnalyzer(
        resumeText,
        jobDescription
      );
      
      //Finding ATS Keywords matched to Job Descreption
      const atsKeywords = await this.openai.findATSKeywords(
        resumeText,
        jobDescription
      );
 
      const result = await this.prisma.resume.create({
      data: {
        role: role,
        resumeText: resumeText,
        atsScore: aiResult.atsScore,
        strengths: aiResult.strengths,
        weaknesses: aiResult.weaknesses,
        improvements: aiResult.improvements,
      }
      });

      return {
        result,
        matchScore: jobMatch.matchScore,
        matchedSkills: jobMatch.matchedSkills,
        missingKeywords: atsKeywords.missingKeywords,
        matchedKeywords: atsKeywords.matchedKeywords,
      }
    }
}
