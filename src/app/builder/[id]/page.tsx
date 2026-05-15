"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { Resume, Locale, TemplateType } from "@/lib/types";
import { generateId } from "@/lib/utils";
export const dynamic = "force-dynamic";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PersonalInfoForm } from "@/components/forms/PersonalInfoForm";
import { ExperienceForm } from "@/components/forms/ExperienceForm";
import { EducationForm } from "@/components/forms/EducationForm";
import { SkillsForm } from "@/components/forms/SkillsForm";
import { ProjectForm } from "@/components/forms/ProjectForm";
import { PreviewContainer } from "@/components/resume-preview/PreviewContainer";
import { PDFDownloadButton } from "@/components/pdf/PDFDownloadButton";
import Link from "next/link";

const emptyResume = (userId: string): Resume => ({
  id: generateId(),
  user_id: userId,
  title: "未命名简历",
  template: "modern",
  locale: "zh",
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  personal_info: { name: "", email: "", phone: "", location: "", title: "", summary: "" },
  experiences: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
});

export default function BuilderPage() {
  const router = useRouter();
  const params = useParams();
  const supabase = createClient();
  const [resume, setResume] = useState<Resume | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeSection, setActiveSection] = useState("personal");

  // Load resume
  useEffect(() => {
    const init = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push("/login"); return; }

      const { data } = await supabase
        .from("resumes")
        .select("*")
        .eq("id", params.id)
        .single();

      if (data) {
        setResume(data.data as Resume);
      } else {
        // New resume
        const r = emptyResume(user.id);
        setResume(r);
      }
      setLoading(false);
    };
    init();
  }, [supabase, router, params.id]);

  // Auto-save
  const saveResume = useCallback(async () => {
    if (!resume) return;
    setSaving(true);
    await supabase
      .from("resumes")
      .update({ data: resume, updated_at: new Date().toISOString() })
      .eq("id", params.id);
    setSaving(false);
  }, [resume, supabase, params.id]);

  const updateResume = useCallback((updater: (prev: Resume) => Resume) => {
    setResume((prev) => prev ? updater(prev) : prev);
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">加载中...</p>
      </div>
    );
  }

  if (!resume) return null;

  return (
    <div className="flex h-screen flex-col">
      {/* Top bar */}
      <header className="flex h-14 items-center justify-between border-b px-4">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">
            &larr; 返回
          </Link>
          <input
            className="bg-transparent text-lg font-semibold outline-none"
            value={resume.title}
            onChange={(e) => updateResume((r) => ({ ...r, title: e.target.value }))}
          />
          <span className="text-xs text-muted-foreground">
            {saving ? "保存中..." : "已保存"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <select
            className="rounded border px-2 py-1 text-sm"
            value={resume.locale}
            onChange={(e) =>
              updateResume((r) => ({ ...r, locale: e.target.value as Locale }))
            }
          >
            <option value="zh">中文</option>
            <option value="en">English</option>
          </select>
          <select
            className="rounded border px-2 py-1 text-sm"
            value={resume.template}
            onChange={(e) =>
              updateResume((r) => ({ ...r, template: e.target.value as TemplateType }))
            }
          >
            <option value="modern">现代简约</option>
            <option value="classic">经典专业</option>
          </select>
          <Button size="sm" onClick={saveResume} disabled={saving}>
            {saving ? "保存中..." : "保存"}
          </Button>
          <PDFDownloadButton resume={resume} />
        </div>
      </header>

      {/* Main editor area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: Form */}
        <div className="w-[480px] flex-shrink-0 overflow-y-auto border-r p-6">
          <Tabs value={activeSection} onValueChange={setActiveSection}>
            <TabsList className="mb-6 flex-wrap h-auto">
              <TabsTrigger value="personal">个人信息</TabsTrigger>
              <TabsTrigger value="experience">工作经历</TabsTrigger>
              <TabsTrigger value="education">教育背景</TabsTrigger>
              <TabsTrigger value="skills">技能</TabsTrigger>
              <TabsTrigger value="projects">项目</TabsTrigger>
            </TabsList>

            <TabsContent value="personal">
              <PersonalInfoForm resume={resume} updateResume={updateResume} />
            </TabsContent>
            <TabsContent value="experience">
              <ExperienceForm resume={resume} updateResume={updateResume} />
            </TabsContent>
            <TabsContent value="education">
              <EducationForm resume={resume} updateResume={updateResume} />
            </TabsContent>
            <TabsContent value="skills">
              <SkillsForm resume={resume} updateResume={updateResume} />
            </TabsContent>
            <TabsContent value="projects">
              <ProjectForm resume={resume} updateResume={updateResume} />
            </TabsContent>
          </Tabs>
        </div>

        {/* Right: Preview */}
        <div className="flex flex-1 items-start justify-center overflow-y-auto bg-muted/30 p-8">
          <PreviewContainer resume={resume} />
        </div>
      </div>
    </div>
  );
}
