import { z } from "zod/v4";

export const personalInfoSchema = z.object({
  name: z.string().min(1, "请输入姓名"),
  email: z.string().email("请输入有效邮箱"),
  phone: z.string().optional(),
  location: z.string().optional(),
  title: z.string().optional(),
  summary: z.string().optional(),
  linkedin: z.string().optional(),
  github: z.string().optional(),
  website: z.string().optional(),
  avatar: z.string().optional(),
});

export const experienceSchema = z.object({
  id: z.string(),
  company: z.string().min(1, "请输入公司名称"),
  position: z.string().min(1, "请输入职位"),
  start_date: z.string().min(1, "请选择开始日期"),
  end_date: z.string().nullable(),
  location: z.string().optional(),
  description: z.string().optional(),
  highlights: z.array(z.string()).default([]),
});

export const educationSchema = z.object({
  id: z.string(),
  school: z.string().min(1, "请输入学校名称"),
  degree: z.string().min(1, "请输入学位"),
  field: z.string().min(1, "请输入专业"),
  start_date: z.string().min(1, "请选择开始日期"),
  end_date: z.string().min(1, "请选择结束日期"),
  gpa: z.string().optional(),
  honors: z.array(z.string()).optional(),
});

export const skillSchema = z.object({
  id: z.string(),
  category: z.string().min(1, "请输入分类名称"),
  items: z.array(z.string()).min(1, "请至少添加一个技能"),
});

export const projectSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "请输入项目名称"),
  role: z.string().optional(),
  description: z.string().optional(),
  technologies: z.array(z.string()).default([]),
  url: z.string().optional(),
  highlights: z.array(z.string()).optional(),
});

export const certificationSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "请输入证书名称"),
  issuer: z.string().optional(),
  date: z.string().optional(),
  url: z.string().optional(),
});

export const languageSchema = z.object({
  name: z.string().min(1, "请输入语言名称"),
  proficiency: z.enum(["native", "fluent", "advanced", "intermediate", "basic"]),
});

export const resumeSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  title: z.string().default("未命名简历"),
  template: z.enum(["modern", "classic"]).default("modern"),
  locale: z.enum(["zh", "en"]).default("zh"),
  created_at: z.string(),
  updated_at: z.string(),
  personal_info: personalInfoSchema,
  experiences: z.array(experienceSchema).default([]),
  education: z.array(educationSchema).default([]),
  skills: z.array(skillSchema).default([]),
  projects: z.array(projectSchema).default([]),
  certifications: z.array(certificationSchema).default([]),
  languages: z.array(languageSchema).default([]),
});

export type ResumeFormData = z.infer<typeof resumeSchema>;
