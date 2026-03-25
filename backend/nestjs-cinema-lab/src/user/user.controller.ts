import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserService } from './user.service';

@ApiTags('users')
@Controller('users')
export class UserController {
    constructor(private readonly userService: UserService) { }

    @Post()
    @ApiOperation({ summary: 'Criar um usuário' })
    @ApiCreatedResponse({ description: 'Usuário criado com sucesso.' })
    create(@Body() createUserDto: CreateUserDto) {
        return this.userService.create(createUserDto);
    }

    @Get()
    @ApiOperation({ summary: 'Listar todos os usuários' })
    @ApiOkResponse({ description: 'Lista de usuários retornada com sucesso.' })
    findAll() {
        return this.userService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Buscar usuário por ID' })
    @ApiOkResponse({ description: 'Usuário encontrado.' })
    findOne(@Param('id', new ParseUUIDPipe()) id: string) {
        return this.userService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Atualizar usuário por ID' })
    @ApiOkResponse({ description: 'Usuário atualizado com sucesso.' })
    update(@Param('id', new ParseUUIDPipe()) id: string, @Body() updateUserDto: UpdateUserDto) {
        return this.userService.update(id, updateUserDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Remover usuário por ID' })
    @ApiOkResponse({ description: 'Usuário removido com sucesso.' })
    remove(@Param('id', new ParseUUIDPipe()) id: string) {
        return this.userService.remove(id);
    }
}
