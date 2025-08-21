import { IsNotEmpty, IsString } from 'class-validator';

export class CreateTypeIdentificationDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  abbreviation: string;
}
