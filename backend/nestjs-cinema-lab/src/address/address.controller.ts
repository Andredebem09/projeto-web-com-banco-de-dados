import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';
import { AddressService } from './address.service';

@ApiTags('addresses')
@Controller('addresses')
export class AddressController {
    constructor(private readonly addressService: AddressService) { }

    @Post()
    @ApiOperation({ summary: 'Criar um endereço' })
    @ApiCreatedResponse({ description: 'Endereço criado com sucesso.' })
    create(@Body() createAddressDto: CreateAddressDto) {
        return this.addressService.create(createAddressDto);
    }

    @Get()
    @ApiOperation({ summary: 'Listar todos os endereços' })
    @ApiOkResponse({ description: 'Lista de endereços retornada com sucesso.' })
    findAll() {
        return this.addressService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Buscar endereço por ID' })
    @ApiOkResponse({ description: 'Endereço encontrado.' })
    findOne(@Param('id', new ParseUUIDPipe()) id: string) {
        return this.addressService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Atualizar endereço por ID' })
    @ApiOkResponse({ description: 'Endereço atualizado com sucesso.' })
    update(
        @Param('id', new ParseUUIDPipe()) id: string,
        @Body() updateAddressDto: UpdateAddressDto,
    ) {
        return this.addressService.update(id, updateAddressDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Remover endereço por ID' })
    @ApiOkResponse({ description: 'Endereço removido com sucesso.' })
    remove(@Param('id', new ParseUUIDPipe()) id: string) {
        return this.addressService.remove(id);
    }
}
