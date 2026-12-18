import { jsPDF } from 'jspdf';
import { ResumeData } from '../types/resume';
import { loadImageAsJpegDataUrl } from './imageHelper';

export const downloadResumePdf = async (data: ResumeData): Promise<void> => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 16;
  const marginTop = 16;
  const marginBottom = 16;
  const contentWidth = pageWidth - marginX * 2;

  let y = marginTop;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - marginBottom) {
      doc.addPage();
      y = marginTop;
    }
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(29, 78, 216); // Blue-700
    doc.text(title, marginX, y);
    y += 2;
    doc.setDrawColor(226, 232, 240); // Slate-200
    doc.setLineWidth(0.35);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 5.5;
  };

  const drawWrappedText = (
    text: string,
    fontSize: number,
    color: [number, number, number],
    fontStyle: 'normal' | 'bold' = 'normal',
    lineHeightMm = 5,
    maxWidth = contentWidth
  ) => {
    doc.setFont('helvetica', fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(text, maxWidth) as string[];
    for (const line of lines) {
      ensureSpace(lineHeightMm + 1);
      doc.text(line, marginX, y);
      y += lineHeightMm;
    }
  };

  const photoDataUrl = data.personal.photo
    ? await loadImageAsJpegDataUrl(data.personal.photo)
    : null;
  const photoSizeMm = 23;
  const headerMaxWidth = photoDataUrl
    ? contentWidth - photoSizeMm - 6
    : contentWidth;
  const headerTopY = marginTop - 2;

  if (photoDataUrl) {
    const photoX = pageWidth - marginX - photoSizeMm;
    doc.addImage(photoDataUrl, 'JPEG', photoX, headerTopY, photoSizeMm, photoSizeMm);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.3);
    doc.rect(photoX, headerTopY, photoSizeMm, photoSizeMm);
  }

  // Header: Full Name + Contact Info
  const fullName = data.personal.fullName.trim() || 'Resume';
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(15, 23, 42); // Slate-900
  const nameLines = doc.splitTextToSize(fullName, headerMaxWidth) as string[];
  for (const line of nameLines) {
    doc.text(line, marginX, y);
    y += 7;
  }

  const contactItems = [
    data.personal.email.trim(),
    data.personal.phone.trim(),
    data.personal.address.trim(),
  ].filter(Boolean);

  if (contactItems.length > 0) {
    drawWrappedText(
      contactItems.join('  ·  '),
      9.5,
      [71, 85, 105],
      'normal',
      4.5,
      headerMaxWidth
    );
  }

  if (photoDataUrl) {
    y = Math.max(y, headerTopY + photoSizeMm + 3);
  } else {
    y += 1;
  }

  doc.setDrawColor(37, 99, 235); // Blue-600
  doc.setLineWidth(0.8);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 8;

  // Career Objective
  if (data.careerObjective.trim()) {
    drawSectionHeading('Career Objective');
    drawWrappedText(
      data.careerObjective.trim(),
      10,
      [51, 65, 85],
      'normal',
      4.8
    );
    y += 4.5;
  }

  // Education
  const filledEducation = data.education.filter(
    (e) =>
      e.collegeName.trim() ||
      e.degree.trim() ||
      e.yearOfPassing.trim() ||
      e.grade.trim()
  );

  if (filledEducation.length > 0) {
    drawSectionHeading('Education');
    for (const edu of filledEducation) {
      ensureSpace(12);
      const degree = edu.degree.trim() || 'Degree / Course';
      const year = edu.yearOfPassing.trim();

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(15, 23, 42);
      const degreeMaxWidth = year ? contentWidth - 28 : contentWidth;
      const degreeLines = doc.splitTextToSize(degree, degreeMaxWidth) as string[];
      doc.text(degreeLines[0] || '', marginX, y);

      if (year) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9.5);
        doc.setTextColor(30, 41, 59);
        doc.text(year, pageWidth - marginX, y, { align: 'right' });
      }
      y += 4.6;

      for (let i = 1; i < degreeLines.length; i++) {
        ensureSpace(5);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.setTextColor(15, 23, 42);
        doc.text(degreeLines[i], marginX, y);
        y += 4.6;
      }

      const college = edu.collegeName.trim();
      const grade = edu.grade.trim();
      if (college || grade) {
        ensureSpace(5);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(71, 85, 105);
        if (college) {
          const collegeMaxWidth = grade ? contentWidth - 36 : contentWidth;
          const collegeLines = doc.splitTextToSize(
            college,
            collegeMaxWidth
          ) as string[];
          doc.text(collegeLines[0] || '', marginX, y);
        }
        if (grade) {
          doc.text(grade, pageWidth - marginX, y, { align: 'right' });
        }
        y += 5;
      }
      y += 2;
    }
    y += 2.5;
  }

  // Skills
  if (data.technicalSkills.length > 0 || data.softSkills.length > 0) {
    drawSectionHeading('Skills');
    if (data.technicalSkills.length > 0) {
      drawWrappedText(
        `Technical Skills: ${data.technicalSkills.join(', ')}`,
        10,
        [51, 65, 85],
        'normal',
        4.8
      );
      y += 1.5;
    }
    if (data.softSkills.length > 0) {
      drawWrappedText(
        `Soft Skills: ${data.softSkills.join(', ')}`,
        10,
        [51, 65, 85],
        'normal',
        4.8
      );
      y += 1.5;
    }
    y += 3.5;
  }

  // Projects
  const filledProjects = data.projects.filter(
    (p) => p.title.trim() || p.description.trim()
  );

  if (filledProjects.length > 0) {
    drawSectionHeading('Projects');
    for (const project of filledProjects) {
      ensureSpace(11);
      drawWrappedText(
        project.title.trim() || 'Untitled Project',
        10,
        [15, 23, 42],
        'bold',
        4.8
      );
      if (project.description.trim()) {
        drawWrappedText(
          project.description.trim(),
          9.5,
          [51, 65, 85],
          'normal',
          4.6
        );
      }
      y += 3;
    }
    y += 1.5;
  }

  // Work Experience & Internships
  const filledExperience = data.experience.filter(
    (e) =>
      e.role.trim() ||
      e.company.trim() ||
      e.duration.trim() ||
      e.description.trim()
  );

  if (filledExperience.length > 0) {
    drawSectionHeading('Work Experience & Internships');
    for (const exp of filledExperience) {
      ensureSpace(12);
      const roleTitle = [exp.role.trim() || 'Role', exp.company.trim()]
        .filter(Boolean)
        .join(' — ');
      const meta = [exp.type, exp.duration.trim()].filter(Boolean).join(' · ');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(15, 23, 42);
      const roleMaxWidth = meta ? contentWidth - 48 : contentWidth;
      const roleLines = doc.splitTextToSize(roleTitle, roleMaxWidth) as string[];
      doc.text(roleLines[0] || '', marginX, y);

      if (meta) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(100, 116, 139);
        doc.text(meta, pageWidth - marginX, y, { align: 'right' });
      }
      y += 4.8;

      for (let i = 1; i < roleLines.length; i++) {
        ensureSpace(5);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.setTextColor(15, 23, 42);
        doc.text(roleLines[i], marginX, y);
        y += 4.8;
      }

      if (exp.description.trim()) {
        drawWrappedText(
          exp.description.trim(),
          9.5,
          [51, 65, 85],
          'normal',
          4.6
        );
      }
      y += 3;
    }
  }

  const safeFileBase = (data.personal.fullName.trim() || 'My_Resume')
    .replace(/[^a-zA-Z0-9\s_-]/g, '')
    .trim()
    .replace(/\s+/g, '_');

  doc.save(`${safeFileBase || 'My_Resume'}_Resume.pdf`);
};
