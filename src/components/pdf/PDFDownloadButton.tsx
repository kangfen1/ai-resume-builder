"use client";

import { PDFDownloadLink } from "@react-pdf/renderer";
import type { Resume } from "@/lib/types";
import { ModernPDF } from "./templates/ModernPDF";
import { ClassicPDF } from "./templates/ClassicPDF";
import { Button } from "@/components/ui/button";

interface Props {
  resume: Resume;
}

export function PDFDownloadButton({ resume }: Props) {
  const PDFTemplate = resume.template === "modern" ? ModernPDF : ClassicPDF;

  return (
    <PDFDownloadLink
      document={<PDFTemplate resume={resume} />}
      fileName={`${resume.personal_info.name || "resume"}_${resume.locale === "zh" ? "简历" : "resume"}.pdf`}
    >
      {({ loading }) => (
        <Button size="sm" disabled={loading}>
          {loading ? "生成 PDF..." : "下载 PDF"}
        </Button>
      )}
    </PDFDownloadLink>
  );
}
