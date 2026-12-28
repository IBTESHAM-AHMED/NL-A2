// export type Role = "attendee" | "organizer";
export const User_Role = {
    attendee: "attendee",
    organizer: "organizer"
}as const;

export type Role = (typeof User_Role)[keyof typeof User_Role];