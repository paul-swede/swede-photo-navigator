import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const { name, category } = await request.json();
        const id = params.id;

        if (!name || !category) {
            return NextResponse.json({ success: false, message: "Missing fields" }, { status: 400 });
        }

        // Connect or create tag
        const tag = await prisma.tag.upsert({
            where: {
                name_category: {
                    name,
                    category
                }
            },
            update: {},
            create: {
                name,
                category
            }
        });

        // Connect to image
        await prisma.image.update({
            where: { id },
            data: {
                tags: {
                    connect: { id: tag.id }
                }
            }
        });

        return NextResponse.json({ success: true, tag });
    } catch (error) {
        console.error("Add tag error:", error);
        return NextResponse.json({ success: false, message: "Failed to add tag" }, { status: 500 });
    }
}
