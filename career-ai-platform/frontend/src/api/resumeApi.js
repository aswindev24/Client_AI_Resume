import axiosClient from './axiosClient';

export const uploadResume = (formData) => {
    return axiosClient.post('/resume/upload', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
};

export const getResumes = () => {
    return axiosClient.get('/resume');
};

export const getResumeById = (id) => {
    return axiosClient.get(`/resume/${id}`);
};

export const deleteResume = (id) => {
    return axiosClient.delete(`/resume/${id}`);
};
