import { FC } from "react";

export type BadgeProps = {
  children: React.ReactNode;
};

export const Badge: FC<BadgeProps> = ({ children }) => {
  return (
    <div
      style={{
        borderRadius: "4px",
        padding: "4px 8px",
        color: "white",
        border: "1px solid white",
      }}
    >
      {children}
    </div>
  );
};
