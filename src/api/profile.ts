import api from "./axios";
import type { Profile } from "@/types/profile";

interface ProfileResponse {
  data: Profile[];
}

export const getProfiles = (params: { page: number; limit: number }) => {
  return api.get<ProfileResponse>("/profiles", { params });
};
