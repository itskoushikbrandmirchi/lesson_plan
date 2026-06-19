import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
} from "@react-pdf/renderer";
import { LessonPlan } from "../types";

// Create PDF Styles
const styles = StyleSheet.create({
  page: {
    padding: 35,
    fontFamily: "Times-Roman",
    fontSize: 10,
    color: "#000000",
  },
  lessonContainer: {
    marginBottom: 25,
  },
  
  // Header Table
  headerContainer: {
    borderWidth: 1,
    borderColor: "#000000",
    marginBottom: 10,
    display: "flex",
    flexDirection: "column",
  },
  schoolNameRow: {
    paddingTop: 10,
    paddingBottom: 5,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  schoolName: {
    fontSize: 16,
    fontFamily: "Times-Bold",
    textDecoration: "underline",
    textAlign: "center",
  },
  logoRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 5,
    paddingBottom: 8,
  },
  logo: {
    width: 100,
    height: 100,
  },
  subHeaderRow: {
    paddingLeft: 10,
    paddingBottom: 8,
  },
  subHeader: {
    fontSize: 11,
    fontFamily: "Times-Bold",
  },
  
  // Header Info Grid (Board, Class, Subject)
  infoGridRow: {
    display: "flex",
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: "#000000",
  },
  boardCol: {
    width: "30%",
    padding: 5,
    borderRightWidth: 1,
    borderRightColor: "#000000",
  },
  classCol: {
    width: "30%",
    padding: 5,
    borderRightWidth: 1,
    borderRightColor: "#000000",
  },
  subjectCol: {
    width: "40%",
    padding: 5,
  },
  boldText: {
    fontFamily: "Times-Bold",
  },
  
  // Chapter & Date Rows
  fullWidthRow: {
    borderTopWidth: 1,
    borderTopColor: "#000000",
    padding: 6,
  },
  
  // Main Details Table
  mainTable: {
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderColor: "#000000",
    marginTop: 5,
  },
  tableRow: {
    display: "flex",
    flexDirection: "row",
  },
  labelCell: {
    width: "28%",
    padding: 6,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#000000",
    fontFamily: "Times-Bold",
  },
  valueCell: {
    width: "72%",
    padding: 6,
    borderBottomWidth: 1,
    borderColor: "#000000",
    lineHeight: 1.35,
  },
  
  // Lists inside cells
  bulletList: {
    marginTop: 2,
  },
  bulletRow: {
    display: "flex",
    flexDirection: "row",
    marginBottom: 3,
    alignItems: "flex-start",
  },
  bulletPoint: {
    width: 12,
    fontFamily: "Times-Bold",
  },
  bulletText: {
    flex: 1,
  },
  procedureStep: {
    marginBottom: 4,
  }
});

interface PDFDocumentProps {
  lessonPlans: LessonPlan[];
  logoDataUrl?: string;
}

export const PDFDocument: React.FC<PDFDocumentProps> = ({
  lessonPlans,
  logoDataUrl,
}) => {
  const defaultLogo = "/mahendra_memorial_school_logo.png";
  const resolvedLogo = logoDataUrl || defaultLogo;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {lessonPlans.map((lp, index) => (
          <View key={lp.id || index} style={styles.lessonContainer} wrap={true}>
            {/* Header Box */}
            <View style={styles.headerContainer} break={index > 0}>
              <View style={styles.schoolNameRow}>
                <Text style={styles.schoolName}>MAHENDRA MEMORIAL SCHOOL (CBSE)</Text>
              </View>
              
              <View style={styles.logoRow}>
                <Image src={resolvedLogo} style={styles.logo} />
              </View>
              
              <View style={styles.subHeaderRow}>
                <Text style={styles.subHeader}>Lesson Plan (2026-2027)</Text>
              </View>
              
              {/* Board, Class, Subject */}
              <View style={styles.infoGridRow}>
                <View style={styles.boardCol}>
                  <Text><Text style={styles.boldText}>Board:</Text> {lp.board}</Text>
                </View>
                <View style={styles.classCol}>
                  <Text>Class: {lp.class}</Text>
                </View>
                <View style={styles.subjectCol}>
                  <Text>Subject: {lp.subject}</Text>
                </View>
              </View>
              
              {/* Chapter Name */}
              <View style={styles.fullWidthRow}>
                <Text><Text style={styles.boldText}>Chapter Name:</Text> {lp.chapterName}</Text>
              </View>
              
              {/* Date */}
              <View style={styles.fullWidthRow}>
                <Text><Text style={styles.boldText}>Date:</Text> {lp.dateRange}</Text>
              </View>
            </View>

            {/* Content Table */}
            <View style={styles.mainTable}>
              {/* Time allocated */}
              <View style={styles.tableRow} wrap={false}>
                <View style={styles.labelCell}>
                  <Text>Time allocated for the lesson</Text>
                </View>
                <View style={styles.valueCell}>
                  <Text>{lp.timeAllocated}</Text>
                </View>
              </View>

              {/* Prerequisite knowledge */}
              <View style={styles.tableRow} wrap={false}>
                <View style={styles.labelCell}>
                  <Text>Prerequisite knowledge</Text>
                </View>
                <View style={styles.valueCell}>
                  <Text>{lp.prerequisiteKnowledge}</Text>
                </View>
              </View>

              {/* Objectives */}
              <View style={styles.tableRow} wrap={false}>
                <View style={styles.labelCell}>
                  <Text>Objectives</Text>
                </View>
                <View style={styles.valueCell}>
                  <View style={styles.bulletList}>
                    {lp.objectives.map((obj, i) => (
                      <View key={i} style={styles.bulletRow}>
                        <Text style={styles.bulletPoint}>•</Text>
                        <Text style={styles.bulletText}>{obj}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </View>

              {/* Learning Outcomes */}
              <View style={styles.tableRow} wrap={false}>
                <View style={styles.labelCell}>
                  <Text>Learning Outcomes</Text>
                </View>
                <View style={styles.valueCell}>
                  <View style={styles.bulletList}>
                    {lp.learningOutcomes.map((out, i) => (
                      <View key={i} style={styles.bulletRow}>
                        <Text style={styles.bulletPoint}>•</Text>
                        <Text style={styles.bulletText}>{out}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </View>

              {/* Competency Focus */}
              <View style={styles.tableRow} wrap={false}>
                <View style={styles.labelCell}>
                  <Text>Competency Focus</Text>
                </View>
                <View style={styles.valueCell}>
                  <Text>{lp.competencyFocus}</Text>
                </View>
              </View>

              {/* Brief Description */}
              <View style={styles.tableRow} wrap={false}>
                <View style={styles.labelCell}>
                  <Text>Brief Description of the Lesson</Text>
                </View>
                <View style={styles.valueCell}>
                  <Text>{lp.briefDescription}</Text>
                </View>
              </View>

              {/* Teaching aids */}
              <View style={styles.tableRow} wrap={false}>
                <View style={styles.labelCell}>
                  <Text>Teaching aids</Text>
                </View>
                <View style={styles.valueCell}>
                  <Text>{lp.teachingAids.join(", ")}</Text>
                </View>
              </View>

              {/* Teaching Method / Pedagogy */}
              <View style={styles.tableRow} wrap={false}>
                <View style={styles.labelCell}>
                  <Text>Teaching Method / Pedagogy</Text>
                </View>
                <View style={styles.valueCell}>
                  <Text>{lp.teachingMethods.join(", ")}</Text>
                </View>
              </View>

              {/* Procedure */}
              <View style={styles.tableRow} wrap={false}>
                <View style={styles.labelCell}>
                  <Text>Procedure</Text>
                </View>
                <View style={styles.valueCell}>
                  {lp.procedure.map((step, i) => (
                    <Text key={i} style={styles.procedureStep}>{step}</Text>
                  ))}
                </View>
              </View>

              {/* Supplemental activities */}
              <View style={styles.tableRow} wrap={false}>
                <View style={styles.labelCell}>
                  <Text>Supplemental activities</Text>
                </View>
                <View style={styles.valueCell}>
                  {lp.supplementalActivities.map((act, i) => (
                    <Text key={i} style={styles.procedureStep}>{act}</Text>
                  ))}
                </View>
              </View>

              {/* Expected outcome */}
              <View style={styles.tableRow} wrap={false}>
                <View style={styles.labelCell}>
                  <Text>Expected outcome</Text>
                </View>
                <View style={styles.valueCell}>
                  <Text>{lp.expectedOutcome}</Text>
                </View>
              </View>

              {/* Student deliverables */}
              <View style={styles.tableRow} wrap={false}>
                <View style={styles.labelCell}>
                  <Text>Student deliverables</Text>
                </View>
                <View style={styles.valueCell}>
                  <Text>{lp.studentDeliverables}</Text>
                </View>
              </View>

              {/* Assessments */}
              <View style={styles.tableRow} wrap={false}>
                <View style={styles.labelCell}>
                  <Text>Assessments</Text>
                </View>
                <View style={styles.valueCell}>
                  <Text>{lp.assessments}</Text>
                </View>
              </View>
            </View>
          </View>
        ))}
      </Page>
    </Document>
  );
};
