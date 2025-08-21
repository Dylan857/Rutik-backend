import { Expose } from 'class-transformer';
import { IsArray, IsNotEmpty, IsString } from 'class-validator';

export class AssignDriverToSchoolDto {
  @IsString()
  @IsNotEmpty()
  @Expose({ name: 'driver_id' })
  driverId: string;

  @IsNotEmpty({ each: true })
  @IsArray()
  @Expose({ name: 'school_ids' })
  @IsString({ each: true })
  schoolIds: string[];
}
