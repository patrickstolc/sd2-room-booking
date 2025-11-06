import { FC } from "react";
import { Badge } from "./Badge";
import { useMode } from "../hooks/useMode";

export const ModeBadge: FC = () => {
  const { mode } = useMode();
  return <Badge>{mode}</Badge>;
};
