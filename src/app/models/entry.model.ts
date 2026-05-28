export interface Entry {
    id: number;
    userId: number;
    username: string;
    entryDate: string;
    description: string;
    imageBase64?: string;
    imageType?: string;
    createdAt: Date;
}

export interface CreateEntryRequest {
    entryDate: string;
    description: string;
    imageBase64?: string;
    imageType?: string;
}