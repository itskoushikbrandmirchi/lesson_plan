import React from "react";
import { LessonPlan } from "../types";

interface LessonPlanPreviewProps {
  plan: LessonPlan;
  logoDataUrl?: string;
}

export const LessonPlanPreview: React.FC<LessonPlanPreviewProps> = ({
  plan,
  logoDataUrl,
}) => {
  const defaultLogo = "/mahendra_memorial_school_logo.png";
  const logoSrc = logoDataUrl || defaultLogo;

  return (
    <div className="pdf-page-preview">
      {/* Header Container */}
      <div
        style={{
          border: "1px solid black",
          marginBottom: "15px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            padding: "10px 5px 5px",
            textAlign: "center",
            fontFamily: "'Times New Roman', Times, serif",
            fontWeight: "bold",
            fontSize: "16pt",
            textDecoration: "underline",
          }}
        >
          MAHENDRA MEMORIAL SCHOOL (CBSE)
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            padding: "5px 0 8px",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            alt="School Logo"
            style={{ width: "100px", height: "100px", objectFit: "contain" }}
          />
        </div>

        <div
          style={{
            paddingLeft: "10px",
            paddingBottom: "8px",
            fontSize: "11pt",
            fontWeight: "bold",
          }}
        >
          Lesson Plan (2026-2027)
        </div>

        {/* Board, Class, Subject Info Row */}
        <div
          style={{
            display: "flex",
            borderTop: "1px solid black",
          }}
        >
          <div
            style={{
              width: "30%",
              padding: "6px",
              borderRight: "1px solid black",
            }}
          >
            <strong>Board:</strong> {plan.board}
          </div>
          <div
            style={{
              width: "30%",
              padding: "6px",
              borderRight: "1px solid black",
            }}
          >
            <strong>Class:</strong> {plan.class}
          </div>
          <div
            style={{
              width: "40%",
              padding: "6px",
            }}
          >
            <strong>Subject:</strong> {plan.subject}
          </div>
        </div>

        {/* Chapter Name Info Row */}
        <div
          style={{
            borderTop: "1px solid black",
            padding: "6px",
          }}
        >
          <strong>Chapter Name:</strong> {plan.chapterName}
        </div>

        {/* Date Info Row */}
        <div
          style={{
            borderTop: "1px solid black",
            padding: "6px",
          }}
        >
          <strong>Date:</strong> {plan.dateRange}
        </div>
      </div>

      {/* Main Details Table */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "10px",
          fontSize: "11pt",
          fontFamily: "'Times New Roman', Times, serif",
        }}
      >
        <tbody>
          {/* Time Allocated */}
          <tr>
            <td style={{ width: "28%", fontWeight: "bold" }}>Time allocated for the lesson</td>
            <td style={{ width: "72%" }}>{plan.timeAllocated}</td>
          </tr>

          {/* Prerequisite Knowledge */}
          <tr>
            <td style={{ fontWeight: "bold" }}>Prerequisite knowledge</td>
            <td>{plan.prerequisiteKnowledge}</td>
          </tr>

          {/* Objectives */}
          <tr>
            <td style={{ fontWeight: "bold" }}>Objectives</td>
            <td>
              <ul style={{ margin: 0, paddingLeft: "15px" }}>
                {plan.objectives.map((obj, i) => (
                  <li key={i} style={{ marginBottom: "2px" }}>
                    {obj}
                  </li>
                ))}
              </ul>
            </td>
          </tr>

          {/* Learning Outcomes */}
          <tr>
            <td style={{ fontWeight: "bold" }}>Learning Outcomes</td>
            <td>
              <ul style={{ margin: 0, paddingLeft: "15px" }}>
                {plan.learningOutcomes.map((out, i) => (
                  <li key={i} style={{ marginBottom: "2px" }}>
                    {out}
                  </li>
                ))}
              </ul>
            </td>
          </tr>

          {/* Competency Focus */}
          <tr>
            <td style={{ fontWeight: "bold" }}>Competency Focus</td>
            <td>{plan.competencyFocus}</td>
          </tr>

          {/* Brief Description */}
          <tr>
            <td style={{ fontWeight: "bold" }}>Brief Description of the Lesson</td>
            <td>{plan.briefDescription}</td>
          </tr>

          {/* Teaching Aids */}
          <tr>
            <td style={{ fontWeight: "bold" }}>Teaching aids</td>
            <td>{plan.teachingAids.join(", ")}</td>
          </tr>

          {/* Teaching Method */}
          <tr>
            <td style={{ fontWeight: "bold" }}>Teaching Method / Pedagogy</td>
            <td>{plan.teachingMethods.join(", ")}</td>
          </tr>

          {/* Procedure */}
          <tr>
            <td style={{ fontWeight: "bold" }}>Procedure</td>
            <td>
              {plan.procedure.map((step, i) => (
                <div key={i} style={{ marginBottom: "5px" }}>
                  {step}
                </div>
              ))}
            </td>
          </tr>

          {/* Supplemental activities */}
          <tr>
            <td style={{ fontWeight: "bold" }}>Supplemental activities</td>
            <td>
              {plan.supplementalActivities.map((act, i) => (
                <div key={i} style={{ marginBottom: "5px" }}>
                  {act}
                </div>
              ))}
            </td>
          </tr>

          {/* Expected Outcome */}
          <tr>
            <td style={{ fontWeight: "bold" }}>Expected outcome</td>
            <td>{plan.expectedOutcome}</td>
          </tr>

          {/* Student Deliverables */}
          <tr>
            <td style={{ fontWeight: "bold" }}>Student deliverables</td>
            <td>{plan.studentDeliverables}</td>
          </tr>

          {/* Assessments */}
          <tr>
            <td style={{ fontWeight: "bold" }}>Assessments</td>
            <td>{plan.assessments}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};
