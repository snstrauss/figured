import type { Profile } from "../../../shared/profile";

export function isRated(profile: Profile, entryId: string) {
  return profile.symptoms[entryId]?.fitRating !== undefined;
}

export function countRated(profile: Profile, entryIds: string[]) {
  return entryIds.filter((id) => isRated(profile, id)).length;
}
