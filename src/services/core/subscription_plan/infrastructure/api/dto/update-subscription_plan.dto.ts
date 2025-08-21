import { IsBoolean, IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateSubscriptionPlanDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsNumber()
  price?: number;

  @IsOptional()
  @IsBoolean()
  includeWompy?: boolean;

  @IsOptional()
  @IsBoolean()
  includeQrPayment?: boolean;

  @IsOptional()
  @IsBoolean()
  realTimeUpdate?: boolean;

  @IsOptional()
  @IsNumber()
  maxCabins?: number;

  @IsOptional()
  @IsNumber()
  maxUsers?: number;

  @IsOptional()
  @IsBoolean()
  includeOcr?: boolean;
}
