import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { uploadResume } from '../../api/resumeApi';
import Loader from '../../components/Loader/Loader';
import { UploadCloud } from 'lucide-react';

const UploadResume = () => {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) return;

        setLoading(true);
        const formData = new FormData();
        formData.append('resume', file);

        try {
            const { data } = await uploadResume(formData);
            navigate(`/resume/${data._id}`);
        } catch (err) {
            setError('Failed to upload resume. Please try again.');
            setLoading(false);
        }
    };

    if (loading) return <Loader />;

    return (
        <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Upload Your Resume</h2>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-10 flex flex-col items-center justify-center">
                <UploadCloud className="w-16 h-16 text-gray-400 mb-4" />
                <p className="mb-4 text-gray-500">Select a PDF file to upload</p>
                <input
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                    className="mb-4 text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-indigo-700"
                />
                <button
                    onClick={handleSubmit}
                    disabled={!file}
                    className={`px-6 py-2 rounded-md text-white font-medium ${file ? 'bg-primary hover:bg-indigo-700' : 'bg-gray-400 cursor-not-allowed'
                        }`}
                >
                    Analyze Resume
                </button>
                {error && <p className="mt-4 text-red-500">{error}</p>}
            </div>
        </div>
    );
};

export default UploadResume;
