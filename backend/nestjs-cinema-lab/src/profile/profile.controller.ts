import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ProfileService } from './profile.service';

@ApiTags('profiles')
@Controller('profiles')
export class ProfileController {
    constructor(private readonly profileService: ProfileService) { }

    @Post()
    @ApiOperation({ summary: 'Criar um perfil' })
    @ApiCreatedResponse({ description: 'Perfil criado com sucesso.' })
    create(@Body() createProfileDto: CreateProfileDto) {
        return this.profileService.create(createProfileDto);
    }

    @Get()
    @ApiOperation({ summary: 'Listar todos os perfis' })
    @ApiOkResponse({ description: 'Lista de perfis retornada com sucesso.' })
    findAll() {
        return this.profileService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Buscar perfil por ID' })
    @ApiOkResponse({ description: 'Perfil encontrado.' })
    findOne(@Param('id', new ParseUUIDPipe()) id: string) {
        return this.profileService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Atualizar perfil por ID' })
    @ApiOkResponse({ description: 'Perfil atualizado com sucesso.' })
    update(
        @Param('id', new ParseUUIDPipe()) id: string,
        @Body() updateProfileDto: UpdateProfileDto,
    ) {
        return this.profileService.update(id, updateProfileDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Remover perfil por ID' })
    @ApiOkResponse({ description: 'Perfil removido com sucesso.' })
    remove(@Param('id', new ParseUUIDPipe()) id: string) {
        return this.profileService.remove(id);
    }
}
