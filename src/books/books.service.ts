import { Injectable, Inject, OnModuleInit } from '@nestjs/common';
import { Pool } from 'pg'; // or the appropriate database driver
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BooksService implements OnModuleInit {
  constructor(@Inject('DATABASE_POOL') private readonly db: Pool) {}

  async onModuleInit() {
    await this.db.query(`
      CREATE TABLE IF NOT EXISTS books (
        id SERIAL PRIMARY KEY,
        title TEXT NOT NULL,
        author TEXT NOT NULL,
        year INTEGER
      );
    `);
    console.log('Database Table "books" is ready!');
  }

  async create(createBookDto: CreateBookDto) {
    const { title, author, year } = createBookDto;
    const result = await this.db.query(
      'INSERT INTO books (title, author, year) VALUES ($1, $2, $3) RETURNING *',
      [title, author, year],
    );
    return result.rows[0];
  }

  async findAll() {
    const result = await this.db.query('SELECT * FROM books');
    return result.rows;
  }

  findOne(id: number) {
    return `This action returns a #${id} book`;
  }

  update(id: number, updateBookDto: UpdateBookDto) {
    return `This action updates a #${id} book`;
  }

  remove(id: number) {
    return `This action removes a #${id} book`;
  }
}