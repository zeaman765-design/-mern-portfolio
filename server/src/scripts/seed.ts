import { connectDatabase, disconnectDatabase, isDatabaseConfigured } from '../config/db';
import { DEFAULT_PROJECTS } from '../data/defaultProjects';
import { Project } from '../models/Project';

async function seedProjects(): Promise<void> {
  if (!isDatabaseConfigured()) {
    console.error(
      '[Seed] Cannot seed database: MONGODB_URI is missing or still uses placeholder values in server/.env.'
    );
    process.exit(1);
  }

  const connected = await connectDatabase();
  if (!connected) {
    console.error('[Seed] Failed to connect to MongoDB Atlas.');
    process.exit(1);
  }

  try {
    for (const project of DEFAULT_PROJECTS) {
      await Project.findOneAndUpdate(
        { slug: project.slug },
        { $set: project },
        { upsert: true, new: true, runValidators: true }
      );
    }

    console.log(
      `[Seed] Successfully seeded ${DEFAULT_PROJECTS.length} project(s): ${DEFAULT_PROJECTS.map((p) => `${p.title} (${p.status})`).join(', ')}`
    );
  } finally {
    await disconnectDatabase();
  }
}

void seedProjects();

