"use client";

import { useState, useEffect } from "react";
import { LessonPlan } from "../types";
import { initialLessonPlans } from "../data/mockData";
import { LessonPlanForm } from "../components/LessonPlanForm";
import { LessonPlanPreview } from "../components/LessonPlanPreview";
import { PDFDocument } from "../components/PDFDocument";
import { pdf } from "@react-pdf/renderer";
import {
  FileDown,
  Plus,
  Trash2,
  Image as ImageIcon,
  Sun,
  Moon,
  ArrowUp,
  ArrowDown,
  Sparkles,
  BookOpen,
} from "lucide-react";

export default function Home() {
  const [lessonPlans, setLessonPlans] = useState<LessonPlan[]>(initialLessonPlans);
  const [activePlanId, setActivePlanId] = useState<string>(initialLessonPlans[0].id);
  const [logoDataUrl, setLogoDataUrl] = useState<string>("");
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isMounted, setIsMounted] = useState<boolean>(false);

  // Mark component as mounted for client-side library safety
  useEffect(() => {
    setIsMounted(true);
    
    // Load default logo to Base64 to ensure embedding in client-side PDF
    const loadDefaultLogo = async () => {
      try {
        const response = await fetch("/mahendra_memorial_school_logo.png");
        if (response.ok) {
          const blob = await response.blob();
          const reader = new FileReader();
          reader.onloadend = () => {
            setLogoDataUrl(reader.result as string);
          };
          reader.readAsDataURL(blob);
        }
      } catch (err) {
        console.error("Failed to load default school logo as base64", err);
      }
    };
    loadDefaultLogo();
  }, []);

  // Theme Toggle
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (typeof window !== "undefined") {
      document.body.classList.toggle("light-theme", isDarkMode); // since isDarkMode state transitions in next render
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (isDarkMode) {
        document.body.classList.remove("light-theme");
      } else {
        document.body.classList.add("light-theme");
      }
    }
  }, [isDarkMode]);

  // Active Plan Object Helper
  const activePlan = lessonPlans.find((p) => p.id === activePlanId) || lessonPlans[0];

  const handleUpdatePlan = (updatedPlan: LessonPlan) => {
    setLessonPlans(
      lessonPlans.map((lp) => (lp.id === updatedPlan.id ? updatedPlan : lp))
    );
  };

  // Add new Lesson Plan with default empty template
  const handleAddNewPlan = () => {
    const newId = `lp-${Date.now()}`;
    const newPlan: LessonPlan = {
      id: newId,
      board: "CBSE",
      class: "V",
      subject: "New Subject",
      chapterName: "New Chapter Name",
      dateRange: "DD/MM/YY TO DD/MM/YY",
      timeAllocated: "5 Periods",
      prerequisiteKnowledge: "",
      objectives: ["Objective 1"],
      learningOutcomes: ["Outcome 1"],
      competencyFocus: "",
      briefDescription: "",
      teachingAids: ["Black Board"],
      teachingMethods: ["Discussion"],
      procedure: ["Period 1: Introduction", "Period 2: Discussion"],
      supplementalActivities: [],
      expectedOutcome: "",
      studentDeliverables: "",
      assessments: "",
    };

    setLessonPlans([...lessonPlans, newPlan]);
    setActivePlanId(newId);
  };

  // Delete Lesson Plan
  const handleDeletePlan = (idToDelete: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (lessonPlans.length <= 1) {
      alert("You must keep at least one lesson plan in the list.");
      return;
    }
    const confirmed = window.confirm("Are you sure you want to delete this lesson plan?");
    if (!confirmed) return;

    const filtered = lessonPlans.filter((lp) => lp.id !== idToDelete);
    setLessonPlans(filtered);

    // If deleting the active plan, switch active tab
    if (activePlanId === idToDelete) {
      setActivePlanId(filtered[0].id);
    }
  };

  // Reorder Plans
  const movePlan = (index: number, direction: "up" | "down", e: React.MouseEvent) => {
    e.stopPropagation();
    const newIndex = direction === "up" ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= lessonPlans.length) return;

    const updated = [...lessonPlans];
    const temp = updated[index];
    updated[index] = updated[newIndex];
    updated[newIndex] = temp;
    setLessonPlans(updated);
  };

  // Custom Logo Upload
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoDataUrl(reader.result as string);
      };
      reader.readAsDataURL(files[0]);
    }
  };

  // PDF Generation Trigger
  const downloadPdf = async (plansToDownload: LessonPlan[], filename: string) => {
    if (!isMounted) return;
    setIsGenerating(true);
    try {
      // Render PDF document to blob
      const doc = <PDFDocument lessonPlans={plansToDownload} logoDataUrl={logoDataUrl} />;
      const blob = await pdf(doc).toBlob();
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      
      // Append to body, click to trigger download, and clean up link
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Cleanup
      setTimeout(() => URL.revokeObjectURL(url), 100);
    } catch (error) {
      console.error("Failed to generate PDF document", error);
      alert("Error compiling PDF. Please verify your form input details.");
    } finally {
      setIsGenerating(false);
    }
  };

  if (!isMounted) {
    return (
      <div style={{
        display: "flex",
        height: "100vh",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #090d1a 0%, #030712 100%)",
        color: "#ffffff"
      }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
          <Sparkles className="animate-spin" size={40} style={{ color: "#6366f1" }} />
          <p style={{ fontFamily: "Outfit, sans-serif", fontSize: "1.2rem" }}>Initializing Builder...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden" }}>
      {/* Header Bar */}
      <header className="glass-panel" style={{
        margin: "0.75rem",
        padding: "1rem 1.5rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderRadius: "var(--radius-md)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div style={{
            background: "var(--primary-light)",
            padding: "0.5rem",
            borderRadius: "var(--radius-sm)",
            color: "var(--primary)"
          }}>
            <BookOpen size={24} />
          </div>
          <div>
            <h1 style={{ fontSize: "1.3rem", color: "var(--text-primary)" }}>Mahendra Memorial School</h1>
            <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>CBSE Lesson Plan PDF Compiler</p>
          </div>
        </div>

        {/* Global Toolbar */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          {/* Theme Selector */}
          <button
            onClick={toggleTheme}
            className="btn btn-secondary btn-icon"
            title="Toggle Light/Dark Theme"
          >
            {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Logo Upload Box */}
          <label className="btn btn-secondary" style={{ cursor: "pointer" }}>
            <ImageIcon size={16} />
            <span>Change Logo</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              style={{ display: "none" }}
            />
          </label>

          {/* Download Compiled PDF */}
          <button
            onClick={() => downloadPdf(lessonPlans, "Lesson_Plans_All.pdf")}
            disabled={isGenerating}
            className="btn btn-primary"
            style={{ opacity: isGenerating ? 0.7 : 1 }}
          >
            <FileDown size={16} />
            <span>{isGenerating ? "Compiling..." : "Export All plans"}</span>
          </button>
        </div>
      </header>

      {/* Main Workspace Layout */}
      <div style={{
        flex: 1,
        display: "grid",
        gridTemplateColumns: "1fr",
        padding: "0 0.75rem 0.75rem",
        gap: "0.75rem",
        overflow: "hidden",
      }} className="workspace-grid">


        {/* LEFT COLUMN: Sidebar Lists & Forms */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.75rem",
          overflow: "hidden",
          height: "100%"
        }}>
          {/* List Manager Panel */}
          <div className="glass-panel" style={{
            padding: "1rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
            maxHeight: "220px"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ fontSize: "0.95rem", color: "var(--text-primary)" }}>Lesson plans in Session</h2>
              <button onClick={handleAddNewPlan} className="btn btn-primary" style={{ padding: "0.4rem 0.75rem", fontSize: "0.8rem" }}>
                <Plus size={14} />
                <span>Add Class</span>
              </button>
            </div>

            {/* Sidebar list items */}
            <div style={{
              flex: 1,
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: "0.4rem",
              paddingRight: "4px"
            }}>
              {lessonPlans.map((lp, idx) => (
                <div
                  key={lp.id}
                  onClick={() => setActivePlanId(lp.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0.6rem 0.75rem",
                    borderRadius: "var(--radius-sm)",
                    cursor: "pointer",
                    background: activePlanId === lp.id ? "var(--primary-light)" : "rgba(255, 255, 255, 0.02)",
                    border: activePlanId === lp.id ? "1px solid var(--primary)" : "1px solid var(--panel-border)",
                    transition: "all var(--transition-fast)",
                  }}
                  className="list-item-hover"
                >

                  <div style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    <div style={{ fontWeight: 600, fontSize: "0.85rem", color: "var(--text-primary)" }}>
                      Class {lp.class} - {lp.subject}
                    </div>
                    <div style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
                      {lp.chapterName || "No chapter name"}
                    </div>
                  </div>

                  {/* Sidebar actions: Up, Down, Delete */}
                  <div style={{ display: "flex", alignItems: "center", gap: "0.25rem", marginLeft: "0.5rem" }} onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={(e) => movePlan(idx, "up", e)}
                      disabled={idx === 0}
                      style={{
                        padding: "0.25rem",
                        background: "transparent",
                        border: "none",
                        color: idx === 0 ? "var(--text-muted)" : "var(--text-secondary)",
                        cursor: idx === 0 ? "not-allowed" : "pointer"
                      }}
                      title="Move Up"
                    >
                      <ArrowUp size={13} />
                    </button>
                    <button
                      onClick={(e) => movePlan(idx, "down", e)}
                      disabled={idx === lessonPlans.length - 1}
                      style={{
                        padding: "0.25rem",
                        background: "transparent",
                        border: "none",
                        color: idx === lessonPlans.length - 1 ? "var(--text-muted)" : "var(--text-secondary)",
                        cursor: idx === lessonPlans.length - 1 ? "not-allowed" : "pointer"
                      }}
                      title="Move Down"
                    >
                      <ArrowDown size={13} />
                    </button>
                    <button
                      onClick={(e) => handleDeletePlan(lp.id, e)}
                      style={{
                        padding: "0.25rem",
                        background: "transparent",
                        border: "none",
                        color: "var(--danger)",
                        cursor: "pointer"
                      }}
                      title="Delete Plan"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Lesson Plan Edit Form */}
          <div className="glass-panel" style={{
            flex: 1,
            padding: "1.25rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            overflowY: "auto",
          }}>
            <div>
              <h2 style={{ fontSize: "1.1rem", marginBottom: "0.25rem", color: "var(--text-primary)" }}>
                Edit Lesson Plan
              </h2>
              <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
                Editing plan for Class {activePlan.class} : {activePlan.subject}
              </p>
            </div>
            
            <LessonPlanForm plan={activePlan} onChange={handleUpdatePlan} />
          </div>
        </div>

        {/* RIGHT COLUMN: Live Print-ready PDF Preview */}
        <div className="glass-panel" style={{
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          height: "100%"
        }}>
          {/* Preview Panel Toolbar */}
          <div style={{
            padding: "0.75rem 1.25rem",
            borderBottom: "1px solid var(--panel-border)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "rgba(255, 255, 255, 0.02)"
          }}>
            <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-secondary)" }}>
              Live A4 Preview (Active Lesson Plan)
            </span>
            <button
              onClick={() => downloadPdf([activePlan], `Lesson_Plan_Class_${activePlan.class}.pdf`)}
              className="btn btn-secondary"
              style={{ padding: "0.4rem 0.75rem", fontSize: "0.8rem" }}
            >
              <FileDown size={14} />
              <span>Export Active Plan</span>
            </button>
          </div>

          {/* Interactive Document Sheet Viewer */}
          <div className="pdf-document-preview-container">
            <LessonPlanPreview plan={activePlan} logoDataUrl={logoDataUrl} />
          </div>
        </div>
      </div>
    </div>
  );
}
