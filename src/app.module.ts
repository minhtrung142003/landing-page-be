import { Module } from '@nestjs/common';
import { UsersModule } from './modules/users/users.module';
import { ValueModule } from './modules/value/value.module';
import { ScheduleModule } from '@nestjs/schedule';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AttributeModule } from './modules/attribute/attribute.module';
import { FileModule } from './modules/file/file.module';
import { BannerModule } from './modules/banner/banner.module';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST ?? 'localhost',
      port: Number(process.env.DB_PORT ?? 3307),
      username: process.env.DB_USERNAME ?? 'docker',
      password: process.env.DB_PASSWORD ?? '123456',
      database: process.env.DB_NAME ?? 'mydatabase',
      synchronize: true, // just for development
      autoLoadEntities: true,
      timezone: 'Z',
    }),
    UsersModule,
    ValueModule,
    AttributeModule,
    FileModule,
    BannerModule,
  ],
})
export class AppModule {}
