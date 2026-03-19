import { useEffect } from "react";
import { useAuthStore } from "../store/authStore";

export const useAuthBootstrap = () => {
  const hydrated = useAuthStore((state) => state.hydrated);
  const token = useAuthStore((state) => state.token);
  const bootstrap = useAuthStore((state) => state.bootstrap);

  useEffect(() => {
    if (hydrated && token) {
      void bootstrap();
    }
  }, [bootstrap, hydrated, token]);
};

