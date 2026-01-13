import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { instanceToPlain, plainToInstance } from 'class-transformer';
import { UserDto } from '../dto/user.dto';
import { User } from '@prisma/client';

@Injectable()
export class ExcludePasswordInterceptor implements NestInterceptor {
  intercept(
    context: ExecutionContext,
    next: CallHandler<User | User[]>,
  ): Observable<Partial<UserDto> | Partial<UserDto>[]> {
    return next.handle().pipe(
      map((data: User | User[]) => {
        if (Array.isArray(data)) {
          return data.map((item) =>
            instanceToPlain(plainToInstance(UserDto, item)),
          ) as Partial<UserDto>[];
        } else if (typeof data === 'object' && data !== null) {
          return instanceToPlain(
            plainToInstance(UserDto, data),
          ) as Partial<UserDto>;
        }
        return data as Partial<UserDto> | Partial<UserDto>[];
      }),
    );
  }
}
