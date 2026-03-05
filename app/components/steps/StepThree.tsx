'use client';

import React, { useEffect, useState } from 'react';
import { getSchools, getCollegesBySchool, getDepartmentsByCollege, getCoursesByDepartment } from '@/services/api';

type Props = {
  onNext?: () => void;
  onBack?: () => void;
  setProgress?: (p: number) => void;
};

export default function StepThree({ onNext, onBack, setProgress }: Props) {
  const [institution, setInstitution] = useState('');
  const [college, setCollege] = useState('');
  const [department, setDepartment] = useState('');
  const [course, setCourse] = useState('');

  const [schoolOptions, setSchoolOptions] = useState<{ schoolId: string; name: string }[]>([]);
  const [collegeOptions, setCollegeOptions] = useState<{ collegeId: string; name: string }[]>([]);
  const [departmentOptions, setDepartmentOptions] = useState<{ departmentId: string; name: string }[]>([]);
  const [courseOptions, setCourseOptions] = useState<{ courseId: string; name: string }[]>([]);

  // Fetch schools once
  useEffect(() => {
    getSchools().then(setSchoolOptions).catch(() => setSchoolOptions([]));
  }, []);

  // Fetch colleges when institution (UUID) changes
  useEffect(() => {
    if (institution) {
      getCollegesBySchool(institution)
        .then((data) => {
          console.log('Colleges fetched for school UUID:', institution, data);
          setCollegeOptions(data);
        })
        .catch((err) => {
          console.error('Failed to fetch colleges', err);
          setCollegeOptions([]);
        });

      // Reset dependent fields
      setCollege('');
      setDepartment('');
      setCourse('');
      setDepartmentOptions([]);
      setCourseOptions([]);
    } else {
      setCollegeOptions([]);
      setCollege('');
      setDepartment('');
      setCourse('');
      setDepartmentOptions([]);
      setCourseOptions([]);
    }
  }, [institution]);

  // Fetch departments when college changes
  useEffect(() => {
    if (college) {
      getDepartmentsByCollege(college).then(setDepartmentOptions).catch(() => setDepartmentOptions([]));

      // Reset dependent course field
      setDepartment('');
      setCourse('');
      setCourseOptions([]);
    } else {
      setDepartmentOptions([]);
      setDepartment('');
      setCourse('');
      setCourseOptions([]);
    }
  }, [college]);

  // Fetch courses when department changes
  useEffect(() => {
    if (department) {
      getCoursesByDepartment(department).then(setCourseOptions).catch(() => setCourseOptions([]));
      setCourse('');
    } else {
      setCourseOptions([]);
      setCourse('');
    }
  }, [department]);

  // Update progress bar
  useEffect(() => {
    const total = 4;
    const filled = [institution, college, department, course].filter(Boolean).length;
    setProgress?.(filled / total);
  }, [institution, college, department, course, setProgress]);

  const isFormValid = () => {
    return !!institution && !!college && !!department && !!course;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext?.();
  };

  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-full max-w-2xl p-4 md:p-12">
        <h1 className="text-xl md:text-2xl font-extrabold mb-6 text-[#B3935E]">Almost there...</h1>

        <form onSubmit={handleSubmit} className="space-y-4 w-full">

          {/* Institution Dropdown */}
          <div>
            <label className="text-black text-sm md:text-base block mb-1">Name of Institution:</label>
            <select
              className="border border-[#0c0b09] text-black rounded w-full py-2 px-3 bg-white"
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
            >
              <option value="">Select institution</option>
              {schoolOptions.map((school) => (
                <option key={school.schoolId} value={school.schoolId}>
                  {school.name}
                </option>
              ))}
            </select>
          </div>

          {/* College Dropdown */}
          <div>
            <label className="text-black text-sm md:text-base block mb-1">College:</label>
            <select
              className="border border-[#0c0b09] text-black rounded w-full py-2 px-3 bg-white"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              disabled={!institution}
            >
              <option value="">Select College</option>
              {collegeOptions.map((c) => (
                <option key={c.collegeId} value={c.collegeId}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Department Dropdown */}
          <div>
            <label className="text-black text-sm md:text-base block mb-1">Department:</label>
            <select
              className="border border-[#0c0b09] text-black rounded w-full py-2 px-3 bg-white"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              disabled={!college}
            >
              <option value="">Select Department</option>
              {departmentOptions.map((d) => (
                <option key={d.departmentId} value={d.departmentId}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          {/* Course Dropdown */}
          <div>
            <label className="text-black text-sm md:text-base block mb-1">Course:</label>
            <select
              className="border border-[#0c0b09] text-black rounded w-full py-2 px-3 bg-white"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              disabled={!department}
            >
              <option value="">Select Course</option>
              {courseOptions.map((c) => (
                <option key={c.courseId} value={c.courseId}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onBack?.()}
              className="border border-[#0c0b09] text-black py-2 px-4 rounded flex-1 hover:bg-gray-50 transition-colors"
            >
              Back
            </button>

            <button
              type="submit"
              disabled={!isFormValid()}
              className={`bg-[#B3935E] text-white py-2 px-4 rounded flex-1 ${
                !isFormValid() ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#9B7D4E] transition-colors'
              }`}
            >
              Next
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}