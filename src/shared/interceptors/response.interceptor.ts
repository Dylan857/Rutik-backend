import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { map, Observable } from 'rxjs';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((response) => {
        const httpResponse = context.switchToHttp().getResponse();
        const statusCode = response?.statusCode;
        const data = response?.data;

        let message = 'The request was successful.';
        if (statusCode === 201) message = 'The request was created successfully.';
        if (statusCode === 404) message = 'Resource not found.';

        httpResponse.status(statusCode)

        return {
          statusCode,
          message,
          data
        }
      })
    )
  }
}