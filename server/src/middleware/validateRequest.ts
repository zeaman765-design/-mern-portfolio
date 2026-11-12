import { NextFunction, Request, Response } from 'express';
import { z } from 'zod';

type ValidationTarget = 'body' | 'params' | 'query';

export function validateRequest<T extends z.ZodType>(
  schema: T,
  target: ValidationTarget = 'body'
) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[target]);

    if (!result.success) {
      next(result.error);
      return;
    }

    if (target === 'body') {
      req.body = result.data;
    } else if (target === 'params') {
      req.params = result.data as Record<string, string>;
    } else {
      req.query = result.data as Record<string, string>;
    }

    next();
  };
}

