"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { Resume, ResumeDBRow } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { generateId } from "@/lib/utils";

export const dynamic = "force-dynamic";

const emptyResumeData = (userId: string): Resume => ({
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

export default function DashboardPage() {
  const router = useRouter();
  const supabase = createClient();
  const [resumes, setResumes] = useState<ResumeDBRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    const init = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push("/login");
        return;
      }
      setUser(user);

      const { data } = await supabase
        .from("resumes")
        .select("*")
        .eq("user_id", user.id)
        .order("updated_at", { ascending: false });

      if (data) setResumes(data);
      setLoading(false);
    };
    init();
  }, [supabase, router]);

  const handleCreate = async () => {
    if (!user) return;
    setCreating(true);

    const resumeData = emptyResumeData(user.id);
    const { data, error } = await supabase
      .from("resumes")
      .insert({
        user_id: user.id,
        title: "未命名简历",
        data: resumeData,
      })
      .select()
      .single();

    if (error) {
      console.error("Create error:", error);
      setCreating(false);
      return;
    }

    router.push(`/builder/${data.id}`);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("确定删除这份简历？")) return;
    await supabase.from("resumes").delete().eq("id", id);
    setResumes((prev) => prev.filter((r) => r.id !== id));
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">加载中...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link href="/dashboard" className="text-xl font-bold text-primary">
            Newmax Resume
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{user?.email}</span>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              退出
            </Button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-2xl font-bold">我的简历</h1>
          <Button onClick={handleCreate} disabled={creating}>
            {creating ? "创建中..." : "新建简历"}
          </Button>
        </div>

        {resumes.length === 0 ? (
          <div className="rounded-xl border border-dashed p-16 text-center">
            <h3 className="mb-2 text-lg font-medium">还没有简历</h3>
            <p className="mb-6 text-sm text-muted-foreground">
              点击上方按钮创建你的第一份 AI 简历
            </p>
            <Button onClick={handleCreate}>创建简历</Button>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {resumes.map((resume) => (
              <Card key={resume.id}>
                <CardHeader>
                  <CardTitle className="text-base">{resume.title}</CardTitle>
                  <CardDescription>
                    {resume.template === "modern" ? "现代简约" : "经典专业"}
                    {" · "}
                    {resume.locale === "zh" ? "中文" : "English"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex gap-2">
                  <Link href={`/builder/${resume.id}`} className="flex-1">
                    <Button variant="default" className="w-full" size="sm">
                      编辑
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(resume.id)}
                  >
                    删除
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
