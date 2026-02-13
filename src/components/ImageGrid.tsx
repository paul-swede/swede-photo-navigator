"use client";

import { Image as ImageType, Tag } from "@prisma/client";
import { Copy } from "lucide-react";
import NextImage from "next/image";
import styles from "./ImageGrid.module.css";
import { useState } from "react";
import { ImageModal } from "./ImageModal";

type Props = {
    images: (ImageType & { tags: Tag[] })[];
};

export function ImageGrid({ images }: Props) {
    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [selectedImage, setSelectedImage] = useState<(ImageType & { tags: Tag[] }) | null>(null);

    const copyUrl = (e: React.MouseEvent, id: string, url: string) => {
        e.stopPropagation();
        navigator.clipboard.writeText(window.location.origin + url);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    if (images.length === 0) {
        return (
            <div className={styles.empty}>
                <div className={styles.emptyText}>No images found</div>
            </div>
        );
    }

    return (
        <>
            <div className={styles.grid}>
                {images.map((image) => (
                    <div key={image.id} className={styles.card} onClick={() => setSelectedImage(image)}>
                        <div className={styles.imageWrapper}>
                            <div className={styles.aspectRatio}>
                                <NextImage
                                    src={image.url}
                                    alt={image.name || "Kitchen"}
                                    fill
                                    className={styles.img}
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                            </div>
                            <div className={styles.overlay}>
                                <button className={styles.actionBtn} onClick={(e) => copyUrl(e, image.id, image.url)}>
                                    <Copy size={16} />
                                    {copiedId === image.id ? "Copied" : "Copy URL"}
                                </button>
                            </div>
                        </div>
                        <div className={styles.info}>
                            <div className={styles.name}>{image.name}</div>
                            <div className={styles.tags}>
                                {image.tags.slice(0, 3).map(tag => (
                                    <span key={tag.id} className={styles.tag}>{tag.name}</span>
                                ))}
                                {image.tags.length > 3 && (
                                    <span className={styles.moreTags}>+{image.tags.length - 3}</span>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {selectedImage && (
                <ImageModal
                    image={selectedImage}
                    onClose={() => setSelectedImage(null)}
                />
            )}
        </>
    );
}
