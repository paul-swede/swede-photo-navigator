"use client";

import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import styles from "./TopBar.module.css";

export function TopBar() {
    const searchParams = useSearchParams();
    const { replace } = useRouter();

    const handleSearch = useDebouncedCallback((term: string) => {
        const params = new URLSearchParams(searchParams);
        if (term) {
            params.set('query', term);
        } else {
            params.delete('query');
        }
        replace(`/?${params.toString()}`);
    }, 300);

    return (
        <div className={styles.topbar}>
            <div className={styles.searchContainer}>
                <Search className={styles.searchIcon} size={20} />
                <input
                    className={styles.searchInput}
                    placeholder="Search by material, designer, location..."
                    defaultValue={searchParams.get('query')?.toString()}
                    onChange={(e) => handleSearch(e.target.value)}
                />
            </div>
        </div>
    );
}
