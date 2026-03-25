"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddressService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
let AddressService = class AddressService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(data) {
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
        }
        catch (error) {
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
    async findOne(id) {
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
            throw new common_1.NotFoundException(`Endereço ${id} não encontrado.`);
        }
        return address;
    }
    async update(id, data) {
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
        }
        catch (error) {
            this.handlePrismaError(error);
        }
    }
    async remove(id) {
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
    handlePrismaError(error) {
        if (error instanceof client_1.Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2002') {
                throw new common_1.BadRequestException('Este usuário já possui um endereço cadastrado.');
            }
            if (error.code === 'P2003') {
                throw new common_1.BadRequestException('userId inválido.');
            }
        }
        throw error;
    }
};
exports.AddressService = AddressService;
exports.AddressService = AddressService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AddressService);
//# sourceMappingURL=address.service.js.map