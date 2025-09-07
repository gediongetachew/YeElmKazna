import { Injectable, ExecutionContext, CanActivate } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { Observable } from "rxjs";
import { Roles } from "src/Decorators/roles.decorator";

@Injectable()
export class RolesGurd implements CanActivate {
    constructor(private reflector : Reflector){}

    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        const roles = this.reflector.get(Roles, context.getHandler())

        if(!roles) {
            return true;
        }
        const request = context.switchToHttp().getRequest()
        const user = request.user

        return matchRoles(roles, user.roles);
    }
}


 function matchRoles(requiredRoles: string[] , userRoles: string[]): boolean {
     return requiredRoles.some((role) => userRoles.includes(role))
}