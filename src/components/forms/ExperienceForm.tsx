"use client";

import type { Resume, Experience } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { generateId } from "@/lib/utils";
import { callAI } from "@/lib/ai";
import { useState } from "react";

interface Props {
  resume: Resume;
  updateResume: (updater: (prev: Resume) => Resume) => void;
}

function ExperienceCard({
  exp,
  locale,
  onChange,
  onDelete,
}: {
  exp: Experience;
  locale: string;
  onChange: (e: Experience) => void;
  onDelete: () => void;
}) {
  const [optimizing, setOptimizing] = useState(false);

  const handleOptimize = async () => {
    setOptimizing(true);
    try {
      const result = await callAI({
        type: "optimize-description",
        content: exp.description || `${exp.position} at ${exp.company}`,
        locale: locale as "zh" | "en",
        role: exp.position,
        company: exp.company,
      });
      onChange({ ...exp, description: result });
    } catch (e: any) {
      alert(e.message);
    }
    setOptimizing(false);
  };

  return (
    <div className="rounded-lg border p-4 space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label className="text-xs">公司</Label>
          <Input value={exp.company} onChange={(e) => onChange({ ...exp, company: e.target.value })} />
        </div>
        <div className="space-y-1">
          <Label className="text-xs">职位</Label>
          <Input value={exp.position} onChange={(e) => onChange({ ...exp, position: e.target.value })} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label className="text-xs">开始日期</Label>
          <Input type="date" value={exp.start_date} onChange={(e) => onChange({ ...exp, start_date: e.target.value })} />
        </div>
        <div className="space-y-1">
          <Label className="text-xs">结束日期</Label>
          <div className="flex gap-2 items-center">
            <Input
              type="date"
              value={exp.end_date || ""}
              onChange={(e) => onChange({ ...exp, end_date: e.target.value || null })}
              disabled={exp.end_date === null}
              className="flex-1"
            />
            <label className="flex items-center gap-1 text-xs whitespace-nowrap">
              <input
                type="checkbox"
                checked={exp.end_date === null}
                onChange={(e) => onChange({ ...exp, end_date: e.target.checked ? null : "" })}
              />
              至今
            </label>
          </div>
        </div>
      </div>
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <Label className="text-xs">工作描述</Label>
          <Button variant="ghost" size="sm" onClick={handleOptimize} disabled={optimizing}>
            {optimizing ? "优化中..." : "AI 优化"}
          </Button>
        </div>
        <Textarea
          className="min-h-[80px]"
          value={exp.description}
          onChange={(e) => onChange({ ...exp, description: e.target.value })}
        />
      </div>
      <Button variant="destructive" size="sm" onClick={onDelete}>
        删除
      </Button>
    </div>
  );
}

export function ExperienceForm({ resume, updateResume }: Props) {
  const add = () => {
    const newExp: Experience = {
      id: generateId(),
      company: "",
      position: "",
      start_date: "",
      end_date: null,
      description: "",
      highlights: [],
    };
    updateResume((r) => ({ ...r, experiences: [...r.experiences, newExp] }));
  };

  const update = (id: string, exp: Experience) => {
    updateResume((r) => ({
      ...r,
      experiences: r.experiences.map((e) => (e.id === id ? exp : e)),
    }));
  };

  const remove = (id: string) => {
    updateResume((r) => ({
      ...r,
      experiences: r.experiences.filter((e) => e.id !== id),
    }));
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>工作经历</CardTitle>
        <Button size="sm" onClick={add}>添加</Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {resume.experiences.length === 0 && (
          <p className="text-sm text-muted-foreground">暂无工作经历，点击"添加"按钮</p>
        )}
        {resume.experiences.map((exp) => (
          <ExperienceCard
            key={exp.id}
            exp={exp}
            locale={resume.locale}
            onChange={(e) => update(exp.id, e)}
            onDelete={() => remove(exp.id)}
          />
        ))}
      </CardContent>
    </Card>
  );
}
