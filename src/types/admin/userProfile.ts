// STATE AND ACTION PAYLOAD TYPES
// STATE SLICE TYPE

// import { SettingsInputs } from "../../screens/admin/modals/profileSetting/schema";
import { Branch, Company } from "../common";

export interface UserSettings {
    company: Pick<Company, "_id" | "name"> | null;
    branch: Pick<Branch, "_id" | "name"> | null;
    fy: string
}

export interface UserProfile { }

export interface ProfileState {
    profile: UserProfile | null,
    settings: UserSettings
}

// REDUX TOOLKIT RTK QUERY API SLICE PAYLOAD TYPES
// export type UpdateProfileSettingsCredentials = SettingsInputs

// ACTION PAYLOAD FROM API RESPONSE TYPES
export type UpdateProfileSettingsSuccessActionPayload = Pick<ProfileState, "settings">