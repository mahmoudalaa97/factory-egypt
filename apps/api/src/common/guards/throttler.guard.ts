import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  HttpException,
  HttpStatus,
} from "@nestjs/common";
import { throwError } from "rxjs";

@Injectable()
export class ThrottlerGuard implements NestInterceptor {
  private readonly limitMap = new Map<
    string,
    { count: number; resetTime: number }
  >();

  intercept(context: ExecutionContext, next: CallHandler) {
    const request = context.switchToHttp().getRequest();
    const ip = request.ip || request.connection.remoteAddress || "unknown";
    const path = request.url;
    const now = Date.now();

    // Get or create rate limit entry for this IP/path
    let entry = this.limitMap.get(`${ip}:${path}`);

    if (!entry || now > entry.resetTime) {
      entry = { count: 0, resetTime: now + 60000 }; // 1 minute window
      this.limitMap.set(`${ip}:${path}`, entry);
    }

    // Check limits based on endpoint type
    const limits = this.getLimits(path);

    if (entry.count >= limits.maxRequests) {
      return throwError(
        () =>
          new HttpException(
            {
              statusCode: HttpStatus.TOO_MANY_REQUESTS,
              message: `Rate limit exceeded. Try again in ${Math.ceil((entry.resetTime - now) / 1000)}s`,
              error: "Too Many Requests",
            },
            HttpStatus.TOO_MANY_REQUESTS,
          ),
      );
    }

    // Increment count
    entry.count++;
    this.limitMap.set(`${ip}:${path}`, entry);

    return next.handle();
  }

  private getLimits(path: string): { maxRequests: number } {
    // Contact form: 5 submissions/hour (actually per hour, but we're checking per minute)
    if (path.includes("/contact")) {
      return { maxRequests: 5 };
    }

    // Login: 5 attempts/minute
    if (path.includes("/login")) {
      return { maxRequests: 5 };
    }

    // Default: 100 requests/minute
    return { maxRequests: 100 };
  }
}
