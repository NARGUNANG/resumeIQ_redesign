
import { analyzeResume } from "../services/resumeAnalyzer.js";
import express from "express";
import multer from "multer";
import { PDFParse } from "pdf-parse";

const router = express.Router();

// Store uploaded PDF temporarily in memory
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

// PDF upload and extraction API
router.post("/extract", upload.single("resume"), async (req, res) => {
    let parser;

    try {
        // Check whether a file was uploaded
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a PDF resume."
            });
        }

        // Validate PDF extension and MIME type
        if (
            !req.file.originalname.toLowerCase().endsWith(".pdf") ||
            req.file.mimetype !== "application/pdf"
        ) {
            return res.status(400).json({
                success: false,
                message: "Only PDF files are allowed."
            });
        }

        // Check PDF file signature
        if (req.file.buffer.subarray(0, 5).toString() !== "%PDF-") {
            return res.status(400).json({
                success: false,
                message: "Invalid PDF file."
            });
        }

        // Extract text from uploaded PDF
        parser = new PDFParse({
            data: req.file.buffer
        });

        const result = await parser.getText();

        if (!result.text || !result.text.trim()) {
            return res.status(400).json({
                success: false,
                message: "No readable text found in this PDF."
            });
        }

        // Send extracted text to frontend
        return res.status(200).json({
            success: true,
            message: "Resume uploaded and text extracted successfully.",
            totalPages: result.total,
            extractedText: result.text
        });

    } catch (error) {
        console.error("PDF processing failed:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to process this PDF. Please upload a valid PDF."
        });

    } finally {
        if (parser) {
            await parser.destroy();
        }
    }
});


// Complete resume analysis API
router.post("/analyze", upload.single("resume"), async (req, res) => {
    let parser;

    try {
        // 1. Validate uploaded resume
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a PDF resume."
            });
        }

        // 2. Validate job description
        const jobDescription = req.body.jobDescription;

        if (
            typeof jobDescription !== "string" ||
            !jobDescription.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide a job description."
            });
        }

        // 3. Validate PDF file
        if (
            !req.file.originalname.toLowerCase().endsWith(".pdf") ||
            req.file.mimetype !== "application/pdf" ||
            req.file.buffer.subarray(0, 5).toString() !== "%PDF-"
        ) {
            return res.status(400).json({
                success: false,
                message: "Please upload a valid PDF file."
            });
        }

        // 4. Extract resume text
        parser = new PDFParse({
            data: req.file.buffer
        });

        const pdfResult = await parser.getText();
        const resumeText = pdfResult.text;

        if (!resumeText || !resumeText.trim()) {
            return res.status(400).json({
                success: false,
                message: "No readable text found in this PDF."
            });
        }

        // 5. Analyze resume against job description
        const analysis = analyzeResume(
            resumeText,
            jobDescription
        );

        // 6. Return analysis
        return res.status(200).json({
            success: true,
            message: "Resume analysis completed successfully.",
            filename: req.file.originalname,
            totalPages: pdfResult.total,
            analysis
        });

    } catch (error) {
        console.error("Resume analysis failed:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to analyze the resume."
        });

    } finally {
        if (parser) {
            await parser.destroy();
        }
    }
});


export default router;
