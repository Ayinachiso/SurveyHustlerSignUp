const BASE_URL = "https://survey-hustler-api.onrender.com";

export async function getCollegesBySchool(schoolId: string) {
  const res = await fetch(`${BASE_URL}/colleges/by-school/${schoolId}`);
  if (!res.ok) throw new Error("Failed to fetch colleges");
  return res.json();
}

export async function getDepartmentsByCollege(collegeId: string) {
  const res = await fetch(`${BASE_URL}/departments/by-college/${collegeId}`);
  if (!res.ok) throw new Error("Failed to fetch departments");
  return res.json();
}

export async function getCoursesByDepartment(departmentId: string) {
  const res = await fetch(`${BASE_URL}/courses/by-department/${departmentId}`);
  if (!res.ok) throw new Error("Failed to fetch courses");
  return res.json();
}

export async function getGenders() {
  const res = await fetch(`${BASE_URL}/enums/genders`);
  if (!res.ok) throw new Error("Failed to fetch genders");
  return res.json();
}

export async function getPersonTypes() {
  const res = await fetch(`${BASE_URL}/enums/person-types`);
  if (!res.ok) throw new Error("Failed to fetch person types");
  return res.json();
}

export async function getSchools(page = 1, pageSize = 100) {
  const res = await fetch(`${BASE_URL}/schools?page=${page}&pageSize=${pageSize}`);
  if (!res.ok) throw new Error("Failed to fetch schools");
  const data = await res.json();
  return Array.isArray(data.items) ? data.items : [];
}

export async function getPrograms() {
  const res = await fetch(`${BASE_URL}/enums/programs`);
  if (!res.ok) throw new Error("Failed to fetch programs");
  return res.json();
}

// Create person profile (registration)
export async function createPersonProfile(payload: any) {
  const res = await fetch(`${BASE_URL}/persons`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => null);
    throw new Error(errData?.message || "Failed to register person");
  }

  return res.json();
}