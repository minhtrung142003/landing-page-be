import { BaseEntity } from 'src/common/entitites/base.entity';
import { Column, Entity } from 'typeorm';
import { ValueStatus } from '../value.enum';

@Entity()
export class Value extends BaseEntity {
  @Column()
  value: string;

  @Column({ unique: true })
  code: string;

  @Column({ nullable: true })
  image: string;

  @Column({ type: 'enum', enum: ValueStatus, default: ValueStatus.ACTIVE })
  status: ValueStatus;
}
