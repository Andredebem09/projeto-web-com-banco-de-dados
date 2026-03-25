import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsString, IsUUID, MaxLength, Min } from 'class-validator';

export class CreateAddressDto {
    @ApiProperty({ example: 'Av. Paulista' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(120)
    street: string;

    @ApiProperty({ example: 1000 })
    @IsInt()
    @Min(1)
    number: number;

    @ApiProperty({ example: 'São Paulo' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(120)
    city: string;

    @ApiProperty({ example: 'SP' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(2)
    state: string;

    @ApiProperty({ example: '01310-100' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(20)
    zipCode: string;

    @ApiProperty({ example: 'f2dc2d95-d2b7-4f7c-9813-a2ad66ee4fd0' })
    @IsUUID()
    userId: string;
}
