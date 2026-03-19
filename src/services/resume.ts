import { PublishResponse, Resume } from "../types/resume";
import api from "./api";

export const fetchResumes = async () => {
  const { data } = await api.get<Resume[]>("/resumes");
  return data;
};

export const fetchResume = async (id: string) => {
  const { data } = await api.get<Resume>(`/resumes/${id}`);
  return data;
};

export const createResume = async () => {
  const { data } = await api.post<Resume>("/resumes");
  return data;
};

export const updateResume = async (id: string, payload: Partial<Resume>) => {
  const { _id, createdAt, updatedAt, shareSlug, isPublic, ...safePayload } = payload;
  const { data } = await api.put<Resume>(`/resumes/${id}`, safePayload);
  return data;
};

export const deleteResume = async (id: string) => {
  await api.delete(`/resumes/${id}`);
};

export const duplicateResume = async (id: string) => {
  const { data } = await api.post<Resume>(`/resumes/${id}/duplicate`);
  return data;
};

export const publishResume = async (id: string) => {
  const { data } = await api.post<PublishResponse>(`/resumes/${id}/publish`);
  return data;
};

export const unpublishResume = async (id: string) => {
  await api.post(`/resumes/${id}/unpublish`);
};

export const fetchPublicResume = async (slug: string) => {
  const { data } = await api.get<Resume>(`/resumes/public/${slug}`);
  return data;
};
