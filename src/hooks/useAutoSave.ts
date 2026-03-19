import { useEffect } from "react";
import { useResumeStore } from "../store/resumeStore";

export const useAutoSave = () => {
  const currentResume = useResumeStore((state) => state.currentResume);
  const saveCurrent = useResumeStore((state) => state.saveCurrent);

  useEffect(() => {
    if (!currentResume?._id) {
      return;
    }

    const timer = window.setTimeout(() => {
      void saveCurrent();
    }, 900);

    return () => window.clearTimeout(timer);
  }, [currentResume, saveCurrent]);
};

