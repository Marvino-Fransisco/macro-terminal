export type AuthState = { status: "idle" | "error" | "sent"; message: string };
export type AuthAction = (state: AuthState, form: FormData) => Promise<AuthState>;
