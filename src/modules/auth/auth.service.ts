import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { User } from '../user/user.entity'
import { UserRoleEnum } from '../../types'

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private users: Repository<User>,
    private jwt: JwtService,
  ) {}

  async register(email: string, password: string) {
    const exists = await this.users.findOne({ where: { email } })
    if (exists) throw new ConflictException('Email exists')
    const user = this.users.create({
      email,
      role: UserRoleEnum.USER,
      password_hash: await User.hashPassword(password),
    })
    await this.users.save(user)
    return this.sign(user)
  }

  async login(email: string, password: string) {
    const user = await this.users.findOne({ where: { email } })
    if (!user || !(await user.checkPassword(password))) throw new UnauthorizedException()
    return this.sign(user)
  }

  private sign(user: User) {
    const payload = { sub: user.id, role: user.role }
    return { access_token: this.jwt.sign(payload) }
  }
}
