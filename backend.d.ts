import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Article {
    title: string;
    description: string;
    category: string;
}
export interface Disease {
    urgency: Urgency;
    name: string;
    homeCareTips: Array<string>;
    symptoms: Array<Symptom>;
    confidence: bigint;
    precautions: Array<string>;
}
export type Time = bigint;
export type Symptom = string;
export interface UserProfile {
    name: string;
}
export interface Diagnosis {
    timestamp: Time;
    disease: Disease;
    symptoms: Array<Symptom>;
}
export enum Urgency {
    low = "low",
    high = "high",
    medium = "medium"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getCallerDiagnosisHistory(): Promise<Array<Diagnosis>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getHealthArticles(): Promise<Array<Article>>;
    getUrgencyLevelDescription(urgency: Urgency): Promise<string>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitSymptoms(symptoms: Array<Symptom>): Promise<Disease>;
}
