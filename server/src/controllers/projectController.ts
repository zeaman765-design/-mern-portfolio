import { NextFunction, Request, Response } from 'express';
import { isDatabaseConnected } from '../config/db';
import { DEFAULT_PROJECTS } from '../data/defaultProjects';
import { AppError } from '../middleware/errorHandler';
import { Project } from '../models/Project';

export async function getProjects(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (isDatabaseConnected()) {
      const projects = await Project.find().sort({ order: 1, createdAt: -1 }).lean();
      res.status(200).json({
        success: true,
        source: 'database',
        count: projects.length,
        data: projects,
      });
      return;
    }

    res.status(200).json({
      success: true,
      source: 'fallback',
      count: DEFAULT_PROJECTS.length,
      data: DEFAULT_PROJECTS,
    });
  } catch (error) {
    next(error);
  }
}

export async function getProjectBySlug(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const slug = String(req.params.slug);

    if (isDatabaseConnected()) {
      const project = await Project.findOne({ slug }).lean();
      if (!project) {
        throw new AppError(`Project '${slug}' not found`, 404);
      }

      res.status(200).json({
        success: true,
        source: 'database',
        data: project,
      });
      return;
    }

    const fallbackProject = DEFAULT_PROJECTS.find((p) => p.slug === slug);
    if (!fallbackProject) {
      throw new AppError(`Project '${slug}' not found`, 404);
    }

    res.status(200).json({
      success: true,
      source: 'fallback',
      data: fallbackProject,
    });
  } catch (error) {
    next(error);
  }
}

