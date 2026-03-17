import React from "react";

interface Props {
  title: string;
  subtitle: string;
}

export const SectionHeading: React.FC<Props> = ({ title, subtitle }) => {
  return (
    <div className="mb-12 text-center">
      <span className="text-accent font-semibold tracking-wider uppercase text-xs md:text-md">
        {subtitle}
      </span>
      <h2 className="text-3xl md:text-6xl font-bold text-white mt-2">
        {title}
      </h2>
    </div>
  );
};
