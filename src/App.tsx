import { useEffect, useState } from 'react';
import {
  Download,
  Edit3,
  Eye,
  Printer,
  RotateCcw,
  Undo2,
} from 'lucide-react';
import { ResumeData } from './types/resume';
import { createEmptyResume, SAMPLE_RESUME } from './data/sampleResume';
import { ResumeForm } from './components/ResumeForm';
import { hasAnyResumeContent, ResumePreview } from './components/ResumePreview';
import { downloadResumePdf } from './utils/pdfGenerator';

const STORAGE_KEY = 'campus_resume_draft_v1';

type ViewMode = 'edit' | 'generated';
type MobileTab = 'form' | 'preview';

const loadInitialResume = (): ResumeData => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyResume();
    const parsed = JSON.parse(raw) as Partial<ResumeData>;
    const empty = createEmptyResume();
    return {
      personal: { ...empty.personal, ...(parsed.personal ?? {}) },
      careerObjective:
        typeof parsed.careerObjective === 'string'
          ? parsed.careerObjective
          : '',
      education:
        Array.isArray(parsed.education) && parsed.education.length > 0
          ? parsed.education
          : empty.education,
      technicalSkills: Array.isArray(parsed.technicalSkills)
        ? parsed.technicalSkills
        : [],
      softSkills: Array.isArray(parsed.softSkills) ? parsed.softSkills : [],
      projects:
        Array.isArray(parsed.projects) && parsed.projects.length > 0
          ? parsed.projects
          : empty.projects,
      experience:
        Array.isArray(parsed.experience) && parsed.experience.length > 0
          ? parsed.experience
          : empty.experience,
    };
  } catch {
    return createEmptyResume();
  }
};

const NAV_SECTIONS = [
  { id: 'section-personal', label: 'Personal' },
  { id: 'section-education', label: 'Education' },
  { id: 'section-skills', label: 'Skills' },
  { id: 'section-projects', label: 'Projects' },
  { id: 'section-experience', label: 'Experience' },
];

export default function App() {
  const [resumeData, setResumeData] = useState<ResumeData>(loadInitialResume);
  const [viewMode, setViewMode] = useState<ViewMode>('edit');
  const [mobileTab, setMobileTab] = useState<MobileTab>('form');
  const [validationMessage, setValidationMessage] = useState<string | null>(
    null
  );
  const [clearedBackup, setClearedBackup] = useState<ResumeData | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resumeData));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [resumeData]);

  const handleDataChange = (updated: ResumeData) => {
    setResumeData(updated);
    if (validationMessage) setValidationMessage(null);
    if (clearedBackup) setClearedBackup(null);
  };

  const handleGenerateResume = () => {
    if (!hasAnyResumeContent(resumeData)) {
      setValidationMessage(
        'Please enter at least your name or one resume section before generating your resume.'
      );
      setViewMode('edit');
      setMobileTab('form');
      return;
    }
    setValidationMessage(null);
    setViewMode('generated');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEditInformation = () => {
    setViewMode('edit');
    setMobileTab('form');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearAll = () => {
    if (hasAnyResumeContent(resumeData)) {
      setClearedBackup(resumeData);
    }
    setResumeData(createEmptyResume());
    setValidationMessage(null);
    setViewMode('edit');
    setMobileTab('form');
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleUndoClear = () => {
    if (!clearedBackup) return;
    setResumeData(clearedBackup);
    setClearedBackup(null);
    setValidationMessage(null);
  };

  const handleLoadSample = () => {
    setResumeData({
      ...SAMPLE_RESUME,
      personal: { ...SAMPLE_RESUME.personal },
      education: SAMPLE_RESUME.education.map((e) => ({ ...e })),
      technicalSkills: [...SAMPLE_RESUME.technicalSkills],
      softSkills: [...SAMPLE_RESUME.softSkills],
      projects: SAMPLE_RESUME.projects.map((p) => ({ ...p })),
      experience: SAMPLE_RESUME.experience.map((e) => ({ ...e })),
    });
    setValidationMessage(null);
    setClearedBackup(null);
  };

  const handleDownloadPdf = async () => {
    if (!hasAnyResumeContent(resumeData)) {
      setValidationMessage(
        'Please fill in your resume details (or load the sample) before downloading a PDF.'
      );
      setViewMode('edit');
      setMobileTab('form');
      return;
    }
    await downloadResumePdf(resumeData);
  };

  const handleNavSectionClick = (sectionId: string) => {
    setViewMode('edit');
    setMobileTab('form');
    setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 40);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      {/* Top Bar Contract: 3 zones (wordmark — nav links — 1 primary action) */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleEditInformation();
            }}
            className="font-display text-lg font-bold tracking-tight text-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
          >
            CampusResume
          </a>

          <nav
            aria-label="Resume Sections"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {NAV_SECTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavSectionClick(item.id)}
                className="hover:text-blue-700 hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume PDF
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1 bg-slate-50/40">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {/* Page Intro & Workspace View Switcher */}
          <div className="no-print mb-6 flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
                Student &amp; Fresher Resume Builder
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Enter your details below, preview your resume live, and download a clean PDF instantly.
              </p>
            </div>

            <div className="inline-flex self-start sm:self-auto rounded-lg border border-slate-200 bg-slate-100 p-1 shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('edit')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  viewMode === 'edit'
                    ? 'bg-white text-blue-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                Edit Details
              </button>
              <button
                type="button"
                onClick={handleGenerateResume}
                className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  viewMode === 'generated'
                    ? 'bg-white text-blue-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                Resume View
              </button>
            </div>
          </div>

          {/* Undo Clear Banner */}
          {clearedBackup && (
            <div
              role="status"
              className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-900"
            >
              <span>All resume fields were cleared.</span>
              <button
                type="button"
                onClick={handleUndoClear}
                className="inline-flex items-center gap-1.5 rounded-lg border border-blue-300 bg-white px-3 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap cursor-pointer"
              >
                <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
                Undo Clear
              </button>
            </div>
          )}

          {viewMode === 'edit' ? (
            <>
              {/* Mobile Tab Switcher (only shown below lg) */}
              <div className="no-print mb-5 flex items-center gap-2 lg:hidden">
                <button
                  type="button"
                  onClick={() => setMobileTab('form')}
                  className={`flex-1 rounded-lg border py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                    mobileTab === 'form'
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Edit Form
                </button>
                <button
                  type="button"
                  onClick={() => setMobileTab('preview')}
                  className={`flex-1 rounded-lg border py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                    mobileTab === 'preview'
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Live Preview
                </button>
              </div>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                {/* Editor Column */}
                <div
                  className={`no-print lg:col-span-6 ${
                    mobileTab === 'form' ? 'block' : 'hidden lg:block'
                  }`}
                >
                  <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
                    <ResumeForm
                      data={resumeData}
                      onChange={handleDataChange}
                      onGenerate={handleGenerateResume}
                      onClearAll={handleClearAll}
                      onLoadSample={handleLoadSample}
                      validationMessage={validationMessage}
                    />
                  </div>
                </div>

                {/* Live Preview Column */}
                <div
                  className={`lg:col-span-6 lg:sticky lg:top-20 ${
                    mobileTab === 'preview' ? 'block' : 'hidden lg:block'
                  }`}
                >
                  <div className="no-print mb-3 flex items-center justify-between gap-3">
                    <h2 className="text-sm font-semibold text-slate-700">
                      Live Resume Preview
                    </h2>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleGenerateResume}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap transition-colors cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        Full Resume View
                      </button>
                    </div>
                  </div>

                  <ResumePreview
                    data={resumeData}
                    onLoadSample={handleLoadSample}
                    compact
                  />
                </div>
              </div>
            </>
          ) : (
            /* Full Generated Resume View */
            <div className="mx-auto max-w-4xl">
              <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleEditInformation}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <Edit3 className="h-4 w-4" aria-hidden="true" />
                    Edit Information
                  </button>
                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:border-red-200 hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Clear All
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <Printer className="h-4 w-4" aria-hidden="true" />
                    Print
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download Resume PDF
                  </button>
                </div>
              </div>

              <ResumePreview data={resumeData} onLoadSample={handleLoadSample} />
            </div>
          )}
        </div>
      </main>

      <footer className="no-print border-t border-slate-200 bg-white py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 text-xs text-slate-500 sm:px-6 lg:px-8">
          <span>CampusResume — Clean Resume Builder for Students &amp; Freshers</span>
          <span>Saved temporarily in your browser</span>
        </div>
      </footer>
    </div>
  );
}
