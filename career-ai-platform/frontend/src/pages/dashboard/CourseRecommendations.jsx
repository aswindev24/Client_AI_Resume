import { useState, useEffect } from 'react';
import { getCourseRecommendations } from '../../api/careerApi';
import { getResumes } from '../../api/resumeApi';
import CourseCard from '../../components/CourseCard/CourseCard';
import Loader from '../../components/Loader/Loader';
import { BookOpen, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';

const CourseRecommendations = () => {
    const [resumes, setResumes] = useState([]);
    const [selectedResume, setSelectedResume] = useState('');
    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(false);
    const [fetchingResumes, setFetchingResumes] = useState(true);

    useEffect(() => {
        const fetchResumes = async () => {
            try {
                const { data } = await getResumes();
                setResumes(data);
                if (data.length > 0) setSelectedResume(data[0]._id);
            } catch (error) {
                console.error("Failed to load resumes");
            } finally {
                setFetchingResumes(false);
            }
        };
        fetchResumes();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedResume) return;

        setLoading(true);
        setAnalysis(null);
        try {
            const { data } = await getCourseRecommendations({ resumeId: selectedResume });
            setAnalysis(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (fetchingResumes) return <Loader />;

    return (
        <div className="max-w-7xl mx-auto mt-10 px-4 mb-20">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Career & Skill Analysis</h2>
            <p className="text-gray-600 mb-8">Select a resume to get a comprehensive analysis of your career path, gaps, and recommended learning.</p>

            {/* Selection Area */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
                <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-end">
                    <div className="flex-1 w-full">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Select Resume to Analyze</label>
                        <select
                            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-primary focus:border-primary"
                            value={selectedResume}
                            onChange={(e) => setSelectedResume(e.target.value)}
                            required
                        >
                            <option value="" disabled>-- Choose a Resume --</option>
                            {resumes.map(r => (
                                <option key={r._id} value={r._id}>{r.fileName} - {new Date(r.createdAt).toLocaleDateString()}</option>
                            ))}
                        </select>
                    </div>
                    <button
                        type="submit"
                        disabled={!selectedResume || loading}
                        className={`px-6 py-2 rounded-md font-medium text-white ${!selectedResume || loading ? 'bg-gray-400' : 'bg-primary hover:bg-indigo-700'}`}
                    >
                        {loading ? 'Analyzing...' : 'Generate Analysis'}
                    </button>
                </form>
            </div>

            {loading && <Loader />}

            {analysis && (
                <div className="space-y-8 animate-fade-in">
                    {/* Gap & Skills Analysis */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-400">
                            <div className="flex items-center gap-2 mb-3">
                                <AlertTriangle className="text-yellow-500" />
                                <h3 className="text-xl font-bold text-gray-800">Gap & Timeline Analysis</h3>
                            </div>
                            <p className="text-gray-700 leading-relaxed">{analysis.gapAnalysis}</p>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-400">
                            <div className="flex items-center gap-2 mb-3">
                                <CheckCircle className="text-blue-500" />
                                <h3 className="text-xl font-bold text-gray-800">Skills Assessment</h3>
                            </div>
                            <p className="text-gray-700 leading-relaxed">{analysis.skillsFeedback}</p>
                        </div>
                    </div>

                    {/* Future Career Paths */}
                    <div className="bg-gray-50 p-8 rounded-xl border border-gray-200">
                        <div className="flex items-center gap-3 mb-6">
                            <TrendingUp className="text-purple-600 w-8 h-8" />
                            <h3 className="text-2xl font-bold text-gray-900">Recommended Career Paths</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {analysis.careerPath?.map((path, idx) => (
                                <div key={idx} className="bg-white p-5 rounded-lg shadow border border-gray-100">
                                    <h4 className="text-lg font-bold text-purple-700 mb-2">{path.role}</h4>
                                    <p className="text-gray-600 text-sm">{path.advice}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Course Recommendations */}
                    <div>
                        <div className="flex items-center gap-3 mb-6">
                            <BookOpen className="text-green-600 w-8 h-8" />
                            <h3 className="text-2xl font-bold text-gray-900">Recommended Courses</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {analysis.recommendations?.map((course, index) => (
                                <CourseCard key={index} course={course} />
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CourseRecommendations;
