import type { Resume } from "@/lib/types";
import { formatDateRange } from "@/lib/utils";

interface Props {
  resume: Resume;
}

export function ClassicTemplate({ resume }: Props) {
  const { personal_info: pi, experiences, education, skills, projects } = resume;
  const locale = resume.locale;

  return (
    <div className="flex flex-col h-full bg-white" style={{ fontFamily: "Geist, sans-serif" }}>
      {/* Header */}
      <div className="bg-slate-900 p-8 text-white">
        <h1 className="text-3xl font-bold">{pi.name || (locale === "zh" ? "姓名" : "Your Name")}</h1>
        {pi.title && <p className="mt-1 text-base text-slate-300">{pi.title}</p>}
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-300">
          {pi.email && <span>{pi.email}</span>}
          {pi.phone && <span>{pi.phone}</span>}
          {pi.location && <span>{pi.location}</span>}
          {pi.linkedin && <span>{pi.linkedin}</span>}
          {pi.github && <span>{pi.github}</span>}
        </div>
      </div>

      <div className="flex-1 p-8 space-y-6">
        {/* Summary */}
        {pi.summary && (
          <section>
            <h2 className="mb-2 border-b pb-1 text-sm font-semibold uppercase tracking-wider text-slate-900">
              {locale === "zh" ? "个人摘要" : "Summary"}
            </h2>
            <p className="text-sm leading-relaxed text-gray-700">{pi.summary}</p>
          </section>
        )}

        {/* Experience */}
        {experiences.length > 0 && (
          <section>
            <h2 className="mb-3 border-b pb-1 text-sm font-semibold uppercase tracking-wider text-slate-900">
              {locale === "zh" ? "工作经历" : "Experience"}
            </h2>
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-sm">{exp.position}</p>
                      <p className="text-xs text-gray-600">{exp.company}{exp.location ? `, ${exp.location}` : ""}</p>
                    </div>
                    <p className="text-xs text-gray-500 whitespace-nowrap">
                      {formatDateRange(exp.start_date, exp.end_date, locale)}
                    </p>
                  </div>
                  {exp.description && (
                    <p className="mt-1 text-xs leading-relaxed text-gray-600">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section>
            <h2 className="mb-3 border-b pb-1 text-sm font-semibold uppercase tracking-wider text-slate-900">
              {locale === "zh" ? "教育背景" : "Education"}
            </h2>
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-sm">{edu.school}</p>
                      <p className="text-xs text-gray-600">{edu.degree} · {edu.field}</p>
                    </div>
                    <p className="text-xs text-gray-500">
                      {formatDateRange(edu.start_date, edu.end_date, locale)}
                    </p>
                  </div>
                  {edu.gpa && <p className="mt-0.5 text-xs text-gray-500">GPA: {edu.gpa}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section>
            <h2 className="mb-2 border-b pb-1 text-sm font-semibold uppercase tracking-wider text-slate-900">
              {locale === "zh" ? "技能" : "Skills"}
            </h2>
            <div className="space-y-1">
              {skills.map((skill) => (
                <p key={skill.id} className="text-sm">
                  <span className="font-medium">{skill.category}: </span>
                  <span className="text-gray-600">{skill.items.join(", ")}</span>
                </p>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section>
            <h2 className="mb-3 border-b pb-1 text-sm font-semibold uppercase tracking-wider text-slate-900">
              {locale === "zh" ? "项目经验" : "Projects"}
            </h2>
            <div className="space-y-3">
              {projects.map((project) => (
                <div key={project.id}>
                  <div className="flex items-start justify-between">
                    <p className="font-semibold text-sm">{project.name}</p>
                    {project.role && <p className="text-xs text-gray-500">{project.role}</p>}
                  </div>
                  {project.description && (
                    <p className="mt-1 text-xs leading-relaxed text-gray-600">{project.description}</p>
                  )}
                  {project.technologies.length > 0 && (
                    <p className="mt-0.5 text-xs text-gray-500">
                      <span className="font-medium">{locale === "zh" ? "技术栈：" : "Tech: "}</span>
                      {project.technologies.join(", ")}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
