"use client";

import type { Resume, Project } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { generateId } from "@/lib/utils";

interface Props {
  resume: Resume;
  updateResume: (updater: (prev: Resume) => Resume) => void;
}

function ProjectCard({
  project,
  onChange,
  onDelete,
}: {
  project: Project;
  onChange: (p: Project) => void;
  onDelete: () => void;
}) {
  return (
    <div className="rounded-lg border p-4 space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label className="text-xs">项目名称</Label>
          <Input
            value={project.name}
            onChange={(e) => onChange({ ...project, name: e.target.value })}
          />
        </div>
        <div className="space-y-1">
          <Label className="text-xs">角色</Label>
          <Input
            value={project.role}
            onChange={(e) => onChange({ ...project, role: e.target.value })}
          />
        </div>
      </div>
      <div className="space-y-1">
        <Label className="text-xs">项目描述</Label>
        <Textarea
          className="min-h-[80px]"
          value={project.description}
          onChange={(e) => onChange({ ...project, description: e.target.value })}
        />
      </div>
      <div className="space-y-1">
        <Label className="text-xs">技术栈（逗号分隔）</Label>
        <Input
          value={project.technologies.join(", ")}
          onChange={(e) =>
            onChange({
              ...project,
              technologies: e.target.value
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean),
            })
          }
          placeholder="React, Node.js, PostgreSQL"
        />
      </div>
      <div className="space-y-1">
        <Label className="text-xs">链接</Label>
        <Input
          value={project.url || ""}
          onChange={(e) => onChange({ ...project, url: e.target.value })}
          placeholder="https://github.com/..."
        />
      </div>
      <Button variant="destructive" size="sm" onClick={onDelete}>删除</Button>
    </div>
  );
}

export function ProjectForm({ resume, updateResume }: Props) {
  const add = () => {
    const newProject: Project = {
      id: generateId(),
      name: "",
      role: "",
      description: "",
      technologies: [],
    };
    updateResume((r) => ({ ...r, projects: [...r.projects, newProject] }));
  };

  const update = (id: string, project: Project) => {
    updateResume((r) => ({
      ...r,
      projects: r.projects.map((p) => (p.id === id ? project : p)),
    }));
  };

  const remove = (id: string) => {
    updateResume((r) => ({
      ...r,
      projects: r.projects.filter((p) => p.id !== id),
    }));
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>项目经验</CardTitle>
        <Button size="sm" onClick={add}>添加</Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {resume.projects.length === 0 && (
          <p className="text-sm text-muted-foreground">暂无项目</p>
        )}
        {resume.projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onChange={(p) => update(project.id, p)}
            onDelete={() => remove(project.id)}
          />
        ))}
      </CardContent>
    </Card>
  );
}
