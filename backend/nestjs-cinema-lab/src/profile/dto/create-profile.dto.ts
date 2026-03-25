import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateProfileDto {
    @ApiProperty({ example: 'ADMIN' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    name: string;
}
