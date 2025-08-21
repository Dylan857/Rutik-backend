import { Expose } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateClientDatabaseConnectionDto {
  @IsString()
  @IsNotEmpty()
  @Expose({ name: 'client_id' })
  clientId: string;

  @IsString()
  @IsNotEmpty()
  @Expose({ name: 'db_name' })
  dbName: string;

  @IsString()
  @IsNotEmpty()
  @Expose({ name: 'db_user' })
  dbUser: string;

  @IsNumber()
  @IsNotEmpty()
  @Expose({ name: 'db_port' })
  dbPort: number;

  @IsString()
  @IsNotEmpty()
  @Expose({ name: 'db_host' })
  dbHost: string;

  @IsString()
  @IsNotEmpty()
  @Expose({ name: 'db_password' })
  dbPassword: string;
}
