'use client';

import { useState, type ChangeEvent } from 'react';
import { Printer, Upload } from 'lucide-react';

type Lang = 'en' | 'hi';
type CardTheme = 'gold' | 'navy' | 'minimal';

const LABELS = {
  en: {
    heading: 'BIO DATA',
    personal: 'Personal Details',
    family: 'Family Details',
    contact: 'Contact Details',
    name: 'Full Name',
    dob: 'Date of Birth',
    height: 'Height',
    education: 'Education',
    occupation: 'Occupation',
    income: 'Annual Income',
    father: "Father's Name",
    mother: "Mother's Name",
    siblings: 'Siblings',
    phone: 'Mobile Number',
    address: 'Address',
  },
  hi: {
    heading: 'बायोडाटा (परिचय पत्र)',
    personal: 'व्यक्तिगत जानकारी',
    family: 'पारिवारिक जानकारी',
    contact: 'संपर्क जानकारी',
    name: 'पूरा नाम',
    dob: 'जन्म तिथि',
    height: 'ऊंचाई',
    education: 'शिक्षा',
    occupation: 'व्यवसाय / नौकरी',
    income: 'वार्षिक आय',
    father: 'पिता का नाम',
    mother: 'माता का नाम',
    siblings: 'भाई / बहन',
    phone: 'मोबाइल नंबर',
    address: 'पता',
  },
};

export default function BiodataMakerTool() {
  const [lang, setLang] = useState<Lang>('en');
  const [theme, setTheme] = useState<CardTheme>('gold');
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  const [values, setValues] = useState({
    name: 'Priya Verma',
    dob: '14 August 1999',
    height: '5 ft 4 in',
    education: 'MBA (Finance)',
    occupation: 'Senior Executive, Private Bank',
    income: '₹8,50,000 / year',
    father: 'Mr. Rajesh Verma (Business)',
    mother: 'Mrs. Sunita Verma (Homemaker)',
    siblings: '1 Younger Brother',
    phone: '+91 98765 43210',
    address: 'Civil Lines, Kanpur, Uttar Pradesh',
  });

  function setField(key: keyof typeof values, val: string) {
    setValues((prev) => ({ ...prev, [key]: val }));
  }

  function handlePhoto(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl(URL.createObjectURL(f));
  }

  const l = LABELS[lang];

  const borderClass =
    theme === 'gold'
      ? 'border-[6px] border-double border-amber-600 bg-[#FFFDF7]'
      : theme === 'navy'
      ? 'border-4 border-[#0C1A33] bg-white'
      : 'border border-slate-300 bg-white';

  const headingAccent =
    theme === 'gold'
      ? 'text-amber-800 border-amber-300'
      : theme === 'navy'
      ? 'text-[#0C1A33] border-slate-300'
      : 'text-[#EA580C] border-slate-200';

  const personalFields: Array<[keyof typeof values, string]> = [
    ['name', l.name],
    ['dob', l.dob],
    ['height', l.height],
    ['education', l.education],
    ['occupation', l.occupation],
    ['income', l.income],
  ];

  const familyFields: Array<[keyof typeof values, string]> = [
    ['father', l.father],
    ['mother', l.mother],
    ['siblings', l.siblings],
  ];

  const contactFields: Array<[keyof typeof values, string]> = [
    ['phone', l.phone],
    ['address', l.address],
  ];

  return (
    <div className="space-y-5">
      <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              lang === 'en' ? 'bg-[#0C1A33] text-white' : 'border border-slate-300 text-slate-700'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLang('hi')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              lang === 'hi' ? 'bg-[#0C1A33] text-white' : 'border border-slate-300 text-slate-700'
            }`}
          >
            हिंदी (Hindi)
          </button>
          <span className="h-5 w-px bg-slate-200 mx-1 hidden sm:inline-block" />
          {(['gold', 'navy', 'minimal'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTheme(t)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ${
                theme === t ? 'bg-[#F97316] text-white' : 'border border-slate-300 text-slate-700'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-lg bg-[#F97316] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#EA580C]"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          Print / Save PDF
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <div className="no-print lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Edit Biodata Fields</h2>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">
              <Upload className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
              {photoUrl ? 'Change Photo' : 'Add Photo'}
              <input type="file" accept="image/*" onChange={handlePhoto} className="sr-only" />
            </label>
          </div>

          <div className="space-y-2.5">
            {[...personalFields, ...familyFields, ...contactFields].map(([key, label]) => (
              <div key={key}>
                <label htmlFor={`bd-${key}`} className="block text-xs font-semibold text-slate-600 mb-1">
                  {label}
                </label>
                <input
                  id={`bd-${key}`}
                  type="text"
                  value={values[key]}
                  onChange={(e) => setField(key, e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                />
              </div>
            ))}
          </div>
        </div>

        <div className={`print-sheet lg:col-span-7 rounded-2xl p-6 sm:p-10 shadow-md ${borderClass}`}>
          <div className={`text-center border-b pb-4 mb-6 ${headingAccent}`}>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase opacity-75">
              {lang === 'hi' ? '॥ श्री गणेशाय नमः ॥' : '॥ Shubh Vivah ॥'}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-wide">{l.heading}</h2>
          </div>

          <div className="space-y-6 text-sm">
            <div className="flex flex-col-reverse gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex-1 space-y-2">
                <h3 className={`text-xs font-bold uppercase tracking-wider border-b pb-1 mb-2 ${headingAccent}`}>
                  {l.personal}
                </h3>
                {personalFields.map(([key, label]) =>
                  values[key] ? (
                    <div key={key} className="grid grid-cols-12 gap-2">
                      <span className="col-span-5 font-semibold text-slate-700">{label}</span>
                      <span className="col-span-7 text-slate-900">: {values[key]}</span>
                    </div>
                  ) : null
                )}
              </div>
              {photoUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={photoUrl}
                  alt="Biodata profile"
                  className="h-36 w-28 rounded-lg object-cover border-2 border-amber-500/50 shadow-sm shrink-0 mx-auto sm:mx-0"
                />
              )}
            </div>

            <div className="space-y-2">
              <h3 className={`text-xs font-bold uppercase tracking-wider border-b pb-1 mb-2 ${headingAccent}`}>
                {l.family}
              </h3>
              {familyFields.map(([key, label]) =>
                values[key] ? (
                  <div key={key} className="grid grid-cols-12 gap-2">
                    <span className="col-span-5 sm:col-span-4 font-semibold text-slate-700">{label}</span>
                    <span className="col-span-7 sm:col-span-8 text-slate-900">: {values[key]}</span>
                  </div>
                ) : null
              )}
            </div>

            <div className="space-y-2">
              <h3 className={`text-xs font-bold uppercase tracking-wider border-b pb-1 mb-2 ${headingAccent}`}>
                {l.contact}
              </h3>
              {contactFields.map(([key, label]) =>
                values[key] ? (
                  <div key={key} className="grid grid-cols-12 gap-2">
                    <span className="col-span-5 sm:col-span-4 font-semibold text-slate-700">{label}</span>
                    <span className="col-span-7 sm:col-span-8 text-slate-900">: {values[key]}</span>
                  </div>
                ) : null
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
