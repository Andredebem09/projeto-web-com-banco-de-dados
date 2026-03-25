import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';
import { AddressService } from './address.service';
export declare class AddressController {
    private readonly addressService;
    constructor(addressService: AddressService);
    create(createAddressDto: CreateAddressDto): Promise<{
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
    findAll(): import("@prisma/client").Prisma.PrismaPromise<({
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
    update(id: string, updateAddressDto: UpdateAddressDto): Promise<{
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
}
