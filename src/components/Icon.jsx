import React from "react";
import { Icon as IconifyIcon } from "@iconify/react";

export const Icon = ({ icon, size = 24, className = "" }) => {
  return (
    <IconifyIcon
      icon={icon}
      width={size}
      height={size}
      className={className}
      style={{ display: "inline-block", verticalAlign: "middle" }}
    />
  );
};

export default Icon;
