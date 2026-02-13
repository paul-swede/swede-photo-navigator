import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Tag } from "@prisma/client";

export async function GET() {
    try {
        const tags = await prisma.tag.findMany({
            orderBy: {
                category: 'asc'
            }
        });

        // Group by category for frontend
        const grouped = tags.reduce((acc: Record<string, Tag[]>, tag) => {
            if (!acc[tag.category]) acc[tag.category] = [];
            acc[tag.category].push(tag);
            return acc;
        }, {} as Record<string, Tag[]>);

        return NextResponse.json({ success: true, tags, grouped });
    } catch (error) {
        return NextResponse.json({ success: false, message: "Failed to fetch tags" }, { status: 500 });
    }
}
