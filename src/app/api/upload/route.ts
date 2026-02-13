import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { AutoTagger } from "@/lib/auto-tagger";
import { put } from "@vercel/blob";

export async function POST(request: NextRequest) {
    try {
        const data = await request.formData();
        const file: File | null = data.get("file") as unknown as File;

        if (!file) {
            return NextResponse.json({ success: false, message: "No file uploaded" }, { status: 400 });
        }

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Upload to Vercel Blob
        const blob = await put(file.name, file, {
            access: 'public',
        });

        // Auto-tagging
        const suggestedTags = await AutoTagger.generateTags(file.name, buffer);

        // Create Image Record with Tags
        const image = await prisma.image.create({
            data: {
                url: blob.url,
                filePath: blob.url, // Keeping filePath as URL for now or could be blob.pathname
                name: file.name,
                width: 0,
                height: 0,
                tags: {
                    connectOrCreate: suggestedTags.map(tag => ({
                        where: {
                            name_category: {
                                name: tag.name,
                                category: tag.category
                            }
                        },
                        create: {
                            name: tag.name,
                            category: tag.category
                        }
                    }))
                }
            },
            include: {
                tags: true
            }
        });

        return NextResponse.json({ success: true, image });
    } catch (error) {
        console.error("Upload error:", error);
        return NextResponse.json({ success: false, message: "Upload failed" }, { status: 500 });
    }
}
