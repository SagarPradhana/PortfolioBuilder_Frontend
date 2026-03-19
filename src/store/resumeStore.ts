import { create } from "zustand";
import {
  createResume as createResumeRequest,
  deleteResume as deleteResumeRequest,
  duplicateResume as duplicateResumeRequest,
  fetchResume,
  fetchResumes,
  publishResume as publishResumeRequest,
  unpublishResume as unpublishResumeRequest,
  updateResume as updateResumeRequest
} from "../services/resume";
import { Resume, ResumeSectionKey } from "../types/resume";

interface ResumeState {
  resumes: Resume[];
  currentResume: Resume | null;
  loading: boolean;
  saving: boolean;
  shareUrl: string | null;
  fetchAll: () => Promise<void>;
  createNew: () => Promise<Resume>;
  selectResume: (id: string) => Promise<void>;
  patchResume: (payload: Partial<Resume>) => void;
  reorderSections: (startIndex: number, endIndex: number) => void;
  saveCurrent: () => Promise<void>;
  deleteResume: (id: string) => Promise<void>;
  duplicateResume: (id: string) => Promise<Resume>;
  publishResume: (id: string) => Promise<void>;
  unpublishResume: (id: string) => Promise<void>;
}

export const useResumeStore = create<ResumeState>((set, get) => ({
  resumes: [],
  currentResume: null,
  loading: false,
  saving: false,
  shareUrl: null,
  fetchAll: async () => {
    set({ loading: true });
    try {
      const resumes = await fetchResumes();
      set({ resumes });
    } finally {
      set({ loading: false });
    }
  },
  createNew: async () => {
    const resume = await createResumeRequest();
    set((state) => ({
      resumes: [resume, ...state.resumes],
      currentResume: resume
    }));
    return resume;
  },
  selectResume: async (id) => {
    set({ loading: true });
    try {
      const resume = await fetchResume(id);
      set({ currentResume: resume });
    } finally {
      set({ loading: false });
    }
  },
  patchResume: (payload) => {
    set((state) => ({
      currentResume: state.currentResume ? { ...state.currentResume, ...payload } : null
    }));
  },
  reorderSections: (startIndex, endIndex) => {
    const current = get().currentResume;
    if (!current) {
      return;
    }

    const nextOrder = [...current.sectionOrder];
    const [moved] = nextOrder.splice(startIndex, 1);
    nextOrder.splice(endIndex, 0, moved as ResumeSectionKey);
    set({ currentResume: { ...current, sectionOrder: nextOrder } });
  },
  saveCurrent: async () => {
    const current = get().currentResume;
    if (!current) {
      return;
    }

    set({ saving: true });
    try {
      const updated = await updateResumeRequest(current._id, current);
      set((state) => ({
        currentResume: updated,
        resumes: state.resumes.map((resume) => (resume._id === updated._id ? updated : resume))
      }));
    } finally {
      set({ saving: false });
    }
  },
  deleteResume: async (id) => {
    await deleteResumeRequest(id);
    set((state) => ({
      resumes: state.resumes.filter((resume) => resume._id !== id),
      currentResume: state.currentResume?._id === id ? null : state.currentResume
    }));
  },
  duplicateResume: async (id) => {
    const duplicate = await duplicateResumeRequest(id);
    set((state) => ({
      resumes: [duplicate, ...state.resumes]
    }));
    return duplicate;
  },
  publishResume: async (id) => {
    const published = await publishResumeRequest(id);
    set({ shareUrl: published.shareUrl });
    await get().fetchAll();
  },
  unpublishResume: async (id) => {
    await unpublishResumeRequest(id);
    set({ shareUrl: null });
    await get().fetchAll();
  }
}));

