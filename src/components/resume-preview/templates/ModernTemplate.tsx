import type { Resume } from "@/lib/types";
import { formatDateRange } from "@/lib/utils";

interface Props {
  resume: Resume;
}

export function ModernTemplate({ resume }: Props) {
  const { personal_info: pi, experiences, education, skills, projects } = resume;
  const locale = resume.locale;

  return (
    <div className="flex h-full bg-white" style={{ fontFamily: "Geist, sans-serif" }}>
      {/* Left sidebar */}
      <div className="w-[260px] bg-primary p-6 text-primary-foreground flex flex-col gap-6">
        {/* Name & Title */}
        <div>
          <h1 className="text-2xl font-bold leading-tight">{pi.name || (locale === "zh" ? "姓名" : "Your Name")}</h1>
          {pi.title && <p className="mt-1 text-sm opacity-80">{pi.title}</p>}
        </div>

        {/* Contact */}
        <div className="space-y-1.5 text-xs">
          {pi.email && <p>{pi.email}</p>}
          {pi.phone && <p>{pi.phone}</p>}
          {pi.location && <p>{pi.location}</p>}
          {pi.linkedin && <p>{pi.linkedin}</p>}
          {pi.github && <p>{pi.github}</p>}
          {pi.website && <p className="break-all">{pi.website}</p>}
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider opacity-70">
              {locale === "zh" ? "技能" : "Skills"}
            </h2>
            <div className="space-y-3">
              {skills.map((skill) => (
                <div key={skill.id}>
                  <p className="text-xs font-medium">{skill.category}</p>
                  <p className="mt-0.5 text-xs opacity-80">{skill.items.join(" · ")}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Languages */}
        {resume.languages.length > 0 && (
          <div>
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider opacity-70">
              {locale === "zh" ? "语言" : "Languages"}
            </h2>
            <div className="space-y-1 text-xs">
              {resume.languages.map((lang, i) => (
                <p key={i}>
                  {lang.name} —{" "}
                  {locale === "zh"
                    ? ({ native: "母语", fluent: "流利", advanced: "高级", intermediate: "中级", basic: "基础" } as Record<string, string>)[lang.proficiency]
                    : lang.proficiency}
                </p>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right content */}
      <div className="flex-1 p-8 space-y-6">
        {/* Summary */}
        {pi.summary && (
          <div>
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
              {locale === "zh" ? "个人摘要" : "Summary"}
            </h2>
            <p className="text-sm leading-relaxed text-gray-700">{pi.summary}</p>
          </div>
        )}

        {/* Experience */}
        {experiences.length > 0 && (
          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
              {locale === "zh" ? "工作经历" : "Experience"}
            </h2>
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-sm">{exp.position}</p>
                      <p className="text-xs text-gray-600">{exp.company}</p>
                    </div>
                    <p className="text-xs text-gray-500">
                      {formatDateRange(exp.start_date, exp.end_date, locale)}
                    </p>
                  </div>
                  {exp.description && (
                    <p className="mt-1 text-xs leading-relaxed text-gray-600">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
              {locale === "zh" ? "教育背景" : "Education"}
            </h2>
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-sm">{edu.school}</p>
                      <p className="text-xs text-gray-600">
                        {edu.degree} · {edu.field}
                      </p>
                    </div>
                    <p className="text-xs text-gray-500">
                      {formatDateRange(edu.start_date, edu.end_date, locale)}
                    </p>
                  </div>
                  {edu.gpa && <p className="mt-0.5 text-xs text-gray-500">GPA: {edu.gpa}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
              {locale === "zh" ? "项目经验" : "Projects"}
            </h2>
            <div className="space-y-3">
              {projects.map((project) => (
                <div key={project.id}>
                  <div className="flex items-start justify-between">
                    <p className="font-medium text-sm">{project.name}</p>
                    {project.role && <p className="text-xs text-gray-500">{project.role}</p>}
                  </div>
                  {project.description && (
                    <p className="mt-1 text-xs leading-relaxed text-gray-600">{project.description}</p>
                  )}
                  {project.technologies.length > 0 && (
                    <div className="mt-1 flex flex-wrap gap-1">
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] text-primary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
