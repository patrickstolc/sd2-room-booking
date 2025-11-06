import { useConfig } from "./useConfig";

export const useTitle = () => {
  const { config } = useConfig();
  return {
    title: config.VITE_TITLE,
  };
};
