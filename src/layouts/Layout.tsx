import React from "react";
import { cn } from "@/lib/utils.ts";

type Props = {
  children?: React.ReactNode;
  className?: string;
};

const Layout: React.FC<Props> = ({ children, className }) => {
  return (
    <div className={cn("m-auto max-w-5xl p-4", className)}>{children}</div>
  );
};

export default Layout;
