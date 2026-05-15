"use client";

import type { Resume } from "@/lib/types";
import { ModernTemplate } from "./templates/ModernTemplate";
import { ClassicTemplate } from "./templates/ClassicTemplate";

interface Props {
  resume: Resume;
}

export function PreviewContainer({ resume }: Props) {
  const Template = resume.template === "modern" ? ModernTemplate : ClassicTemplate;

  return (
    <div className="shadow-xl" style={{ width: 794, minHeight: 1123 }}>
      <Template resume={resume} />
    </div>
  );
}
