"use client";

import { Home, Upload, Settings, Hash, MapPin, Users, Palette, Layers, PlusCircle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Sidebar.module.css";

const MENU_ITEMS = [
    { icon: Home, label: "Home", href: "/" },
    { icon: Upload, label: "Upload", href: "/upload" },
];

const CATEGORIES = [
    { icon: Layers, label: "Materials", type: "Material" },
    { icon: Users, label: "Designers", type: "Designer" },
    { icon: MapPin, label: "Locations", type: "Location" },
    { icon: Palette, label: "Styles", type: "Style" },
    { icon: Hash, label: "Features", type: "Feature" },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className={styles.sidebar}>
            <div className={styles.header}>
                <div className={styles.logo}>
                    <img
                        src="/assets/swede-wordmark.svg"
                        alt="Swede"
                        style={{ width: '85%', height: 'auto', display: 'block', margin: '0 auto' }}
                    />
                </div>
                <Link href="/upload" className={styles.uploadButton}>
                    <PlusCircle size={20} />
                    <span>New Shot</span>
                </Link>
            </div>

            <nav className={styles.nav}>
                <div className={styles.section}>
                    <h3 className={styles.sectionTitle}>Menu</h3>
                    {MENU_ITEMS.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link key={item.href} href={item.href} className={`${styles.item} ${isActive ? styles.active : ""}`}>
                                <item.icon size={20} />
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </div>

                <div className={styles.section}>
                    <h3 className={styles.sectionTitle}>Browse By</h3>
                    {CATEGORIES.map((cat) => (
                        <Link key={cat.type} href={`/?category=${cat.type}`} className={styles.item}>
                            <cat.icon size={20} />
                            <span>{cat.label}</span>
                        </Link>
                    ))}
                </div>
            </nav>

            <div className={styles.footer}>
                <div className={styles.user}>
                    <div className={styles.avatar}>PJ</div>
                    <div className={styles.userInfo}>
                        <span className={styles.userName}>pjenkins</span>
                        <span className={styles.userRole}>Admin</span>
                    </div>
                </div>
            </div>
        </aside>
    );
}
