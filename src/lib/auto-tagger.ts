export type AutoTag = {
    name: string;
    category: string;
};

export class AutoTagger {
    static async generateTags(filename: string, buffer: Buffer): Promise<AutoTag[]> {
        // Simulate AI processing delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        const tags: AutoTag[] = [
            { name: 'Kitchen', category: 'Feature' },
            { name: 'Interior', category: 'General' },
        ];

        const lowerName = filename.toLowerCase();

        // Heuristic mocking
        if (lowerName.includes('walnut')) {
            tags.push({ name: 'Shinnoki Pure Walnut', category: 'Material' });
            tags.push({ name: 'Wood', category: 'Material' });
        }
        if (lowerName.includes('oak')) {
            tags.push({ name: 'White Oak', category: 'Material' });
        }
        if (lowerName.includes('marble')) {
            tags.push({ name: 'Carrara Marble', category: 'Material' });
            tags.push({ name: 'Stone Backsplash', category: 'Feature' });
        }
        if (lowerName.includes('island')) {
            tags.push({ name: 'Kitchen Island', category: 'Feature' });
        }
        if (lowerName.includes('fridge') || lowerName.includes('refrigerator')) {
            tags.push({ name: 'Integrated Fridge', category: 'Appliance' });
        }

        // Random mock tags for variety if no keywords found
        if (tags.length === 2) {
            tags.push({ name: 'Modern', category: 'Style' });
            tags.push({ name: 'Open Concept', category: 'Feature' });
        }

        return tags;
    }
}
