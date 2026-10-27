import { PrismaClient } from "@prisma/client";
import { PROFESSIONS_DATA } from "../src/lib/professions-data";

const prisma = new PrismaClient();

async function main() {
  for (const prof of PROFESSIONS_DATA) {
    await prisma.profession.upsert({
      where: { id: prof.id },
      update: {
        title: prof.title,
        category: prof.category,
        description: prof.description,
      },
      create: {
        id: prof.id,
        title: prof.title,
        category: prof.category,
        description: prof.description,
      },
    });

    await prisma.skillEdge.deleteMany({ where: { professionId: prof.id } });
    await prisma.skillNode.deleteMany({ where: { professionId: prof.id } });

    for (const node of prof.nodes) {
      await prisma.skillNode.create({
        data: {
          id: node.id,
          professionId: prof.id,
          title: node.title,
          summary: node.summary,
          detailedDescription: node.detailedDescription,
          topicsJson: JSON.stringify(node.topics),
          difficulty: node.difficulty,
          stage: node.stage,
          estimatedHours: node.estimatedHours,
          category: node.category,
          resourcesJson: JSON.stringify(node.resources),
          keywordsJson: JSON.stringify(node.keywords),
        },
      });
    }

    for (const edge of prof.edges) {
      await prisma.skillEdge.create({
        data: {
          professionId: prof.id,
          source: edge.source,
          target: edge.target,
        },
      });
    }
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
