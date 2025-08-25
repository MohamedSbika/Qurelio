import { Injectable } from '@nestjs/common';
import { CanActivate, ExecutionContext } from '@nestjs/common';
import { ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RoleGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) { }

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();

    // Récupérer les rôles requis depuis le décorateur @Roles
    const roles = this.reflector.get<string[]>('roles', context.getHandler());

    // Si aucun rôle n'est spécifié, on autorise l'accès
    if (!roles) {
      return true;
    }

    // L'utilisateur devrait être attaché à la requête par l'AuthGuard
    const user = request.user;

    console.log('🔍 Rôles requis:', roles);
    console.log('🔍 Rôle de l\'utilisateur:', user?.role);

    // Vérifier si l'utilisateur existe et a le rôle requis
    if (!user || !roles.includes(user.role)) {
      console.log('⛔ Accès refusé - Rôle insuffisant');
      throw new ForbiddenException('Insufficient permissions');
    }

    console.log('✅ Accès autorisé pour le rôle:', user.role);
    return true;
  }
}