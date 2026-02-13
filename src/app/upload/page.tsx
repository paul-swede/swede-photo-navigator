"use client";

import { UploadCloud, CheckCircle, Loader2 } from "lucide-react";
import { useState, useCallback } from "react";
import styles from "./Upload.module.css";
import { useRouter } from "next/navigation";

export default function UploadPage() {
    const [dragActive, setDragActive] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [success, setSuccess] = useState(false);
    const router = useRouter();

    const handleDrag = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFiles(e.dataTransfer.files);
        }
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            handleFiles(e.target.files);
        }
    };

    const handleFiles = async (files: FileList) => {
        setUploading(true);
        const formData = new FormData();
        formData.append("file", files[0]);

        try {
            const res = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });
            if (res.ok) {
                setSuccess(true);
                setTimeout(() => {
                    router.push("/");
                }, 1500);
            } else {
                alert("Upload failed");
            }
        } catch (err) {
            console.error(err);
            alert("Upload error");
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h1 className={styles.title}>Upload Kitchen Shot</h1>
                <p className={styles.subtitle}>Drag and drop your high-res photos here.</p>

                <div
                    className={`${styles.dropzone} ${dragActive ? styles.active : ''}`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                >
                    <input type="file" className={styles.input} onChange={handleChange} accept="image/*" />

                    {success ? (
                        <div className={styles.status}>
                            <CheckCircle size={48} className={styles.successIcon} />
                            <span>Upload Complete!</span>
                        </div>
                    ) : uploading ? (
                        <div className={styles.status}>
                            <Loader2 size={48} className={styles.spinner} />
                            <span>Analyzing photo & tagging...</span>
                        </div>
                    ) : (
                        <div className={styles.content}>
                            <UploadCloud size={48} />
                            <span>Click or Drag to Upload</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
