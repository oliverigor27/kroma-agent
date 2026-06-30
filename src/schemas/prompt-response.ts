export interface PromptResponse {
    result: {
        summary: string;

        issues: {
            type: string;
            message: string;
            line: number | null;
        }[];

        suggestions: {
            text: string;
            location: string;
        }[];
    };

    metrics: {
        model: string;
        promptTokens: number;
        generatedTokens: number;
        totalDuration: number;
    };
}