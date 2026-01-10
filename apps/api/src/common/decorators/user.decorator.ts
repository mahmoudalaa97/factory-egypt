import { createParamDecorator, ExecutionContext } from "@nestjs/common";

export interface RequestWithUser extends Request {
  user: any;
}

export const User = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<RequestWithUser>();
    if (!data) {
      return request.user;
    }
    return request.user?.[data];
  },
);
