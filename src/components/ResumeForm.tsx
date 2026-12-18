import React, { useRef, useState } from 'react';
import {
  Plus,
  Trash2,
  FileText,
  RotateCcw,
  Sparkles,
  Upload,
  User,
  X,
} from 'lucide-react';
import {
  EducationItem,
  ExperienceItem,
  ProjectItem,
  ResumeData,
} from '../types/resume';
import { createId } from '../data/sampleResume';
import { processUploadedPhoto } from '../utils/imageHelper';
import { SkillInput } from './SkillInput';

interface ResumeFormProps {
  data: ResumeData;
  onChange: (updated: ResumeData) => void;
  onGenerate: () => void;
  onClearAll: () => void;
  onLoadSample: () => void;
  validationMessage: string | null;
}

const OBJECTIVE_STARTER =
  'Enthusiastic graduate seeking an entry-level position to apply academic knowledge, technical skills, and collaborative problem-solving abilities while contributing effectively to team goals.';

const TECH_SUGGESTIONS = [
  'HTML & CSS',
  'JavaScript',
  'React',
  'Python',
  'Java',
  'SQL',
  'Git',
];

const SOFT_SUGGESTIONS = [
  'Communication',
  'Teamwork',
  'Problem Solving',
  'Time Management',
  'Leadership',
];

export const ResumeForm: React.FC<ResumeFormProps> = ({
  data,
  onChange,
  onGenerate,
  onClearAll,
  onLoadSample,
  validationMessage,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [photoPreviewBroken, setPhotoPreviewBroken] = useState(false);

  const updatePersonal = (field: keyof ResumeData['personal'], value: string) => {
    onChange({
      ...data,
      personal: {
        ...data.personal,
        [field]: value,
      },
    });
  };

  const handlePhotoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    try {
      setPhotoError(null);
      setPhotoPreviewBroken(false);
      const dataUrl = await processUploadedPhoto(file);
      updatePersonal('photo', dataUrl);
    } catch (err) {
      setPhotoError(
        err instanceof Error ? err.message : 'Unable to upload photo.'
      );
    }
  };

  const handleRemovePhoto = () => {
    setPhotoError(null);
    setPhotoPreviewBroken(false);
    updatePersonal('photo', '');
  };

  const updateEducation = (
    id: string,
    field: keyof EducationItem,
    value: string
  ) => {
    onChange({
      ...data,
      education: data.education.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    });
  };

  const addEducation = () => {
    onChange({
      ...data,
      education: [
        ...data.education,
        {
          id: createId(),
          collegeName: '',
          degree: '',
          yearOfPassing: '',
          grade: '',
        },
      ],
    });
  };

  const removeEducation = (id: string) => {
    if (data.education.length <= 1) {
      onChange({
        ...data,
        education: [
          {
            id: createId(),
            collegeName: '',
            degree: '',
            yearOfPassing: '',
            grade: '',
          },
        ],
      });
      return;
    }
    onChange({
      ...data,
      education: data.education.filter((item) => item.id !== id),
    });
  };

  const updateProject = (id: string, field: keyof ProjectItem, value: string) => {
    onChange({
      ...data,
      projects: data.projects.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    });
  };

  const addProject = () => {
    onChange({
      ...data,
      projects: [
        ...data.projects,
        {
          id: createId(),
          title: '',
          description: '',
        },
      ],
    });
  };

  const removeProject = (id: string) => {
    if (data.projects.length <= 1) {
      onChange({
        ...data,
        projects: [{ id: createId(), title: '', description: '' }],
      });
      return;
    }
    onChange({
      ...data,
      projects: data.projects.filter((item) => item.id !== id),
    });
  };

  const updateExperience = (
    id: string,
    field: keyof ExperienceItem,
    value: string
  ) => {
    onChange({
      ...data,
      experience: data.experience.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    });
  };

  const addExperience = () => {
    onChange({
      ...data,
      experience: [
        ...data.experience,
        {
          id: createId(),
          type: 'Internship',
          role: '',
          company: '',
          duration: '',
          description: '',
        },
      ],
    });
  };

  const removeExperience = (id: string) => {
    if (data.experience.length <= 1) {
      onChange({
        ...data,
        experience: [
          {
            id: createId(),
            type: 'Internship',
            role: '',
            company: '',
            duration: '',
            description: '',
          },
        ],
      });
      return;
    }
    onChange({
      ...data,
      experience: data.experience.filter((item) => item.id !== id),
    });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onGenerate();
      }}
      className="space-y-8"
      noValidate
    >
      {/* Quick utility row */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3">
        <p className="text-sm text-slate-600">
          Your information stays temporarily in this browser.
        </p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onLoadSample}
            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap transition-colors cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Fill Sample Data
          </button>
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-red-200 hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Clear All
          </button>
        </div>
      </div>

      {/* 1. Personal Details */}
      <section id="section-personal" className="space-y-4">
        <div className="border-b border-slate-200 pb-2">
          <h2 className="text-lg font-semibold text-slate-900">
            1. Personal Details
          </h2>
          <p className="text-sm text-slate-500">
            Contact information shown at the top of your resume.
          </p>
        </div>

        {/* Optional Profile Photo Upload */}
        <div className="flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3.5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white text-slate-400">
            {data.personal.photo && !photoPreviewBroken ? (
              <img
                src={data.personal.photo}
                alt="Profile portrait preview"
                referrerPolicy="no-referrer"
                onError={() => setPhotoPreviewBroken(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <User className="h-7 w-7" aria-hidden="true" />
            )}
          </div>

          <div className="flex-1 min-w-44 space-y-1.5">
            <div className="text-sm font-medium text-slate-800">
              Profile Photo (Optional)
            </div>
            <p className="text-xs text-slate-500">
              Upload a clean headshot or passport-size photo (JPG, PNG, WEBP).
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <input
                ref={fileInputRef}
                id="profile-photo-input"
                type="file"
                accept="image/*"
                onChange={handlePhotoSelect}
                className="sr-only"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap transition-colors cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                {data.personal.photo ? 'Change Photo' : 'Upload Photo'}
              </button>

              {data.personal.photo && (
                <button
                  type="button"
                  onClick={handleRemovePhoto}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap transition-colors cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  Remove
                </button>
              )}
            </div>
            {photoError && (
              <p role="alert" className="text-xs text-red-600">
                {photoError}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="fullName"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              value={data.personal.fullName}
              onChange={(e) => updatePersonal('fullName', e.target.value)}
              placeholder="e.g. Ananya Deshmukh"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={data.personal.email}
              onChange={(e) => updatePersonal('email', e.target.value)}
              placeholder="e.g. name@example.com"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Phone Number
            </label>
            <input
              id="phone"
              type="tel"
              value={data.personal.phone}
              onChange={(e) => updatePersonal('phone', e.target.value)}
              placeholder="e.g. +91 98204 51230"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 transition-colors tabular-nums"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="address"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Address
            </label>
            <input
              id="address"
              type="text"
              value={data.personal.address}
              onChange={(e) => updatePersonal('address', e.target.value)}
              placeholder="e.g. Pune, Maharashtra"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 transition-colors"
            />
          </div>
        </div>
      </section>

      {/* 2. Career Objective */}
      <section id="section-objective" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-slate-200 pb-2">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              2. Career Objective
            </h2>
            <p className="text-sm text-slate-500">
              A brief 2–3 sentence summary of your goals and strengths.
            </p>
          </div>
          {!data.careerObjective.trim() && (
            <button
              type="button"
              onClick={() =>
                onChange({ ...data, careerObjective: OBJECTIVE_STARTER })
              }
              className="text-xs font-semibold text-blue-600 hover:text-blue-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded px-1 py-0.5 cursor-pointer"
            >
              Use fresher template
            </button>
          )}
        </div>

        <div>
          <label htmlFor="careerObjective" className="sr-only">
            Career Objective
          </label>
          <textarea
            id="careerObjective"
            rows={3}
            value={data.careerObjective}
            onChange={(e) =>
              onChange({ ...data, careerObjective: e.target.value })
            }
            placeholder="Describe your career goals, key skills, and the role you are aiming for..."
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 transition-colors"
          />
        </div>
      </section>

      {/* 3. Education Details */}
      <section id="section-education" className="space-y-4">
        <div className="flex items-end justify-between gap-4 border-b border-slate-200 pb-2">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              3. Education Details
            </h2>
            <p className="text-sm text-slate-500">
              List your current degree first, followed by earlier qualifications.
            </p>
          </div>
          <button
            type="button"
            onClick={addEducation}
            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add Education
          </button>
        </div>

        <div className="space-y-5">
          {data.education.map((edu, index) => (
            <div
              key={edu.id}
              className="rounded-xl border border-slate-200 bg-white p-4 space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  Education {index + 1}
                </span>
                <button
                  type="button"
                  onClick={() => removeEducation(edu.id)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded px-1.5 py-0.5 transition-colors cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Remove
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor={`college-${edu.id}`}
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    College / School Name
                  </label>
                  <input
                    id={`college-${edu.id}`}
                    type="text"
                    value={edu.collegeName}
                    onChange={(e) =>
                      updateEducation(edu.id, 'collegeName', e.target.value)
                    }
                    placeholder="e.g. Pune Institute of Computer Technology"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 transition-colors"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor={`degree-${edu.id}`}
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Degree / Course
                  </label>
                  <input
                    id={`degree-${edu.id}`}
                    type="text"
                    value={edu.degree}
                    onChange={(e) =>
                      updateEducation(edu.id, 'degree', e.target.value)
                    }
                    placeholder="e.g. B.Tech in Computer Science"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`year-${edu.id}`}
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Year of Passing
                  </label>
                  <input
                    id={`year-${edu.id}`}
                    type="text"
                    value={edu.yearOfPassing}
                    onChange={(e) =>
                      updateEducation(edu.id, 'yearOfPassing', e.target.value)
                    }
                    placeholder="e.g. 2026"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 transition-colors tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`grade-${edu.id}`}
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Percentage / CGPA
                  </label>
                  <input
                    id={`grade-${edu.id}`}
                    type="text"
                    value={edu.grade}
                    onChange={(e) =>
                      updateEducation(edu.id, 'grade', e.target.value)
                    }
                    placeholder="e.g. 8.74 CGPA or 89%"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 transition-colors tabular-nums"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Skills */}
      <section id="section-skills" className="space-y-5">
        <div className="border-b border-slate-200 pb-2">
          <h2 className="text-lg font-semibold text-slate-900">4. Skills</h2>
          <p className="text-sm text-slate-500">
            Type one or more skills separated by commas and click Add, or tap a suggestion.
          </p>
        </div>

        <SkillInput
          id="technical-skills"
          label="Technical Skills"
          placeholder="e.g. JavaScript, React, Python, SQL"
          skills={data.technicalSkills}
          suggestions={TECH_SUGGESTIONS}
          onChange={(technicalSkills) =>
            onChange({ ...data, technicalSkills })
          }
        />

        <SkillInput
          id="soft-skills"
          label="Soft Skills"
          placeholder="e.g. Communication, Teamwork, Time Management"
          skills={data.softSkills}
          suggestions={SOFT_SUGGESTIONS}
          onChange={(softSkills) => onChange({ ...data, softSkills })}
        />
      </section>

      {/* 5. Projects */}
      <section id="section-projects" className="space-y-4">
        <div className="flex items-end justify-between gap-4 border-b border-slate-200 pb-2">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              5. Projects
            </h2>
            <p className="text-sm text-slate-500">
              Highlight academic, personal, or hackathon projects.
            </p>
          </div>
          <button
            type="button"
            onClick={addProject}
            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add Project
          </button>
        </div>

        <div className="space-y-5">
          {data.projects.map((project, index) => (
            <div
              key={project.id}
              className="rounded-xl border border-slate-200 bg-white p-4 space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  Project {index + 1}
                </span>
                <button
                  type="button"
                  onClick={() => removeProject(project.id)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded px-1.5 py-0.5 transition-colors cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Remove
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor={`project-title-${project.id}`}
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Project Title
                  </label>
                  <input
                    id={`project-title-${project.id}`}
                    type="text"
                    value={project.title}
                    onChange={(e) =>
                      updateProject(project.id, 'title', e.target.value)
                    }
                    placeholder="e.g. Campus Event & Club Portal"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`project-desc-${project.id}`}
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Project Description
                  </label>
                  <textarea
                    id={`project-desc-${project.id}`}
                    rows={3}
                    value={project.description}
                    onChange={(e) =>
                      updateProject(project.id, 'description', e.target.value)
                    }
                    placeholder="Explain what you built, tools used, and the outcome..."
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 transition-colors"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Work Experience or Internship Details */}
      <section id="section-experience" className="space-y-4">
        <div className="flex items-end justify-between gap-4 border-b border-slate-200 pb-2">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              6. Work Experience / Internship
            </h2>
            <p className="text-sm text-slate-500">
              Include internships, part-time roles, or industrial training (optional for freshers).
            </p>
          </div>
          <button
            type="button"
            onClick={addExperience}
            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add Experience
          </button>
        </div>

        <div className="space-y-5">
          {data.experience.map((exp, index) => (
            <div
              key={exp.id}
              className="rounded-xl border border-slate-200 bg-white p-4 space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-slate-500">
                    Entry {index + 1}
                  </span>
                  <div className="inline-flex rounded-lg bg-slate-100 p-0.5">
                    <button
                      type="button"
                      onClick={() =>
                        updateExperience(exp.id, 'type', 'Internship')
                      }
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                        exp.type === 'Internship'
                          ? 'bg-white text-blue-700 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Internship
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateExperience(exp.id, 'type', 'Work Experience')
                      }
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                        exp.type === 'Work Experience'
                          ? 'bg-white text-blue-700 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Work Experience
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => removeExperience(exp.id)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded px-1.5 py-0.5 transition-colors cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Remove
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor={`exp-role-${exp.id}`}
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Role / Position
                  </label>
                  <input
                    id={`exp-role-${exp.id}`}
                    type="text"
                    value={exp.role}
                    onChange={(e) =>
                      updateExperience(exp.id, 'role', e.target.value)
                    }
                    placeholder="e.g. Frontend Web Intern"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`exp-company-${exp.id}`}
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Company / Organization
                  </label>
                  <input
                    id={`exp-company-${exp.id}`}
                    type="text"
                    value={exp.company}
                    onChange={(e) =>
                      updateExperience(exp.id, 'company', e.target.value)
                    }
                    placeholder="e.g. BlueWave Digital Solutions"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 transition-colors"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor={`exp-duration-${exp.id}`}
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Duration
                  </label>
                  <input
                    id={`exp-duration-${exp.id}`}
                    type="text"
                    value={exp.duration}
                    onChange={(e) =>
                      updateExperience(exp.id, 'duration', e.target.value)
                    }
                    placeholder="e.g. May 2025 – Jul 2025"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 transition-colors tabular-nums"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor={`exp-desc-${exp.id}`}
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Key Responsibilities &amp; Learnings
                  </label>
                  <textarea
                    id={`exp-desc-${exp.id}`}
                    rows={3}
                    value={exp.description}
                    onChange={(e) =>
                      updateExperience(exp.id, 'description', e.target.value)
                    }
                    placeholder="Summarize your contributions, tools used, and achievements..."
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 transition-colors"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {validationMessage && (
        <div
          role="alert"
          className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
        >
          {validationMessage}
        </div>
      )}

      {/* Primary Action Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
        <button
          type="button"
          onClick={onClearAll}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-red-300 hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap transition-colors cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Clear All
        </button>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 whitespace-nowrap transition-colors cursor-pointer"
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          Generate Resume
        </button>
      </div>
    </form>
  );
};
