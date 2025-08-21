import { Expose } from "class-transformer";
import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateStudentsDto {
  @IsString()
  @IsNotEmpty()
  @Expose({ name: 'first_name' })
  firstName: string;

  @IsString()
  @IsOptional()
  @Expose({ name: 'middle_name' })
  middleName?: string;

  @IsString()
  @IsNotEmpty()
  @Expose({ name: 'last_name' })
  lastName: string;

  @IsString()
  @IsOptional()
  @Expose({ name: 'second_last_name' })
  secondLastName: string;

  @IsString()
  @IsNotEmpty()
  neighborhood: string;

  @IsString()
  @IsNotEmpty()
  address: string;

  @IsString()
  @IsNotEmpty()
  @Expose({ name: 'school_id' })
  schoolId: string;

  @IsString()
  @IsNotEmpty()
  @Expose({ name: 'attendant_id' })
  attendantId: string;

  latitude: number;
  longitude: number;
}
