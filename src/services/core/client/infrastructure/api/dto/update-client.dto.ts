import { IsOptional, IsString } from "class-validator";

export class UpdateClientDto {
    @IsOptional()
    @IsString()
    name?: string;
    
    @IsOptional()
    @IsString()
    nit?: string;
    
    @IsOptional()
    @IsString()
    email?: string;
    
    @IsOptional()
    @IsString()
    phone?: string;
    
    @IsOptional()
    @IsString()
    logoUrl?: string;
}