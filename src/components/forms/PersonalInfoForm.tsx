"use client";

import type { Resume } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { callAI } from "@/lib/ai";
import { useState } from "react";

interface Props {
  resume: Resume;
  updateResume: (updater: (prev: Resume) => Resume) => void;
}

export function PersonalInfoForm({ resume, updateResume }: Props) {
  const pi = resume.personal_info;
  const [optimizing, setOptimizing] = useState(false);

  const setField = (field: string, value: string) => {
    updateResume((r) => ({
      ...r,
      personal_info: { ...r.personal_info, [field]: value },
    }));
  };

  const handleAISummary = async () => {
    setOptimizing(true);
    try {
      const content = `职位: ${pi.title || "未指定"}
      技能: ${resume.skills.map((s) => s.items.join(", ")).join("; ")}
      经历: ${resume.experiences.map((e) => `${e.company} - ${e.position}`).join("; ")}`;

      const result = await callAI({
        type: "generate-summary",
        content,
        locale: resume.locale,
      });
      setField("summary", result);
    } catch (e: any) {
      alert(e.message);
    }
    setOptimizing(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>个人信息</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>姓名 *</Label>
            <Input value={pi.name} onChange={(e) => setField("name", e.target.value)} placeholder="张三" />
          </div>
          <div className="space-y-2">
            <Label>求职意向</Label>
            <Input value={pi.title} onChange={(e) => setField("title", e.target.value)} placeholder="前端工程师" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>邮箱 *</Label>
            <Input
              type="email"
              value={pi.email}
              onChange={(e) => setField("email", e.target.value)}
              placeholder="zhangsan@email.com"
            />
          </div>
          <div className="space-y-2">
            <Label>电话</Label>
            <Input value={pi.phone} onChange={(e) => setField("phone", e.target.value)} placeholder="138-0000-0000" />
          </div>
        </div>

        <div className="space-y-2">
          <Label>所在地</Label>
          <Input value={pi.location} onChange={(e) => setField("location", e.target.value)} placeholder="北京" />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label>LinkedIn</Label>
            <Input value={pi.linkedin || ""} onChange={(e) => setField("linkedin", e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>GitHub</Label>
            <Input value={pi.github || ""} onChange={(e) => setField("github", e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>个人网站</Label>
            <Input value={pi.website || ""} onChange={(e) => setField("website", e.target.value)} />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label>个人摘要</Label>
            <Button variant="ghost" size="sm" onClick={handleAISummary} disabled={optimizing}>
              {optimizing ? "生成中..." : "AI 生成"}
            </Button>
          </div>
          <Textarea
            className="min-h-[100px]"
            value={pi.summary}
            onChange={(e) => setField("summary", e.target.value)}
            placeholder="请填写个人摘要，或点击 AI 生成自动生成..."
          />
        </div>
      </CardContent>
    </Card>
  );
}
