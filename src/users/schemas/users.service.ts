import {
    Injectable,
    NotFoundException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import {
    User,
    UserDocument,
} from './schemas/user.schema';

@Injectable()
export class UsersService {
    constructor(
        @InjectModel(User.name)
        private readonly userModel: Model<UserDocument>,
    ) { }

    async create(userData: Partial<User>) {
        const user = new this.userModel(userData);

        return user.save();
    }

    async findByEmail(email: string) {
        return this.userModel
            .findOne({
                email: email.toLowerCase(),
            })
            .select('+password')
            .exec();
    }

    async findById(id: string) {
        const user = await this.userModel
            .findById(id)
            .select('-password')
            .exec();

        if (!user) {
            throw new NotFoundException(
                'User not found',
            );
        }

        return user;
    }
}