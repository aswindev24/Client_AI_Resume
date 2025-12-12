const BuildResume = () => {
    return (
        <div className="max-w-4xl mx-auto mt-10 px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Resume Builder</h2>
            <div className="bg-white p-10 rounded-lg shadow-md border border-gray-200">
                <p className="text-xl text-gray-600 mb-4">Coming Soon!</p>
                <p className="text-gray-500">We are working on a drag-and-drop resume builder to help you create professional resumes from scratch.</p>
                <button disabled className="mt-6 bg-gray-300 text-gray-500 px-6 py-2 rounded-md cursor-not-allowed">
                    Start Building
                </button>
            </div>
        </div>
    );
};

export default BuildResume;
