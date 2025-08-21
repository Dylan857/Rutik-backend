import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { TenantContext } from '../tenants/tenant-context';

@Injectable()
export class TenantContextMiddleware implements NestMiddleware {
  async use(req: Request, res: Response, next: NextFunction) {
    const dataSource = req['tenantConnection'];

    if (!dataSource) {
      return next();
    }

    TenantContext.runWithDataSource(dataSource, () => {
      next();
    });
  }
}
