import { Expose } from 'class-transformer';
import {
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateDriverDto {
  id: string;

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
  email: string;

  @IsString()
  @IsNotEmpty()
  phone: string;

  @IsString()
  @IsNotEmpty()
  @Expose({ name: 'type_identification_id' })
  typeIdentificationId: string;

  @IsString()
  @IsNotEmpty()
  @Expose({ name: 'document_number' })
  documentNumber: string;

  @IsString()
  @IsNotEmpty()
  @Expose({ name: 'license_category' })
  licenseCategory: string;

  @IsDateString()
  @IsNotEmpty()
  @Expose({ name: 'license_expiration' })
  licenseExpiration: string;

  @IsString()
  @IsNotEmpty()
  @Expose({ name: 'vehicle_id' })
  vehicleId: string;

  clientId: string;
}
