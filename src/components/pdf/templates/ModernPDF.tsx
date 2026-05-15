import { Document, Page, View, Text, StyleSheet } from "@react-pdf/renderer";
import type { Resume } from "@/lib/types";
import { formatDateRange } from "@/lib/utils";

const styles = StyleSheet.create({
  page: {
    flexDirection: "row",
    fontFamily: "Helvetica",
    fontSize: 10,
    lineHeight: 1.5,
  },
  sidebar: {
    width: "35%",
    backgroundColor: "#1e3a5f",
    color: "#fff",
    padding: 24,
  },
  main: {
    width: "65%",
    padding: 24,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
  },
  title: {
    fontSize: 11,
    opacity: 0.8,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 9,
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 1,
    opacity: 0.7,
    marginBottom: 8,
  },
  sidebarText: {
    fontSize: 9,
    marginBottom: 2,
  },
  skillCategory: {
    fontSize: 9,
    fontWeight: "bold",
    marginTop: 8,
  },
  skillItems: {
    fontSize: 9,
    opacity: 0.8,
    marginTop: 2,
  },
  mainSectionTitle: {
    fontSize: 10,
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 1,
    color: "#1e3a5f",
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
    paddingBottom: 4,
  },
  expHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 2,
  },
  expPosition: {
    fontSize: 10,
    fontWeight: "bold",
  },
  expCompany: {
    fontSize: 9,
    color: "#475569",
  },
  expDate: {
    fontSize: 8,
    color: "#94a3b8",
  },
  expDescription: {
    fontSize: 9,
    color: "#475569",
    marginTop: 2,
    lineHeight: 1.4,
  },
});

interface Props {
  resume: Resume;
}

export function ModernPDF({ resume }: Props) {
  const { personal_info: pi, experiences, education, skills, projects } = resume;
  const locale = resume.locale;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Sidebar */}
        <View style={styles.sidebar}>
          <Text style={styles.name}>{pi.name || (locale === "zh" ? "姓名" : "Name")}</Text>
          {pi.title && <Text style={styles.title}>{pi.title}</Text>}

          <View style={{ marginTop: 16 }}>
            {pi.email && <Text style={styles.sidebarText}>{pi.email}</Text>}
            {pi.phone && <Text style={styles.sidebarText}>{pi.phone}</Text>}
            {pi.location && <Text style={styles.sidebarText}>{pi.location}</Text>}
            {pi.linkedin && <Text style={styles.sidebarText}>{pi.linkedin}</Text>}
            {pi.github && <Text style={styles.sidebarText}>{pi.github}</Text>}
          </View>

          {skills.length > 0 && (
            <View style={{ marginTop: 24 }}>
              <Text style={styles.sectionTitle}>{locale === "zh" ? "技能" : "Skills"}</Text>
              {skills.map((skill) => (
                <View key={skill.id}>
                  <Text style={styles.skillCategory}>{skill.category}</Text>
                  <Text style={styles.skillItems}>{skill.items.join(" · ")}</Text>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Main */}
        <View style={styles.main}>
          {pi.summary && (
            <View style={{ marginBottom: 16 }}>
              <Text style={styles.mainSectionTitle}>
                {locale === "zh" ? "个人摘要" : "Summary"}
              </Text>
              <Text style={{ fontSize: 9, color: "#475569", lineHeight: 1.4 }}>{pi.summary}</Text>
            </View>
          )}

          {experiences.length > 0 && (
            <View style={{ marginBottom: 16 }}>
              <Text style={styles.mainSectionTitle}>
                {locale === "zh" ? "工作经历" : "Experience"}
              </Text>
              {experiences.map((exp) => (
                <View key={exp.id} style={{ marginBottom: 10 }}>
                  <View style={styles.expHeader}>
                    <View>
                      <Text style={styles.expPosition}>{exp.position}</Text>
                      <Text style={styles.expCompany}>{exp.company}</Text>
                    </View>
                    <Text style={styles.expDate}>
                      {formatDateRange(exp.start_date, exp.end_date, locale)}
                    </Text>
                  </View>
                  {exp.description && (
                    <Text style={styles.expDescription}>{exp.description}</Text>
                  )}
                </View>
              ))}
            </View>
          )}

          {education.length > 0 && (
            <View style={{ marginBottom: 16 }}>
              <Text style={styles.mainSectionTitle}>
                {locale === "zh" ? "教育背景" : "Education"}
              </Text>
              {education.map((edu) => (
                <View key={edu.id} style={{ marginBottom: 8 }}>
                  <View style={styles.expHeader}>
                    <Text style={styles.expPosition}>{edu.school}</Text>
                    <Text style={styles.expDate}>
                      {formatDateRange(edu.start_date, edu.end_date, locale)}
                    </Text>
                  </View>
                  <Text style={styles.expCompany}>
                    {edu.degree} · {edu.field}
                    {edu.gpa ? ` · GPA: ${edu.gpa}` : ""}
                  </Text>
                </View>
              ))}
            </View>
          )}

          {projects.length > 0 && (
            <View>
              <Text style={styles.mainSectionTitle}>
                {locale === "zh" ? "项目经验" : "Projects"}
              </Text>
              {projects.map((project) => (
                <View key={project.id} style={{ marginBottom: 8 }}>
                  <View style={styles.expHeader}>
                    <Text style={styles.expPosition}>{project.name}</Text>
                    {project.role && <Text style={styles.expDate}>{project.role}</Text>}
                  </View>
                  {project.description && (
                    <Text style={styles.expDescription}>{project.description}</Text>
                  )}
                  {project.technologies.length > 0 && (
                    <Text style={{ fontSize: 8, color: "#1e3a5f", marginTop: 2 }}>
                      {project.technologies.join(", ")}
                    </Text>
                  )}
                </View>
              ))}
            </View>
          )}
        </View>
      </Page>
    </Document>
  );
}
