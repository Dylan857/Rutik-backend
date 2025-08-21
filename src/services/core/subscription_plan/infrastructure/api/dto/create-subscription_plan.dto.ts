import { IsBoolean, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateSubscriptionPlanDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  @IsNumber()
  price: number;

  @IsNotEmpty()
  @IsBoolean()
  includeWompy: boolean;

  @IsNotEmpty()
  @IsBoolean()
  includeQrPayment: boolean;

  @IsNotEmpty()
  @IsBoolean()
  realTimeUpdate: boolean;

  @IsNotEmpty()
  @IsNumber()
  maxCabins: number;

  @IsNotEmpty()
  @IsNumber()
  maxUsers: number;

  @IsNotEmpty()
  @IsBoolean()
  includeOcr: boolean;
}
