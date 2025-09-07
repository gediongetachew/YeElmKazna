import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { match } from "assert";
import { Roles } from "src/Decorators/roles.decorator";

@Injectable()
export class RolesGuard2 implements CanActivate {
    constructor( private reflector: Reflector ){}

    canActivate( context : ExecutionContext) {
        const roles = this.reflector.get(Roles, context.getHandler());
        if(!roles){
            return true;
        }
        const request = context.switchToHttp().getRequest();
        const user = request.user
        return matchRoles(roles, user.roles);
    }
 
}

  function matchRoles(requiredRoles: string[], userRoles: string[]): boolean {
     return requiredRoles.some((role)=> userRoles.includes(role))
   }