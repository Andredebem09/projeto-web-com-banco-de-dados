import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class ProfileService {
    constructor(private readonly prisma: PrismaService) { }

    create(data: CreateProfileDto) {
        return this.prisma.profile.create({ data });
    }

    findAll() {
        return this.prisma.profile.findMany({
            include: {
                users: {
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
        const profile = await this.prisma.profile.findUnique({
            where: { id },
            include: {
                users: {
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

        if (!profile) {
            throw new NotFoundException(`Profile ${id} não encontrado.`);
        }

        return profile;
    }

    async update(id: string, data: UpdateProfileDto) {
        await this.findOne(id);

        return this.prisma.profile.update({
            where: { id },
            data,
        });
    }

    async remove(id: string) {
        await this.findOne(id);

        return this.prisma.profile.delete({
            where: { id },
        });
    }
}
