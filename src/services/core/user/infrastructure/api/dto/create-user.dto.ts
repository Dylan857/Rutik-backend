import { Expose } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateUserDto {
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
  password: string;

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
  @Expose({ name: 'client_id' })
  clientId: string;

  @IsNumber()
  @IsNotEmpty()
  @Expose({ name: 'role_id' })
  roleId: number;

  mustChangePassword?: boolean;
}
