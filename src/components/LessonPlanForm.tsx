import React, { useState } from "react";
import { LessonPlan } from "../types";
import { Plus, Trash2, ChevronDown, ChevronUp } from "lucide-react";

interface LessonPlanFormProps {
  plan: LessonPlan;
  onChange: (updatedPlan: LessonPlan) => void;
}

export const LessonPlanForm: React.FC<LessonPlanFormProps> = ({
  plan,
  onChange,
}) => {
  const [activeSection, setActiveSection] = useState<string>("general");

  const toggleSection = (section: string) => {
    setActiveSection(activeSection === section ? "" : section);
  };

  const handleTextChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    onChange({
      ...plan,
      [name]: value,
    });
  };

  // Generic Array Item Handlers
  const handleArrayItemChange = (
    key: keyof LessonPlan,
    index: number,
    value: string
  ) => {
    const arr = [...(plan[key] as string[])];
    arr[index] = value;
    onChange({
      ...plan,
      [key]: arr,
    });
  };

  const addArrayItem = (key: keyof LessonPlan) => {
    const arr = [...(plan[key] as string[]), ""];
    onChange({
      ...plan,
      [key]: arr,
    });
  };

  const removeArrayItem = (key: keyof LessonPlan, index: number) => {
    const arr = [...(plan[key] as string[])];
    arr.splice(index, 1);
    onChange({
      ...plan,
      [key]: arr,
    });
  };

  // Helper render for collapsible sections
  const renderSectionHeader = (id: string, title: string) => {
    const isOpen = activeSection === id;
    return (
      <button
        type="button"
        onClick={() => toggleSection(id)}
        className="section-header-btn"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          padding: "1rem",
          background: "rgba(255, 255, 255, 0.03)",
          border: "1px solid var(--panel-border)",
          borderRadius: "var(--radius-sm)",
          color: "var(--text-primary)",
          fontSize: "1rem",
          fontWeight: 600,
          cursor: "pointer",
          marginBottom: "0.5rem",
          textAlign: "left",
          transition: "background 0.2s",
        }}
      >
        <span>{title}</span>
        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>
    );
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      {/* 1. General Details */}
      <div>
        {renderSectionHeader("general", "1. General Information")}
        {activeSection === "general" && (
          <div style={{ padding: "0.75rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div className="form-group">
                <label className="form-label">Board</label>
                <input
                  type="text"
                  name="board"
                  value={plan.board}
                  onChange={handleTextChange}
                  className="form-input"
                  placeholder="e.g. CBSE"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Class</label>
                <input
                  type="text"
                  name="class"
                  value={plan.class}
                  onChange={handleTextChange}
                  className="form-input"
                  placeholder="e.g. V, VI"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Subject</label>
              <input
                type="text"
                name="subject"
                value={plan.subject}
                onChange={handleTextChange}
                className="form-input"
                placeholder="e.g. English Language"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Chapter Name & Info</label>
              <textarea
                name="chapterName"
                value={plan.chapterName}
                onChange={handleTextChange}
                className="form-input"
                style={{ minHeight: "60px" }}
                placeholder="e.g. Chapter 1: Sentences (Buffer period for test)"
              />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div className="form-group">
                <label className="form-label">Date / Week</label>
                <input
                  type="text"
                  name="dateRange"
                  value={plan.dateRange}
                  onChange={handleTextChange}
                  className="form-input"
                  placeholder="e.g. 15/06/26 TO 19/06/26"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Time Allocated</label>
                <input
                  type="text"
                  name="timeAllocated"
                  value={plan.timeAllocated}
                  onChange={handleTextChange}
                  className="form-input"
                  placeholder="e.g. 5 Periods"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 2. Objectives & Outcomes */}
      <div>
        {renderSectionHeader("objectives", "2. Objectives & Learning Outcomes")}
        {activeSection === "objectives" && (
          <div style={{ padding: "0.75rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div className="form-group">
              <label className="form-label">Prerequisite Knowledge</label>
              <textarea
                name="prerequisiteKnowledge"
                value={plan.prerequisiteKnowledge}
                onChange={handleTextChange}
                className="form-textarea"
                placeholder="What should the students already know?"
              />
            </div>

            {/* Objectives */}
            <div className="form-group">
              <div className="form-label">
                <span>Objectives</span>
                <button
                  type="button"
                  onClick={() => addArrayItem("objectives")}
                  className="btn btn-secondary"
                  style={{ padding: "0.25rem 0.5rem", fontSize: "0.8rem" }}
                >
                  <Plus size={14} /> Add Objective
                </button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {plan.objectives.map((obj, idx) => (
                  <div key={idx} style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                    <input
                      type="text"
                      value={obj}
                      onChange={(e) =>
                        handleArrayItemChange("objectives", idx, e.target.value)
                      }
                      className="form-input"
                      style={{ flex: 1 }}
                      placeholder={`Objective #${idx + 1}`}
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem("objectives", idx)}
                      className="btn btn-danger"
                      style={{ padding: "0.6rem" }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
                {plan.objectives.length === 0 && (
                  <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontStyle: "italic" }}>
                    No objectives added yet.
                  </div>
                )}
              </div>
            </div>

            {/* Learning Outcomes */}
            <div className="form-group">
              <div className="form-label">
                <span>Learning Outcomes</span>
                <button
                  type="button"
                  onClick={() => addArrayItem("learningOutcomes")}
                  className="btn btn-secondary"
                  style={{ padding: "0.25rem 0.5rem", fontSize: "0.8rem" }}
                >
                  <Plus size={14} /> Add Outcome
                </button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {plan.learningOutcomes.map((out, idx) => (
                  <div key={idx} style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                    <input
                      type="text"
                      value={out}
                      onChange={(e) =>
                        handleArrayItemChange("learningOutcomes", idx, e.target.value)
                      }
                      className="form-input"
                      style={{ flex: 1 }}
                      placeholder={`Outcome #${idx + 1}`}
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem("learningOutcomes", idx)}
                      className="btn btn-danger"
                      style={{ padding: "0.6rem" }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
                {plan.learningOutcomes.length === 0 && (
                  <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontStyle: "italic" }}>
                    No learning outcomes added yet.
                  </div>
                )}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Competency Focus</label>
              <textarea
                name="competencyFocus"
                value={plan.competencyFocus}
                onChange={handleTextChange}
                className="form-textarea"
                placeholder="Skills/competency being focused on..."
              />
            </div>
          </div>
        )}
      </div>

      {/* 3. Materials & Pedagogy */}
      <div>
        {renderSectionHeader("pedagogy", "3. Methodology & Teaching Aids")}
        {activeSection === "pedagogy" && (
          <div style={{ padding: "0.75rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div className="form-group">
              <label className="form-label">Brief Description of the Lesson</label>
              <textarea
                name="briefDescription"
                value={plan.briefDescription}
                onChange={handleTextChange}
                className="form-textarea"
                placeholder="Short summary of what is taught..."
              />
            </div>

            {/* Teaching Aids */}
            <div className="form-group">
              <div className="form-label">
                <span>Teaching Aids</span>
                <button
                  type="button"
                  onClick={() => addArrayItem("teachingAids")}
                  className="btn btn-secondary"
                  style={{ padding: "0.25rem 0.5rem", fontSize: "0.8rem" }}
                >
                  <Plus size={14} /> Add Aid
                </button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {plan.teachingAids.map((aid, idx) => (
                  <div key={idx} style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                    <input
                      type="text"
                      value={aid}
                      onChange={(e) =>
                        handleArrayItemChange("teachingAids", idx, e.target.value)
                      }
                      className="form-input"
                      style={{ flex: 1 }}
                      placeholder="e.g. Textbooks, Board"
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem("teachingAids", idx)}
                      className="btn btn-danger"
                      style={{ padding: "0.6rem" }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
                {plan.teachingAids.length === 0 && (
                  <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontStyle: "italic" }}>
                    No teaching aids added yet.
                  </div>
                )}
              </div>
            </div>

            {/* Teaching Methods */}
            <div className="form-group">
              <div className="form-label">
                <span>Teaching Methods / Pedagogy</span>
                <button
                  type="button"
                  onClick={() => addArrayItem("teachingMethods")}
                  className="btn btn-secondary"
                  style={{ padding: "0.25rem 0.5rem", fontSize: "0.8rem" }}
                >
                  <Plus size={14} /> Add Method
                </button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {plan.teachingMethods.map((m, idx) => (
                  <div key={idx} style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                    <input
                      type="text"
                      value={m}
                      onChange={(e) =>
                        handleArrayItemChange("teachingMethods", idx, e.target.value)
                      }
                      className="form-input"
                      style={{ flex: 1 }}
                      placeholder="e.g. Discussion, Peer learning"
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem("teachingMethods", idx)}
                      className="btn btn-danger"
                      style={{ padding: "0.6rem" }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
                {plan.teachingMethods.length === 0 && (
                  <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontStyle: "italic" }}>
                    No teaching methods added yet.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 4. Procedure & Activities */}
      <div>
        {renderSectionHeader("procedure", "4. Procedure & Activities")}
        {activeSection === "procedure" && (
          <div style={{ padding: "0.75rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {/* Procedure steps */}
            <div className="form-group">
              <div className="form-label">
                <span>Procedure Steps / Periods</span>
                <button
                  type="button"
                  onClick={() => addArrayItem("procedure")}
                  className="btn btn-secondary"
                  style={{ padding: "0.25rem 0.5rem", fontSize: "0.8rem" }}
                >
                  <Plus size={14} /> Add Step
                </button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {plan.procedure.map((step, idx) => (
                  <div key={idx} style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start" }}>
                    <textarea
                      value={step}
                      onChange={(e) =>
                        handleArrayItemChange("procedure", idx, e.target.value)
                      }
                      className="form-textarea"
                      style={{ flex: 1, minHeight: "60px" }}
                      placeholder={`Step / Period details #${idx + 1}`}
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem("procedure", idx)}
                      className="btn btn-danger"
                      style={{ padding: "0.6rem", marginTop: "2px" }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
                {plan.procedure.length === 0 && (
                  <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontStyle: "italic" }}>
                    No procedure steps added yet.
                  </div>
                )}
              </div>
            </div>

            {/* Supplemental Activities */}
            <div className="form-group">
              <div className="form-label">
                <span>Supplemental Activities</span>
                <button
                  type="button"
                  onClick={() => addArrayItem("supplementalActivities")}
                  className="btn btn-secondary"
                  style={{ padding: "0.25rem 0.5rem", fontSize: "0.8rem" }}
                >
                  <Plus size={14} /> Add Activity
                </button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {plan.supplementalActivities.map((act, idx) => (
                  <div key={idx} style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start" }}>
                    <textarea
                      value={act}
                      onChange={(e) =>
                        handleArrayItemChange("supplementalActivities", idx, e.target.value)
                      }
                      className="form-textarea"
                      style={{ flex: 1, minHeight: "60px" }}
                      placeholder={`Supplemental activity #${idx + 1}`}
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem("supplementalActivities", idx)}
                      className="btn btn-danger"
                      style={{ padding: "0.6rem", marginTop: "2px" }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
                {plan.supplementalActivities.length === 0 && (
                  <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontStyle: "italic" }}>
                    No supplemental activities added yet.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 5. Outcomes & Assessments */}
      <div>
        {renderSectionHeader("evaluation", "5. Deliverables & Assessments")}
        {activeSection === "evaluation" && (
          <div style={{ padding: "0.75rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div className="form-group">
              <label className="form-label">Expected Outcome</label>
              <textarea
                name="expectedOutcome"
                value={plan.expectedOutcome}
                onChange={handleTextChange}
                className="form-textarea"
                placeholder="What is the expected student outcome?"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Student Deliverables</label>
              <textarea
                name="studentDeliverables"
                value={plan.studentDeliverables}
                onChange={handleTextChange}
                className="form-textarea"
                placeholder="What deliverables must students complete?"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Assessments</label>
              <textarea
                name="assessments"
                value={plan.assessments}
                onChange={handleTextChange}
                className="form-textarea"
                placeholder="How will student learning be assessed?"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
