import { ImageGrid } from "@/components/ImageGrid";
import { TopBar } from "@/components/TopBar";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";

export const dynamic = 'force-dynamic';

export default async function Home({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const query = typeof searchParams.query === 'string' ? searchParams.query : undefined;
  const category = typeof searchParams.category === 'string' ? searchParams.category : undefined;

  const where: Prisma.ImageWhereInput = {};

  if (query) {
    where.OR = [
      { name: { contains: query } },
      { tags: { some: { name: { contains: query } } } }
    ];
  }

  if (category) {
    where.tags = {
      some: { category: category }
    };
  }

  const images = await prisma.image.findMany({
    where,
    include: { tags: true },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
      <TopBar />
      <div className="container">
        {category && (
          <h1 style={{ padding: '24px 24px 0', fontSize: '24px', fontWeight: 600 }}>
            {category}
          </h1>
        )}
        <ImageGrid images={images} />
      </div>
    </div>
  );
}
