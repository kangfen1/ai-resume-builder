"use client";

import type { Resume, Education } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { generateId } from "@/lib/utils";

interface Props {
  resume: Resume;
  updateResume: (updater: (prev: Resume) => Resume) => void;
}

function EducationCard({
  edu,
  onChange,
  onDelete,
}: {
  edu: Education;
  onChange: (e: Education) => void;
  onDelete: () => void;
}) {
  return (
    <div className="rounded-lg border p-4 space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label className="text-xs">学校</Label>
          <Input value={edu.school} onChange={(e) => onChange({ ...edu, school: e.target.value })} />
        </div>
        <div className="space-y-1">
          <Label className="text-xs">学位</Label>
          <Input value={edu.degree} onChange={(e) => onChange({ ...edu, degree: e.target.value })} placeholder="本科 / 硕士" />
        </div>
      </div>
      <div className="space-y-1">
        <Label className="text-xs">专业</Label>
        <Input value={edu.field} onChange={(e) => onChange({ ...edu, field: e.target.value })} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label className="text-xs">开始日期</Label>
          <Input type="date" value={edu.start_date} onChange={(e) => onChange({ ...edu, start_date: e.target.value })} />
        </div>
        <div className="space-y-1">
          <Label className="text-xs">结束日期</Label>
          <Input type="date" value={edu.end_date} onChange={(e) => onChange({ ...edu, end_date: e.target.value })} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label className="text-xs">GPA</Label>
          <Input value={edu.gpa || ""} onChange={(e) => onChange({ ...edu, gpa: e.target.value })} placeholder="3.8/4.0" />
        </div>
      </div>
      <Button variant="destructive" size="sm" onClick={onDelete}>删除</Button>
    </div>
  );
}

export function EducationForm({ resume, updateResume }: Props) {
  const add = () => {
    const newEdu: Education = {
      id: generateId(),
      school: "",
      degree: "",
      field: "",
      start_date: "",
      end_date: "",
      gpa: "",
    };
    updateResume((r) => ({ ...r, education: [...r.education, newEdu] }));
  };

  const update = (id: string, edu: Education) => {
    updateResume((r) => ({
      ...r,
      education: r.education.map((e) => (e.id === id ? edu : e)),
    }));
  };

  const remove = (id: string) => {
    updateResume((r) => ({
      ...r,
      education: r.education.filter((e) => e.id !== id),
    }));
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>教育背景</CardTitle>
        <Button size="sm" onClick={add}>添加</Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {resume.education.length === 0 && (
          <p className="text-sm text-muted-foreground">暂无教育背景</p>
        )}
        {resume.education.map((edu) => (
          <EducationCard
            key={edu.id}
            edu={edu}
            onChange={(e) => update(edu.id, e)}
            onDelete={() => remove(edu.id)}
          />
        ))}
      </CardContent>
    </Card>
  );
}
