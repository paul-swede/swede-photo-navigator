"use client";

import { X, Plus, Tag as TagIcon, Loader2 } from "lucide-react";
import { Image as ImageType, Tag } from "@prisma/client";
import { useState, useEffect } from "react";
import NextImage from "next/image";
import styles from "./ImageModal.module.css";
import { useRouter } from "next/navigation";

type Props = {
    image: ImageType & { tags: Tag[] };
    onClose: () => void;
};

export function ImageModal({ image, onClose }: Props) {
    const [tags, setTags] = useState<Tag[]>(image.tags);
    const [newTag, setNewTag] = useState("");
    const [category, setCategory] = useState("Feature");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleAddTag = async () => {
        if (!newTag.trim()) return;
        setLoading(true);

        try {
            const res = await fetch(`/api/images/${image.id}/tags`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name: newTag, category }),
            });

            if (res.ok) {
                const data = await res.json();
                setTags(prev => [...prev, data.tag]);
                setNewTag("");
                router.refresh(); // Refresh server data
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <button className={styles.closeBtn} onClick={onClose}>
                    <X size={24} />
                </button>

                <div className={styles.layout}>
                    <div className={styles.imageSection}>
                        <div className={styles.imageWrapper}>
                            <NextImage
                                src={image.url}
                                alt={image.name || "Detail"}
                                fill
                                className={styles.img}
                                sizes="60vw"
                            />
                        </div>
                    </div>

                    <div className={styles.infoSection}>
                        <h2 className={styles.title}>{image.name}</h2>
                        <div className={styles.meta}>
                            <span>Uploaded: {new Date(image.createdAt).toLocaleDateString()}</span>
                        </div>

                        <div className={styles.tagsSection}>
                            <h3 className={styles.sectionTitle}>
                                <TagIcon size={16} /> Tags
                            </h3>
                            <div className={styles.tagsList}>
                                {tags.map(tag => (
                                    <span key={tag.id} className={styles.tag}>
                                        {tag.name}
                                        <span className={styles.tagCat}>({tag.category})</span>
                                    </span>
                                ))}
                            </div>

                            <div className={styles.addTag}>
                                <select
                                    className={styles.select}
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                >
                                    <option value="Material">Material</option>
                                    <option value="Designer">Designer</option>
                                    <option value="Location">Location</option>
                                    <option value="Style">Style</option>
                                    <option value="Feature">Feature</option>
                                </select>
                                <input
                                    className={styles.input}
                                    placeholder="Add new tag..."
                                    value={newTag}
                                    onChange={(e) => setNewTag(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleAddTag()}
                                />
                                <button className={styles.addBtn} onClick={handleAddTag} disabled={loading}>
                                    {loading ? <Loader2 size={16} className={styles.spin} /> : <Plus size={16} />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
