export type Pair = [string, string];

// Kept as their own form fields and written back into the specification and trade tables in their old place.
export const specials = { moq: ["trade", "Minimum order quantity"], packaging: ["trade", "Packaging"], shelfLife: ["specification", "Shelf life"] } as const;
