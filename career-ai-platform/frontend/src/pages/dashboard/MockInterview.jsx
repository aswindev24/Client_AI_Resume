import InterviewChat from '../../components/InterviewChat/InterviewChat';

const MockInterview = () => {
    return (
        <div className="max-w-4xl mx-auto mt-10 px-4">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">AI Mock Interview</h2>
            <p className="mb-8 text-gray-600">Simulate a real interview experience. Provide a job description, and our AI will conduct a technical interview tailored to the role.</p>

            <InterviewChat />
        </div>
    );
};

export default MockInterview;
