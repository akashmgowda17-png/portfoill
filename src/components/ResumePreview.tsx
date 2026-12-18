import React, { useEffect, useState } from 'react';
import { FileText, Sparkles } from 'lucide-react';
import { ResumeData } from '../types/resume';

interface ResumePreviewProps {
  data: ResumeData;
  onLoadSample?: () => void;
  compact?: boolean;
}

export const hasAnyResumeContent = (data: ResumeData): boolean => {
  const { personal, careerObjective, education, technicalSkills, softSkills, projects, experience } = data;
  const hasPersonal = Boolean(
    personal.fullName.trim() ||
      personal.email.trim() ||
      personal.phone.trim() ||
      personal.address.trim() ||
      personal.photo.trim()
  );
  const hasObjective = Boolean(careerObjective.trim());
  const hasEducation = education.some(
    (e) => e.collegeName.trim() || e.degree.trim() || e.yearOfPassing.trim() || e.grade.trim()
  );
  const hasSkills = technicalSkills.length > 0 || softSkills.length > 0;
  const hasProjects = projects.some((p) => p.title.trim() || p.description.trim());
  const hasExperience = experience.some(
    (e) => e.role.trim() || e.company.trim() || e.duration.trim() || e.description.trim()
  );

  return (
    hasPersonal ||
    hasObjective ||
    hasEducation ||
    hasSkills ||
    hasProjects ||
    hasExperience
  );
};

export const ResumePreview: React.FC<ResumePreviewProps> = ({
  data,
  onLoadSample,
  compact = false,
}) => {
  const [imgBroken, setImgBroken] = useState(false);

  useEffect(() => {
    setImgBroken(false);
  }, [data.personal.photo]);

  const isPopulated = hasAnyResumeContent(data);

  const filledEducation = data.education.filter(
    (e) => e.collegeName.trim() || e.degree.trim() || e.yearOfPassing.trim() || e.grade.trim()
  );
  const filledProjects = data.projects.filter(
    (p) => p.title.trim() || p.description.trim()
  );
  const filledExperience = data.experience.filter(
    (e) => e.role.trim() || e.company.trim() || e.duration.trim() || e.description.trim()
  );

  const contactItems = [
    data.personal.email.trim(),
    data.personal.phone.trim(),
    data.personal.address.trim(),
  ].filter(Boolean);

  if (!isPopulated) {
    return (
      <div className="print-sheet mx-auto w-full rounded-xl border border-slate-200 bg-white p-10 text-center shadow-xs">
        <div className="mx-auto flex max-w-md flex-col items-center py-12">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <FileText className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900">
            Your Resume Preview
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            Fill in your personal details, education, skills, and projects to
            see your formatted resume appear here instantly.
          </p>
          {onLoadSample && (
            <button
              type="button"
              onClick={onLoadSample}
              className="mt-6 inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-colors cursor-pointer"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Load Sample Student Resume
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <article
      aria-label="Formatted Resume Preview"
      className={`print-sheet mx-auto w-full rounded-xl border border-slate-200 bg-white text-slate-900 shadow-xs ${
        compact ? 'p-6 sm:p-8' : 'p-8 sm:p-12'
      }`}
    >
      {/* Header / Personal Details */}
      <header className="flex items-start justify-between gap-5 border-b-2 border-blue-600 pb-4">
        <div className="min-w-0 flex-1">
          <h1
            className={`font-display font-bold tracking-tight text-slate-950 ${
              compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'
            }`}
          >
            {data.personal.fullName.trim() || 'Your Full Name'}
          </h1>

          {contactItems.length > 0 && (
            <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-600 tabular-nums">
              {contactItems.map((item, idx) => (
                <React.Fragment key={`${item}-${idx}`}>
                  {idx > 0 && (
                    <span className="text-blue-400" aria-hidden="true">
                      ·
                    </span>
                  )}
                  <span>{item}</span>
                </React.Fragment>
              ))}
            </div>
          )}
        </div>

        {data.personal.photo && !imgBroken && (
          <div
            className={`shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-50 ${
              compact ? 'h-18 w-18 sm:h-20 sm:w-20' : 'h-22 w-22 sm:h-24 sm:w-24'
            }`}
          >
            <img
              src={data.personal.photo}
              alt={`${data.personal.fullName.trim() || 'Applicant'} portrait`}
              referrerPolicy="no-referrer"
              onError={() => setImgBroken(true)}
              className="h-full w-full object-cover"
            />
          </div>
        )}
      </header>

      <div className="mt-6 space-y-6">
        {/* Career Objective */}
        {data.careerObjective.trim() && (
          <section>
            <h2 className="border-b border-slate-200 pb-1 text-sm font-bold tracking-wide text-blue-700">
              Career Objective
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700 whitespace-pre-line">
              {data.careerObjective.trim()}
            </p>
          </section>
        )}

        {/* Education */}
        {filledEducation.length > 0 && (
          <section>
            <h2 className="border-b border-slate-200 pb-1 text-sm font-bold tracking-wide text-blue-700">
              Education
            </h2>
            <div className="mt-3 space-y-3.5">
              {filledEducation.map((edu) => (
                <div
                  key={edu.id}
                  className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <div>
                    <div className="text-sm font-semibold text-slate-900">
                      {edu.degree.trim() || 'Degree / Course'}
                    </div>
                    <div className="text-sm text-slate-600">
                      {edu.collegeName.trim()}
                    </div>
                  </div>
                  <div className="text-left sm:text-right text-sm tabular-nums shrink-0">
                    {edu.yearOfPassing.trim() && (
                      <div className="font-medium text-slate-800">
                        {edu.yearOfPassing.trim()}
                      </div>
                    )}
                    {edu.grade.trim() && (
                      <div className="text-slate-600">{edu.grade.trim()}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {(data.technicalSkills.length > 0 || data.softSkills.length > 0) && (
          <section>
            <h2 className="border-b border-slate-200 pb-1 text-sm font-bold tracking-wide text-blue-700">
              Skills
            </h2>
            <div className="mt-2.5 space-y-2 text-sm text-slate-700">
              {data.technicalSkills.length > 0 && (
                <div>
                  <span className="font-semibold text-slate-900">
                    Technical Skills:{' '}
                  </span>
                  <span>{data.technicalSkills.join(', ')}</span>
                </div>
              )}
              {data.softSkills.length > 0 && (
                <div>
                  <span className="font-semibold text-slate-900">
                    Soft Skills:{' '}
                  </span>
                  <span>{data.softSkills.join(', ')}</span>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Projects */}
        {filledProjects.length > 0 && (
          <section>
            <h2 className="border-b border-slate-200 pb-1 text-sm font-bold tracking-wide text-blue-700">
              Projects
            </h2>
            <div className="mt-3 space-y-3.5">
              {filledProjects.map((project) => (
                <div key={project.id}>
                  <h3 className="text-sm font-semibold text-slate-900">
                    {project.title.trim() || 'Untitled Project'}
                  </h3>
                  {project.description.trim() && (
                    <p className="mt-1 text-sm leading-relaxed text-slate-700 whitespace-pre-line">
                      {project.description.trim()}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Work Experience & Internships */}
        {filledExperience.length > 0 && (
          <section>
            <h2 className="border-b border-slate-200 pb-1 text-sm font-bold tracking-wide text-blue-700">
              Work Experience &amp; Internships
            </h2>
            <div className="mt-3 space-y-4">
              {filledExperience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <div>
                      <span className="text-sm font-semibold text-slate-900">
                        {exp.role.trim() || 'Role'}
                      </span>
                      {exp.company.trim() && (
                        <span className="text-sm text-slate-700">
                          {' '}
                          — {exp.company.trim()}
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-medium text-slate-500 tabular-nums shrink-0">
                      {exp.type}
                      {exp.duration.trim() ? ` · ${exp.duration.trim()}` : ''}
                    </div>
                  </div>
                  {exp.description.trim() && (
                    <p className="mt-1 text-sm leading-relaxed text-slate-700 whitespace-pre-line">
                      {exp.description.trim()}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
};
