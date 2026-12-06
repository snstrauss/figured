import type {
  AssessmentChanges,
  Catalog,
  Profile,
  ProfileSummary,
  SymptomAssessment,
} from "../../shared/profile";

class ProfileApiError extends Error {
  constructor(public code: string) {
    super(code);
  }
}

const errorKeys: Record<string, string> = {
  invalid_name: "errors.invalid_name",
  invalid_profile: "errors.invalid_profile",
  not_found: "errors.not_found",
  profile_not_found: "errors.profile_not_found",
  catalog_entry_not_found: "errors.catalog_entry_not_found",
  storage_error: "errors.storage_error",
};

export function profileErrorKey(error: Error): string {
  return error instanceof ProfileApiError
    ? (errorKeys[error.code] ?? "errors.unknown")
    : "errors.unknown";
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(path, options);
  const data = await response.json();
  if (!response.ok) throw new ProfileApiError(data.error.code);
  return data;
}

export const profilesApi = {
  catalog: () => request<Catalog>("/api/catalog"),
  list: () => request<{ profiles: ProfileSummary[] }>("/api/profiles"),
  load: (id: string) => request<Profile>(`/api/profiles/${id}/state`),
  updateAssessment: (
    profileId: string,
    entryId: string,
    changes: AssessmentChanges,
  ) =>
    request<SymptomAssessment>(
      `/api/profiles/${profileId}/symptoms/${entryId}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(changes),
      },
    ),
  create: (name: string) =>
    request<Profile>("/api/profiles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    }),
};
