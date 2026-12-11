import { jsPDF } from 'jspdf';
import type { AnalysisResult } from '../types';

export function downloadAnalysisPdfReport(analysis: AnalysisResult): void {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 48;
  const maxWidth = pageWidth - margin * 2;
  let y = 52;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 52) {
      doc.addPage();
      y = 52;
    }
  };

  const addWrappedText = (text: string, fontSize: number, color: [number, number, number], lineGap = 15) => {
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(text, maxWidth) as string[];
    for (const line of lines) {
      ensureSpace(lineGap);
      doc.text(line, margin, y);
      y += lineGap;
    }
  };

  // Header Banner
  doc.setFillColor(37, 99, 235);
  doc.rect(0, 0, pageWidth, 86, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.text('SkillMatch AI — Resume Compatibility Report', margin, 42);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(224, 231, 255);
  doc.text(
    `Role: ${analysis.jobRole}   |   Resume: ${analysis.resumeFilename}   |   Generated: ${new Date(
      analysis.createdAt
    ).toLocaleDateString()}`,
    margin,
    64
  );

  y = 116;

  // Score Summary Box
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, maxWidth, 68, 6, 6, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(26);
  doc.setTextColor(37, 99, 235);
  doc.text(`${analysis.overallScore}%`, margin + 18, y + 40);

  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('Overall Job Compatibility Score', margin + 100, y + 28);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `Matched ${analysis.matchedCount} of ${analysis.requiredCount} required skills · Engine: ${
      analysis.analysisEngine === 'gemini-ai' ? 'Gemini AI + Deterministic Scoring' : 'NLP Taxonomy Engine'
    }`,
    margin + 100,
    y + 46
  );
  y += 92;

  // Executive Summary
  doc.setFont('helvetica', 'bold');
  addWrappedText('Analysis Summary', 13, [15, 23, 42], 18);
  doc.setFont('helvetica', 'normal');
  addWrappedText(analysis.summary, 10, [51, 65, 85], 15);
  y += 10;

  // Matching Skills
  ensureSpace(40);
  doc.setFont('helvetica', 'bold');
  addWrappedText(`Matching Skills (${analysis.matchingSkills.length})`, 12, [22, 163, 74], 16);
  doc.setFont('helvetica', 'normal');
  addWrappedText(
    analysis.matchingSkills.length > 0 ? analysis.matchingSkills.join(', ') : 'None detected.',
    10,
    [51, 65, 85],
    14
  );
  y += 10;

  // Missing Skills
  ensureSpace(40);
  doc.setFont('helvetica', 'bold');
  addWrappedText(`Missing Skills (${analysis.missingSkills.length})`, 12, [220, 38, 38], 16);
  doc.setFont('helvetica', 'normal');
  addWrappedText(
    analysis.missingSkills.length > 0
      ? analysis.missingSkills.join(', ')
      : 'All required skills in the job description were found in the resume.',
    10,
    [51, 65, 85],
    14
  );
  y += 10;

  // Additional Skills
  ensureSpace(40);
  doc.setFont('helvetica', 'bold');
  addWrappedText(`Additional Resume Skills (${analysis.additionalSkills.length})`, 12, [109, 40, 217], 16);
  doc.setFont('helvetica', 'normal');
  addWrappedText(
    analysis.additionalSkills.length > 0 ? analysis.additionalSkills.join(', ') : 'None.',
    10,
    [51, 65, 85],
    14
  );
  y += 14;

  // Learning Roadmap for Missing Skills
  if (analysis.recommendations.length > 0) {
    ensureSpace(50);
    doc.setFont('helvetica', 'bold');
    addWrappedText('Personalized Learning Roadmap', 13, [15, 23, 42], 18);
    y += 4;

    for (const rec of analysis.recommendations) {
      ensureSpace(85);
      doc.setFont('helvetica', 'bold');
      addWrappedText(`${rec.skill} (${rec.category} · Est. ${rec.estimatedWeeks} weeks)`, 11, [37, 99, 235], 15);
      doc.setFont('helvetica', 'normal');
      addWrappedText(`Why it matters: ${rec.whyItMatters}`, 9.5, [51, 65, 85], 13);
      addWrappedText(`Topics: ${rec.learningTopics.join(' · ')}`, 9.5, [71, 85, 105], 13);
      rec.roadmapSteps.forEach((step, idx) => {
        addWrappedText(`  ${idx + 1}. ${step}`, 9.5, [51, 65, 85], 13);
      });
      y += 8;
    }
  }

  const safeSlug = analysis.jobRole.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 32);
  doc.save(`skillmatch-${safeSlug}-report.pdf`);
}
