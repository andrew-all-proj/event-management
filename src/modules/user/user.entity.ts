import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm'
import * as bcrypt from 'bcrypt'
import { UserRoleEnum } from '../../types'

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string

  @Column({ name: 'name' })
  name: string

  @Column({ name: 'email', unique: true })
  email: string

  @Column({ name: 'password_hash' })
  password_hash: string

  @Column({
    type: 'enum',
    enum: UserRoleEnum,
    default: UserRoleEnum.USER,
    name: 'role',
  })
  role: UserRoleEnum

  static async hashPassword(p: string) {
    return bcrypt.hash(p, 10)
  }

  async checkPassword(p: string) {
    return bcrypt.compare(p, this.password_hash)
  }
}
