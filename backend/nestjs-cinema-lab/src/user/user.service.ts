import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
    constructor(private readonly prisma: PrismaService) { }

    async create(data: CreateUserDto) {
        try {
            const user = await this.prisma.user.create({
                data,
                include: {
                    profile: true,
                    address: true,
                },
            });

            return this.sanitizeUser(user);
        } catch (error) {
            this.handlePrismaError(error);
        }
    }

    async findAll() {
        const users = await this.prisma.user.findMany({
            include: {
                profile: true,
                address: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });

        return users.map((user) => this.sanitizeUser(user));
    }

    async findOne(id: string) {
        const user = await this.prisma.user.findUnique({
            where: { id },
            include: {
                profile: true,
                address: true,
            },
        });

        if (!user) {
            throw new NotFoundException(`Usuário ${id} não encontrado.`);
        }

        return this.sanitizeUser(user);
    }

    async update(id: string, data: UpdateUserDto) {
        await this.findOne(id);

        try {
            const user = await this.prisma.user.update({
                where: { id },
                data,
                include: {
                    profile: true,
                    address: true,
                },
            });

            return this.sanitizeUser(user);
        } catch (error) {
            this.handlePrismaError(error);
        }
    }

    async remove(id: string) {
        await this.findOne(id);

        const user = await this.prisma.user.delete({
            where: { id },
            include: {
                profile: true,
                address: true,
            },
        });

        return this.sanitizeUser(user);
    }

    private sanitizeUser<T extends { password: string }>(user: T): Omit<T, 'password'> {
        const { password: _password, ...safeUser } = user;
        return safeUser;
    }

    private handlePrismaError(error: unknown): never {
        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2002') {
                throw new BadRequestException('Email já cadastrado ou campo único duplicado.');
            }

            if (error.code === 'P2003') {
                throw new BadRequestException('Referência inválida (profileId ou relacionamento inexistente).');
            }
        }

        throw error;
    }
}
