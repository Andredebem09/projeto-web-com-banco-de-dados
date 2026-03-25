import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';
export declare class AddressService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(data: CreateAddressDto): Promise<{
        user: {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            email: string;
            profileId: string;
        };
    } & {
        number: number;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        street: string;
        city: string;
        state: string;
        zipCode: string;
        userId: string;
    }>;
    findAll(): Prisma.PrismaPromise<({
        user: {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            email: string;
            profileId: string;
        };
    } & {
        number: number;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        street: string;
        city: string;
        state: string;
        zipCode: string;
        userId: string;
    })[]>;
    findOne(id: string): Promise<{
        user: {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            email: string;
            profileId: string;
        };
    } & {
        number: number;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        street: string;
        city: string;
        state: string;
        zipCode: string;
        userId: string;
    }>;
    update(id: string, data: UpdateAddressDto): Promise<{
        user: {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            email: string;
            profileId: string;
        };
    } & {
        number: number;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        street: string;
        city: string;
        state: string;
        zipCode: string;
        userId: string;
    }>;
    remove(id: string): Promise<{
        user: {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            email: string;
            profileId: string;
        };
    } & {
        number: number;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        street: string;
        city: string;
        state: string;
        zipCode: string;
        userId: string;
    }>;
    private handlePrismaError;
}
