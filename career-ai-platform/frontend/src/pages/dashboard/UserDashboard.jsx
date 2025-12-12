import { Link } from 'react-router-dom';
import { FileText, Award, MessageSquare } from 'lucide-react';

const UserDashboard = () => {
    return (
        <div className="max-w-6xl mx-auto mt-10 px-4">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Link to="/resume/upload" className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all border border-gray-100 flex flex-col items-center text-center group">
                    <div className="bg-indigo-100 p-4 rounded-full mb-4 group-hover:bg-indigo-200 transition-colors">
                        <FileText className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Resume Optimizer</h3>
                    <p className="text-gray-500">Upload your resume to get an ATS score and AI-powered feedback.</p>
                </Link>

                <Link to="/career/courses" className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all border border-gray-100 flex flex-col items-center text-center group">
                    <div className="bg-green-100 p-4 rounded-full mb-4 group-hover:bg-green-200 transition-colors">
                        <Award className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Skill Up with Courses</h3>
                    <p className="text-gray-500">Get personalized course recommendations based on your profile.</p>
                </Link>

                <Link to="/interview" className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all border border-gray-100 flex flex-col items-center text-center group">
                    <div className="bg-purple-100 p-4 rounded-full mb-4 group-hover:bg-purple-200 transition-colors">
                        <MessageSquare className="w-8 h-8 text-purple-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Mock Interview</h3>
                    <p className="text-gray-500">Practice with our AI interviewer to ace your next job interview.</p>
                </Link>
            </div>
        </div>
    );
};

export default UserDashboard;
