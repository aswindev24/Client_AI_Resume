import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getResumeById } from '../../api/resumeApi';
import ResumeScoreCard from '../../components/ResumeScoreCard/ResumeScoreCard';
import Loader from '../../components/Loader/Loader';

const ResumeATS = () => {
    const { id } = useParams();
    const [resume, setResume] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchResume = async () => {
            try {
                const { data } = await getResumeById(id);
                setResume(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchResume();
    }, [id]);

    if (loading) return <Loader />;
    if (!resume) return <div className="text-center mt-10">Resume not found</div>;

    return (
        <div className="max-w-5xl mx-auto mt-10 px-4">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Resume Analysis</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <ResumeScoreCard score={resume.atsScore} feedback={resume.atsFeedback} />

                    <div className="mt-8 bg-white p-6 rounded-lg shadow-md border border-gray-200">
                        <h3 className="text-xl font-bold mb-4">Extracted Details</h3>
                        <div className="space-y-2">
                            <p><span className="font-semibold">Name:</span> {resume.personalInfo?.fullName}</p>
                            <p><span className="font-semibold">Email:</span> {resume.personalInfo?.email}</p>
                            <p><span className="font-semibold">Skills:</span> {resume.skills?.join(', ')}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 h-fit">
                    <h3 className="text-xl font-bold mb-4">JSON Output</h3>
                    <pre className="text-xs bg-gray-800 text-green-400 p-4 rounded overflow-auto max-h-[500px]">
                        {JSON.stringify(resume.parsedData, null, 2)}
                    </pre>
                </div>
            </div>
        </div>
    );
};

export default ResumeATS;
