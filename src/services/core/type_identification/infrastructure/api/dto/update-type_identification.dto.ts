import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class UpdateTypeIdentificationDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
