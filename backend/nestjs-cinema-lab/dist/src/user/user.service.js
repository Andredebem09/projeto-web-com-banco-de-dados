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
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
let UserService = class UserService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(data) {
        try {
            const user = await this.prisma.user.create({
                data,
                include: {
                    profile: true,
                    address: true,
                },
            });
            return this.sanitizeUser(user);
        }
        catch (error) {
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
    async findOne(id) {
        const user = await this.prisma.user.findUnique({
            where: { id },
            include: {
                profile: true,
                address: true,
            },
        });
        if (!user) {
            throw new common_1.NotFoundException(`Usuário ${id} não encontrado.`);
        }
        return this.sanitizeUser(user);
    }
    async update(id, data) {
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
        }
        catch (error) {
            this.handlePrismaError(error);
        }
    }
    async remove(id) {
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
    sanitizeUser(user) {
        const { password: _password, ...safeUser } = user;
        return safeUser;
    }
    handlePrismaError(error) {
        if (error instanceof client_1.Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2002') {
                throw new common_1.BadRequestException('Email já cadastrado ou campo único duplicado.');
            }
            if (error.code === 'P2003') {
                throw new common_1.BadRequestException('Referência inválida (profileId ou relacionamento inexistente).');
            }
        }
        throw error;
    }
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UserService);
//# sourceMappingURL=user.service.js.map