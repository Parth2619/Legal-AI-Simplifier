from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import uvicorn
import os
from typing import Dict, List
import json
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="Document Analysis API", version="1.0.0")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Simple mock analysis function without external AI services
def analyze_document_content(filename: str, content: bytes) -> Dict:
    """
    Simple document analysis without external AI services.
    Returns a mock analysis based on file type and basic content inspection.
    """
    file_extension = filename.lower().split('.')[-1] if '.' in filename else ''
    content_length = len(content)
    
    # Basic file type detection
    file_types = {
        'pdf': 'PDF Document',
        'doc': 'Word Document',
        'docx': 'Word Document',
        'txt': 'Text Document',
        'md': 'Markdown Document'
    }
    
    document_type = file_types.get(file_extension, 'Unknown Document')
    
    # Mock analysis result
    analysis_result = {
        "summary": f"This is a {document_type} ({filename}) with {content_length} bytes. "
                  f"The document appears to be a standard business document that requires "
                  f"careful review of its terms and conditions.",
        
        "keyClauses": [
            f"Document Type: {document_type}",
            f"File Size: {content_length} bytes",
            "Standard terms and conditions apply",
            "Review recommended for compliance",
            "Consider legal consultation if needed"
        ],
        
        "risks": [
            {
                "risk": "Incomplete Review",
                "severity": "Medium",
                "description": f"The {document_type} should be thoroughly reviewed by qualified personnel."
            },
            {
                "risk": "Compliance Requirements",
                "severity": "Low",
                "description": "Ensure document meets applicable regulatory requirements."
            },
            {
                "risk": "Data Accuracy",
                "severity": "Medium",
                "description": "Verify all information contained in the document is accurate and up-to-date."
            }
        ],
        
        "nextSteps": [
            "Conduct detailed document review",
            "Verify all terms and conditions",
            "Ensure compliance with applicable regulations",
            "Obtain necessary approvals if required",
            "Archive document according to retention policies"
        ]
    }
    
    return analysis_result

@app.get("/")
async def root():
    """Health check endpoint"""
    return {"message": "Document Analysis API is running", "status": "healthy"}

@app.get("/health")
async def health_check():
    """Detailed health check endpoint"""
    return {
        "status": "healthy",
        "service": "Document Analysis API",
        "version": "1.0.0",
        "dependencies": "FastAPI only - no external AI services"
    }

@app.post("/analyze")
async def analyze_document(file: UploadFile = File(...)):
    """
    Analyze an uploaded document and return structured results.
    This version uses FastAPI only without external AI services.
    """
    try:
        # Validate file
        if not file.filename:
            raise HTTPException(status_code=400, detail="No file provided")
        
        # Read file content
        content = await file.read()
        
        if len(content) == 0:
            raise HTTPException(status_code=400, detail="Empty file provided")
        
        logger.info(f"Analyzing document: {file.filename} ({len(content)} bytes)")
        
        # Perform analysis (mock implementation)
        analysis_result = analyze_document_content(file.filename, content)
        
        logger.info(f"Analysis completed for: {file.filename}")
        
        return JSONResponse(content=analysis_result)
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error analyzing document {file.filename}: {str(e)}")
        raise HTTPException(
            status_code=500, 
            detail=f"Error processing document: {str(e)}"
        )

@app.get("/analyze/history")
async def get_analysis_history():
    """
    Get analysis history (mock implementation).
    In a real application, this would fetch from a database.
    """
    return {
        "history": [
            {
                "id": "1",
                "filename": "sample_contract.pdf",
                "analyzed_at": "2025-09-21T10:00:00Z",
                "status": "completed"
            },
            {
                "id": "2", 
                "filename": "terms_of_service.docx",
                "analyzed_at": "2025-09-21T09:30:00Z",
                "status": "completed"
            }
        ]
    }

if __name__ == "__main__":
    # Get port from environment variable or default to 8000
    port = int(os.getenv("PORT", 8000))
    
    print(f"Starting Document Analysis API on port {port}")
    print("FastAPI-only implementation - no external AI services required")
    
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=port,
        reload=True,
        log_level="info"
    )
