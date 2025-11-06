import { useConfig } from "./useConfig";

export const useMode = () => {
  const { config } = useConfig();
  return {
    mode: config.VITE_MY_MODE,
  };
};
