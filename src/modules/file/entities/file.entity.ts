import { BaseEntity } from 'src/common/entitites/base.entity';
import { Column } from 'typeorm';
import { FileStatus } from '../file.enum';

export class File extends BaseEntity {
  @Column({ type: 'text' })
  name: string;

  @Column({ type: 'text' })
  url: string;

  @Column({ comment: 'The default 300 x 300', type: 'text', nullable: true })
  thumbnail: string;

  @Column()
  size: number;

  @Column()
  mimetype: string;

  @Column({ type: 'enum', enum: FileStatus, default: FileStatus.UNUSED })
  status: FileStatus;
}
