export const USER_ROLES = ["user", "admin", "moderator"] as const;

export type UserRole = (typeof USER_ROLES)[number];
