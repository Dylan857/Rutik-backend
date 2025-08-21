import { IsBoolean, IsNotEmpty, IsString } from "class-validator";

export class CreateClientSubscriptionDto {
    @IsString()
    @IsNotEmpty()
    clientId: string;
    
    @IsString()
    @IsNotEmpty()
    subscriptionPlanId: string;
    
    @IsString()
    @IsNotEmpty()
    startDate: string;
    
    @IsString()
    @IsNotEmpty()
    endDate: string;
    
    @IsBoolean()
    @IsNotEmpty()
    trial: boolean;

    @IsString()
    @IsNotEmpty()
    billingCycle: string;
}