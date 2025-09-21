
import type { AnalysisResult } from '../types';

// The URL of your FastAPI backend.
// For local development, this will typically be http://127.0.0.1:8000
const API_BASE_URL = 'http://127.0.0.1:8000';

/**
 * Sends the document to the backend for analysis.
 * @param documentFile The File object to analyze.
 * @returns A promise that resolves with the structured AnalysisResult.
 */
export const analyzeDocument = async (documentFile: File): Promise<AnalysisResult> => {
  const formData = new FormData();
  formData.append('file', documentFile);

  try {
    const response = await fetch(`${API_BASE_URL}/analyze`, {
      method: 'POST',
      body: formData,
      // Note: Do not set 'Content-Type' header when using FormData with fetch,
      // the browser will automatically set it with the correct boundary.
    });

    if (!response.ok) {
      // Try to parse a JSON error response from the backend
      const errorData = await response.json().catch(() => null);
      const errorMessage = errorData?.detail || `The server returned an error: ${response.status} ${response.statusText}`;
      throw new Error(errorMessage);
    }

    const result = await response.json() as AnalysisResult;

    // Final validation to ensure the result is not empty
    if (!result.summary || !result.keyClauses || !result.risks || !result.nextSteps) {
        throw new Error("The AI returned an incomplete analysis. The response from the server was missing required fields.");
    }
    
    return result;

  } catch (error) {
    console.error("Backend API call failed:", error);
    if (error instanceof TypeError) { // This often indicates a network error
        throw new Error("Could not connect to the analysis service. Please ensure the backend server is running.");
    }
    // Re-throw the error message we constructed or caught
    throw error;
  }
};
