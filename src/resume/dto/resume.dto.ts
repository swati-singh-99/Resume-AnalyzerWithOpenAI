import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class AnalyzeResumeDto {
  @ApiProperty({example: 'Software Developer'})
  @IsString()
  role: string;

  @ApiProperty({example: `John Doe
  Software Engineer
  Experience: Backend Developer at XYZ (2021–2024)
  Built REST APIs using NestJS
  Skills: Node.js, TypeScript, PostgreSQL`})
  @IsOptional()
  @IsString()
  resumeText?: string;

  @ApiProperty({example: 'Looking for a Backend Developer with NestJS experience...'})
  @IsString()
  jobDescription?: string;
}
