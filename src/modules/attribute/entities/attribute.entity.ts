import { BaseEntity } from 'src/common/entitites/base.entity';
import { Column, Entity } from 'typeorm';
import { AttributeStatus } from '../attribute.enum';

@Entity()
export class Attribute extends BaseEntity {
  @Column()
  name: string;

  @Column({ unique: true })
  code: string;

  @Column({
    type: 'enum',
    enum: AttributeStatus,
    default: AttributeStatus.ACTIVE,
  })
  status: AttributeStatus;
}
