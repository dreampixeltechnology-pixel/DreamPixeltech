'use client';

import { useState, type ChangeEvent } from 'react';
import { Plus, Printer, Trash2, Upload } from 'lucide-react';

interface EduRow {
  degree: string;
  institute: string;
  year: string;
  score: string;
}

interface ExpRow {
  role: string;
  company: string;
  period: string;
  summary: string;
}

type CvTheme = 'classic' | 'modern' | 'compact';

export default function CvMakerTool() {
  const [theme, setTheme] = useState<CvTheme>('modern');
  const [mobileTab, setMobileTab] = useState<'edit' | 'preview'>('edit');

  const [fullName, setFullName] = useState('Amit Sharma');
  const [headline, setHeadline] = useState('Sales & Digital Marketing Executive');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [email, setEmail] = useState('amit.sharma@example.in');
  const [city, setCity] = useState('Lucknow, Uttar Pradesh');
  const [objective, setObjective] = useState(
    'Dedicated professional looking to contribute customer growth, lead management, and everyday office coordination skills in a growing organization.'
  );
  const [skills, setSkills] = useState('MS Excel, Digital Marketing, Hindi & English Typing, Client Communication');
  const [languages, setLanguages] = useState('Hindi, English');
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  const [education, setEducation] = useState<EduRow[]>([
    { degree: 'B.Com (Bachelor of Commerce)', institute: 'University of Lucknow', year: '2023', score: '72%' },
    { degree: 'Intermediate (12th)', institute: 'UP Board', year: '2020', score: '78%' },
  ]);

  const [experience, setExperience] = useState<ExpRow[]>([
    {
      role: 'Marketing Associate',
      company: 'Shree Digital Solutions',
      period: '2023 – Present',
      summary: 'Managed WhatsApp enquiries, social media ads, and monthly client spreadsheets.',
    },
  ]);

  function handlePhoto(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl(URL.createObjectURL(f));
  }

  const skillList = skills
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const headerBar =
    theme === 'modern'
      ? 'bg-[#0C1A33] text-white p-6 rounded-t-lg'
      : theme === 'classic'
      ? 'border-b-2 border-slate-900 pb-4 mb-4'
      : 'border-b border-slate-300 pb-3 mb-3';

  return (
    <div className="space-y-5">
      <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          {(['modern', 'classic', 'compact'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTheme(t)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ${
                theme === t ? 'bg-[#0C1A33] text-white' : 'border border-slate-300 text-slate-700'
              }`}
            >
              {t} Layout
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex lg:hidden rounded-lg border border-slate-300 p-0.5">
            <button
              type="button"
              onClick={() => setMobileTab('edit')}
              className={`rounded-md px-3 py-1 text-xs font-semibold ${mobileTab === 'edit' ? 'bg-[#F97316] text-white' : 'text-slate-700'}`}
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => setMobileTab('preview')}
              className={`rounded-md px-3 py-1 text-xs font-semibold ${mobileTab === 'preview' ? 'bg-[#F97316] text-white' : 'text-slate-700'}`}
            >
              Preview
            </button>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg bg-[#F97316] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#EA580C]"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            Save / Print PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Editor Pane */}
        <div
          className={`no-print lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-5 ${
            mobileTab === 'preview' ? 'hidden lg:block' : ''
          }`}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Your Details</h2>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">
              <Upload className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
              {photoUrl ? 'Change Photo' : 'Add Photo'}
              <input type="file" accept="image/*" onChange={handlePhoto} className="sr-only" />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              type="text"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Target Role"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="City, State"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="sm:col-span-2 rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="cv-obj" className="block text-xs font-semibold text-slate-700 mb-1">
              Career Summary
            </label>
            <textarea
              id="cv-obj"
              rows={3}
              value={objective}
              onChange={(e) => setObjective(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          {/* Education */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Education</p>
              <button
                type="button"
                onClick={() =>
                  setEducation((prev) => [...prev, { degree: '', institute: '', year: '', score: '' }])
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#F97316] hover:text-[#EA580C]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Add
              </button>
            </div>
            {education.map((edu, idx) => (
              <div key={idx} className="rounded-lg border border-slate-200 p-3 space-y-2 relative">
                {education.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setEducation((prev) => prev.filter((_, i) => i !== idx))}
                    aria-label="Remove education row"
                    className="absolute right-2 top-2 text-slate-400 hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
                <input
                  type="text"
                  placeholder="Degree / Course"
                  value={edu.degree}
                  onChange={(e) =>
                    setEducation((prev) => prev.map((r, i) => (i === idx ? { ...r, degree: e.target.value } : r)))
                  }
                  className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs pr-7"
                />
                <input
                  type="text"
                  placeholder="School / College / Board"
                  value={edu.institute}
                  onChange={(e) =>
                    setEducation((prev) => prev.map((r, i) => (i === idx ? { ...r, institute: e.target.value } : r)))
                  }
                  className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Year"
                    value={edu.year}
                    onChange={(e) =>
                      setEducation((prev) => prev.map((r, i) => (i === idx ? { ...r, year: e.target.value } : r)))
                    }
                    className="rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="% / CGPA"
                    value={edu.score}
                    onChange={(e) =>
                      setEducation((prev) => prev.map((r, i) => (i === idx ? { ...r, score: e.target.value } : r)))
                    }
                    className="rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Experience */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Experience</p>
              <button
                type="button"
                onClick={() =>
                  setExperience((prev) => [...prev, { role: '', company: '', period: '', summary: '' }])
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#F97316] hover:text-[#EA580C]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Add
              </button>
            </div>
            {experience.map((exp, idx) => (
              <div key={idx} className="rounded-lg border border-slate-200 p-3 space-y-2 relative">
                <button
                  type="button"
                  onClick={() => setExperience((prev) => prev.filter((_, i) => i !== idx))}
                  aria-label="Remove experience row"
                  className="absolute right-2 top-2 text-slate-400 hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <input
                  type="text"
                  placeholder="Job Title"
                  value={exp.role}
                  onChange={(e) =>
                    setExperience((prev) => prev.map((r, i) => (i === idx ? { ...r, role: e.target.value } : r)))
                  }
                  className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs pr-7"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Company"
                    value={exp.company}
                    onChange={(e) =>
                      setExperience((prev) => prev.map((r, i) => (i === idx ? { ...r, company: e.target.value } : r)))
                    }
                    className="rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Period"
                    value={exp.period}
                    onChange={(e) =>
                      setExperience((prev) => prev.map((r, i) => (i === idx ? { ...r, period: e.target.value } : r)))
                    }
                    className="rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Short description of work"
                  value={exp.summary}
                  onChange={(e) =>
                    setExperience((prev) => prev.map((r, i) => (i === idx ? { ...r, summary: e.target.value } : r)))
                  }
                  className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                />
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <div>
              <label htmlFor="cv-skills" className="block text-xs font-semibold text-slate-700 mb-1">
                Skills (comma separated)
              </label>
              <input
                id="cv-skills"
                type="text"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="cv-lang" className="block text-xs font-semibold text-slate-700 mb-1">
                Languages Known
              </label>
              <input
                id="cv-lang"
                type="text"
                value={languages}
                onChange={(e) => setLanguages(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Live A4 Preview Sheet */}
        <div
          className={`print-sheet lg:col-span-7 rounded-2xl border border-slate-200 bg-white shadow-md overflow-hidden ${
            mobileTab === 'edit' ? 'hidden lg:block' : ''
          }`}
        >
          <div className={`${theme === 'modern' ? '' : 'p-7 sm:p-9'} text-slate-900`}>
            <div className={headerBar}>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                    {fullName || 'Your Name'}
                  </h2>
                  <p className={`mt-1 text-sm font-medium ${theme === 'modern' ? 'text-[#F97316]' : 'text-[#EA580C]'}`}>
                    {headline}
                  </p>
                  <p className={`mt-2 text-xs ${theme === 'modern' ? 'text-slate-300' : 'text-slate-600'}`}>
                    {[phone, email, city].filter(Boolean).join('  |  ')}
                  </p>
                </div>
                {photoUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={photoUrl}
                    alt="Applicant portrait"
                    className="h-20 w-16 rounded-md object-cover border border-white/30 shrink-0"
                  />
                )}
              </div>
            </div>

            <div className={`${theme === 'modern' ? 'p-6 sm:p-8' : ''} space-y-5 text-sm`}>
              {objective && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0C1A33] border-b border-slate-200 pb-1 mb-1.5">
                    Career Summary
                  </h3>
                  <p className="text-slate-700 leading-relaxed">{objective}</p>
                </div>
              )}

              {experience.some((x) => x.role || x.company) && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0C1A33] border-b border-slate-200 pb-1 mb-2">
                    Work Experience
                  </h3>
                  <div className="space-y-3">
                    {experience
                      .filter((x) => x.role || x.company)
                      .map((exp, idx) => (
                        <div key={idx}>
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="font-bold text-slate-900">{exp.role}</p>
                            <span className="text-xs text-slate-500 shrink-0">{exp.period}</span>
                          </div>
                          <p className="text-xs font-semibold text-[#F97316]">{exp.company}</p>
                          {exp.summary && <p className="mt-1 text-slate-700 leading-relaxed">{exp.summary}</p>}
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {education.some((x) => x.degree || x.institute) && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0C1A33] border-b border-slate-200 pb-1 mb-2">
                    Education
                  </h3>
                  <div className="space-y-2">
                    {education
                      .filter((x) => x.degree || x.institute)
                      .map((edu, idx) => (
                        <div key={idx} className="flex items-baseline justify-between gap-3">
                          <div>
                            <p className="font-bold text-slate-900">{edu.degree}</p>
                            <p className="text-xs text-slate-600">{edu.institute}</p>
                          </div>
                          <p className="text-xs text-slate-600 shrink-0 tabular-nums">
                            {[edu.year, edu.score].filter(Boolean).join(' · ')}
                          </p>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-slate-200 pt-4">
                {skillList.length > 0 && (
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0C1A33] border-b border-slate-200 pb-1 mb-1.5">
                      Key Skills
                    </h3>
                    <p className="text-slate-700">{skillList.join(' · ')}</p>
                  </div>
                )}
                {languages && (
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0C1A33] border-b border-slate-200 pb-1 mb-1.5">
                      Languages
                    </h3>
                    <p className="text-slate-700">{languages}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
