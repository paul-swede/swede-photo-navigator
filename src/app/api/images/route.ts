import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get("query");
    const tags = searchParams.getAll("tag"); // e.g. ?tag=Walnut&tag=Modern

    try {
        const where: any = {};

        if (query) {
            where.OR = [
                { name: { contains: query } }, // removed mode: insensitive for sqlite? No, Prisma handles it usually, but sqlite support is limited unless specific collation.
                // Actually Prisma + SQLite supports insensitive contains.
                { tags: { some: { name: { contains: query } } } }
            ];
        }

        if (tags.length > 0) {
            where.AND = tags.map(tag => ({
                tags: { some: { name: tag } }
            }));
        }

        const images = await prisma.image.findMany({
            where,
            include: {
                tags: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        return NextResponse.json({ success: true, images });
    } catch (error) {
        console.error("Search error:", error);
        return NextResponse.json({ success: false, message: "Search failed" }, { status: 500 });
    }
}
