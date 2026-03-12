import { Module, Global } from '@nestjs/common';
import { Pool } from 'pg';

@Global() // This makes the "Database Box" available to the whole house
@Module({
  providers: [
    {
      provide: 'DATABASE_POOL', // This is a "Nickname" for our connection
      useValue: new Pool({
        user: 'user123',
        host: 'localhost',
        database: 'bookshelf',
        password: 'password123',
        port: 5432,
      }),
    },
  ],
  exports: ['DATABASE_POOL'], // This allows other boxes to use the "Nickname"
})
export class DatabaseModule {}