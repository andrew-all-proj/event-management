import { CanActivate, ExecutionContext, Injectable, ForbiddenException } from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { Request } from 'express'
import { ROLES_KEY } from './roles.decorator'
import { UserRoleEnum } from '../../types'

type RequestUser = { userId: string; role: UserRoleEnum }

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(ctx: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<UserRoleEnum[]>(ROLES_KEY, [
      ctx.getHandler(),
      ctx.getClass(),
    ])

    if (!requiredRoles || requiredRoles.length === 0) return true

    const req = ctx.switchToHttp().getRequest<Request & { user?: RequestUser }>()
    const user = req.user

    if (!user) {
      throw new ForbiddenException('No user in request')
    }
    if (!requiredRoles.includes(user.role)) {
      throw new ForbiddenException('Insufficient role')
    }
    return true
  }
}
