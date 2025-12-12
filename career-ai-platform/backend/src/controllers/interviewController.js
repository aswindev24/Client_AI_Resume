const grokClient = require('../config/grokClient');
const Interview = require('../models/Interview');

// @desc    Start/Continue Mock Interview
// @route   POST /api/interview/chat
// @access  Private
const chatInterview = async (req, res) => {
    const { message, jobDescription, interviewId } = req.body;
    const userId = req.user._id;

    try {
        let interview;
        let history = [];

        // Check if continuing an existing interview or starting new
        if (interviewId) {
            interview = await Interview.findOne({ _id: interviewId, user: userId });
            if (!interview) return res.status(404).json({ message: 'Interview not found' });
            history = interview.conversation;
        } else {
            // Create new interview session
            interview = await Interview.create({
                user: userId,
                jobDescription,
                conversation: [
                    {
                        role: 'system',
                        content: `You are an expert technical interviewer. The user is applying for a job with this description: "${jobDescription}". 
                Conduct a professional interview. Ask one question at a time. Evaluate their answers briefly before moving to the next question.
                Be encouraging but rigorous.`
                    }
                ]
            });
            history = interview.conversation;
        }

        // Add user message to history
        if (message) {
            history.push({ role: 'user', content: message });
        }

        // Prepare messages for AI (map to format expected by Groq/OpenAI)
        const aiMessages = history.map(msg => ({
            role: msg.role,
            content: msg.content
        }));

        // Get AI response
        const chatCompletion = await grokClient.chat.completions.create({
            messages: aiMessages,
            model: 'llama-3.1-8b-instant',
        });

        const aiResponse = chatCompletion.choices[0]?.message?.content;

        // Save AI response
        history.push({ role: 'assistant', content: aiResponse });

        interview.conversation = history;
        await interview.save();

        res.json({
            interviewId: interview._id,
            message: aiResponse,
            history: history
        });

    } catch (error) {
        console.error("Interview Error:", error);
        res.status(500).json({ message: 'Interview processing failed' });
    }
};

// @desc    Get interview history
// @route   GET /api/interview/:id
// @access  Private
const getInterview = async (req, res) => {
    try {
        const interview = await Interview.findById(req.params.id);
        if (interview && interview.user.equals(req.user._id)) {
            res.json(interview);
        } else {
            res.status(404).json({ message: 'Not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = { chatInterview, getInterview };
