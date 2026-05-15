"use client";

import type { Resume, Skill } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { generateId } from "@/lib/utils";

interface Props {
  resume: Resume;
  updateResume: (updater: (prev: Resume) => Resume) => void;
}

function SkillCard({
  skill,
  onChange,
  onDelete,
}: {
  skill: Skill;
  onChange: (s: Skill) => void;
  onDelete: () => void;
}) {
  return (
    <div className="rounded-lg border p-4 space-y-3">
      <div className="space-y-1">
        <Label className="text-xs">分类</Label>
        <Input
          value={skill.category}
          onChange={(e) => onChange({ ...skill, category: e.target.value })}
          placeholder="编程语言 / 框架 / 工具"
        />
      </div>
      <div className="space-y-1">
        <Label className="text-xs">技能（逗号分隔）</Label>
        <Input
          value={skill.items.join(", ")}
          onChange={(e) =>
            onChange({
              ...skill,
              items: e.target.value
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean),
            })
          }
          placeholder="JavaScript, TypeScript, React"
        />
      </div>
      <Button variant="destructive" size="sm" onClick={onDelete}>删除</Button>
    </div>
  );
}

export function SkillsForm({ resume, updateResume }: Props) {
  const add = () => {
    const newSkill: Skill = { id: generateId(), category: "", items: [] };
    updateResume((r) => ({ ...r, skills: [...r.skills, newSkill] }));
  };

  const update = (id: string, skill: Skill) => {
    updateResume((r) => ({
      ...r,
      skills: r.skills.map((s) => (s.id === id ? skill : s)),
    }));
  };

  const remove = (id: string) => {
    updateResume((r) => ({
      ...r,
      skills: r.skills.filter((s) => s.id !== id),
    }));
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>技能</CardTitle>
        <Button size="sm" onClick={add}>添加分类</Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {resume.skills.length === 0 && (
          <p className="text-sm text-muted-foreground">暂无技能</p>
        )}
        {resume.skills.map((skill) => (
          <SkillCard
            key={skill.id}
            skill={skill}
            onChange={(s) => update(skill.id, s)}
            onDelete={() => remove(skill.id)}
          />
        ))}
      </CardContent>
    </Card>
  );
}
