const MESSAGES: Record<string, string> = {
  invalid_credentials: "The email or password is wrong.",
  email_not_confirmed: "Confirm your email first. The link is in your inbox.",
  weak_password: "Choose a stronger password.",
  same_password: "Choose a password you have not used here before.",
  over_email_send_rate_limit: "Too many emails were sent. Try again in an hour.",
  over_request_rate_limit: "Too many attempts. Wait a few minutes and try again.",
  validation_failed: "Check the email and password.",
  email_address_invalid: "This email address cannot be used.",
  signup_disabled: "New accounts are closed right now.",
  provider_disabled: "This sign-in method is not switched on yet.",
};

export const NOT_CONFIGURED = "Accounts are not set up yet. Add the Supabase keys to this site.";
export const LINK_FAILED = "That link did not sign you in. If you just confirmed your email, log in below.";

export const toAuthMessage = (code: string | undefined) =>
  MESSAGES[code ?? ""] ?? "That did not work. Try again in a moment.";
