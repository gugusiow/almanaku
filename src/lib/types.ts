export type ReadingStatus = "to-read" | "reading" | "completed";

export type Book = {
    id: string;
    title: string;
    author: string;
    status: ReadingStatus;   
    dateFinished?: string;  // ? means optional property
    score?: number;
    spine: string;
    summary?: string;
    review?: string;
    tags?: string[];
};
