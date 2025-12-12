const Resume = require('../models/Resume');
const fs = require('fs');
const { extractTextFromPDF } = require('../services/pdfService');
const { parseResumeWithAI } = require('../services/aiService');
const { calculateATSScore } = require('../services/atsService');

// @desc    Upload and process resume
// @route   POST /api/resume/upload
// @access  Private
const uploadResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const filePath = req.file.path;

        // 1. Extract Text
        const extractedText = await extractTextFromPDF(filePath);

        // 2. Parse with AI
        const parsedData = await parseResumeWithAI(extractedText);

        // 3. ATS Score
        const atsResult = await calculateATSScore(parsedData);

        // 4. Save to DB
        const resume = await Resume.create({
            user: req.user._id,
            fileName: req.file.originalname,
            filePath: filePath,
            extractedText,
            // Map flat fields
            personalInfo: parsedData.personalInfo,
            summary: parsedData.summary,
            skills: parsedData.skills,
            experiences: parsedData.experiences,
            education: parsedData.education,
            projects: parsedData.projects,
            certifications: parsedData.certifications,

            atsScore: atsResult.atsScore || 0,
            atsFeedback: atsResult.atsFeedback || "No feedback generated",
        });
        res.status(201).json(resume);

    } catch (error) {
        console.error(error);
        // Cleanup file if error
        if (req.file && fs.existsSync(req.file.path)) {
            // fs.unlinkSync(req.file.path); // Optional: keep for debug
        }
        res.status(500).json({ message: 'Resume processing failed', error: error.message });
    }
};

// @desc    Get user resumes
// @route   GET /api/resume
// @access  Private
const getResumes = async (req, res) => {
    try {
        const resumes = await Resume.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.json(resumes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get specific resume
// @route   GET /api/resume/:id
// @access  Private
const getResumeById = async (req, res) => {
    try {
        const resume = await Resume.findById(req.params.id);

        if (resume && resume.user.equals(req.user._id)) {
            res.json(resume);
        } else {
            res.status(404).json({ message: 'Resume not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete resume
// @route   DELETE /api/resume/:id
// @access  Private
const deleteResume = async (req, res) => {
    try {
        const resume = await Resume.findById(req.params.id);

        if (!resume) {
            return res.status(404).json({ message: 'Resume not found' });
        }

        // Check user
        if (!resume.user.equals(req.user._id)) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        // Remove file from filesystem
        if (fs.existsSync(resume.filePath)) {
            fs.unlinkSync(resume.filePath);
        }

        await resume.deleteOne();

        res.json({ message: 'Resume removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { uploadResume, getResumes, getResumeById, deleteResume };
