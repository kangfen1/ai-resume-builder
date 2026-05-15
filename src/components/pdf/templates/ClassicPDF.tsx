import { Document, Page, View, Text, StyleSheet } from "@react-pdf/renderer";
import type { Resume } from "@/lib/types";
import { formatDateRange } from "@/lib/utils";

const styles = StyleSheet.create({
  page: {
    fontFamily: "Helvetica",
    fontSize: 10,
    lineHeight: 1.5,
  },
  header: {
    backgroundColor: "#0f172a",
    color: "#fff",
    padding: 32,
  },
  headerName: {
    fontSize: 24,
    fontWeight: "bold",
  },
  headerTitle: {
    fontSize: 12,
    color: "#cbd5e1",
    marginTop: 4,
  },
  headerContact: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginTop: 8,
    fontSize: 9,
    color: "#94a3b8",
  },
  body: {
    padding: 32,
  },
  sectionTitle: {
    fontSize: 10,
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 1,
    color: "#0f172a",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
    paddingBottom: 4,
    marginBottom: 8,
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

export function ClassicPDF({ resume }: Props) {
  const { personal_info: pi, experiences, education, skills, projects } = resume;
  const locale = resume.locale;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerName}>
            {pi.name || (locale === "zh" ? "姓名" : "Name")}
          </Text>
          {pi.title && <Text style={styles.headerTitle}>{pi.title}</Text>}
          <View style={styles.headerContact}>
            {pi.email && <Text>{pi.email}</Text>}
            {pi.phone && <Text>{pi.phone}</Text>}
            {pi.location && <Text>{pi.location}</Text>}
            {pi.linkedin && <Text>{pi.linkedin}</Text>}
            {pi.github && <Text>{pi.github}</Text>}
          </View>
        </View>

        {/* Body */}
        <View style={styles.body}>
          {pi.summary && (
            <View style={{ marginBottom: 16 }}>
              <Text style={styles.sectionTitle}>
                {locale === "zh" ? "个人摘要" : "Summary"}
              </Text>
              <Text style={{ fontSize: 9, color: "#475569", lineHeight: 1.4 }}>{pi.summary}</Text>
            </View>
          )}

          {experiences.length > 0 && (
            <View style={{ marginBottom: 16 }}>
              <Text style={styles.sectionTitle}>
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
              <Text style={styles.sectionTitle}>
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

          {skills.length > 0 && (
            <View style={{ marginBottom: 16 }}>
              <Text style={styles.sectionTitle}>
                {locale === "zh" ? "技能" : "Skills"}
              </Text>
              {skills.map((skill) => (
                <Text key={skill.id} style={{ fontSize: 9, marginBottom: 2 }}>
                  <Text style={{ fontWeight: "bold" }}>{skill.category}: </Text>
                  <Text style={{ color: "#475569" }}>{skill.items.join(", ")}</Text>
                </Text>
              ))}
            </View>
          )}

          {projects.length > 0 && (
            <View>
              <Text style={styles.sectionTitle}>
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
                    <Text style={{ fontSize: 8, color: "#0f172a", marginTop: 2 }}>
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
