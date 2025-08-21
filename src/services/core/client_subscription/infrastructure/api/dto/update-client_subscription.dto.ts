import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class UpdateClientSubscriptionDto {
  @IsString()
  @IsOptional()
  clientId?: string;

  @IsString()
  @IsOptional()
  subscriptionPlanId?: string;

  @IsString()
  @IsOptional()
  startDate?: string;

  @IsString()
  @IsOptional()
  endDate?: string;

  @IsBoolean()
  @IsOptional()
  trial?: boolean;

  @IsString()
  @IsOptional()
  billingCycle?: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
