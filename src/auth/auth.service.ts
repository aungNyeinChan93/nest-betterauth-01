/* eslint-disable prettier/prettier */
import { Inject, Injectable } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from './auth-schema'

@Injectable()
export class AuthService {

    constructor(
        @Inject('DRIZZLE') private readonly db: NodePgDatabase<typeof schema>
    ) { }

    async register(registerDto: RegisterDto) {
        const user = await this.db.query.userTable.findMany();
        return { user, registerDto };
    }
}
