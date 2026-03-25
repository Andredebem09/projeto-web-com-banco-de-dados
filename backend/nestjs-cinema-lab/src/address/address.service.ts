import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';

@Injectable()
export class AddressService {
    constructor(private readonly prisma: PrismaService) { }

    async create(data: CreateAddressDto) {
        try {
            return await this.prisma.address.create({
                data,
                include: {
                    user: {
                        select: {
                            id: true,
                            email: true,
                            name: true,
                            profileId: true,
                            createdAt: true,
                            updatedAt: true,
                        },
                    },
                },
            });
        } catch (error) {
            this.handlePrismaError(error);
        }
    }

    findAll() {
        return this.prisma.address.findMany({
            include: {
                user: {
                    select: {
                        id: true,
                        email: true,
                        name: true,
                        profileId: true,
                        createdAt: true,
                        updatedAt: true,
                    },
                },
            },
            orderBy: {
                createdAt: 'desc',
            },
        });
    }

    async findOne(id: string) {
        const address = await this.prisma.address.findUnique({
            where: { id },
            include: {
                user: {
                    select: {
                        id: true,
                        email: true,
                        name: true,
                        profileId: true,
                        createdAt: true,
                        updatedAt: true,
                    },
                },
            },
        });

        if (!address) {
            throw new NotFoundException(`Endereço ${id} não encontrado.`);
        }

        return address;
    }

    async update(id: string, data: UpdateAddressDto) {
        await this.findOne(id);

        try {
            return await this.prisma.address.update({
                where: { id },
                data,
                include: {
                    user: {
                        select: {
                            id: true,
                            email: true,
                            name: true,
                            profileId: true,
                            createdAt: true,
                            updatedAt: true,
                        },
                    },
                },
            });
        } catch (error) {
            this.handlePrismaError(error);
        }
    }

    async remove(id: string) {
        await this.findOne(id);

        return this.prisma.address.delete({
            where: { id },
            include: {
                user: {
                    select: {
                        id: true,
                        email: true,
                        name: true,
                        profileId: true,
                        createdAt: true,
                        updatedAt: true,
                    },
                },
            },
        });
    }

    private handlePrismaError(error: unknown): never {
        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2002') {
                throw new BadRequestException('Este usuário já possui um endereço cadastrado.');
            }

            if (error.code === 'P2003') {
                throw new BadRequestException('userId inválido.');
            }
        }

        throw error;
    }
}
