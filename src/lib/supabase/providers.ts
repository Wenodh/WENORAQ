import type { Provider } from "@supabase/supabase-js";

const supportedProviders = [
  "google",
  "apple",
  "azure",
  "bitbucket",
  "discord",
  "facebook",
  "figma",
  "github",
  "gitlab",
  "kakao",
  "keycloak",
  "linkedin_oidc",
  "notion",
  "slack",
  "spotify",
  "twitch",
  "twitter",
  "workos",
  "zoom",
] as const satisfies readonly Provider[];

const providerLabels: Record<(typeof supportedProviders)[number], string> = {
  google: "Google",
  apple: "Apple",
  azure: "Microsoft",
  bitbucket: "Bitbucket",
  discord: "Discord",
  facebook: "Facebook",
  figma: "Figma",
  github: "GitHub",
  gitlab: "GitLab",
  kakao: "Kakao",
  keycloak: "Keycloak",
  linkedin_oidc: "LinkedIn",
  notion: "Notion",
  slack: "Slack",
  spotify: "Spotify",
  twitch: "Twitch",
  twitter: "X",
  workos: "WorkOS",
  zoom: "Zoom",
};

export function getEnabledOAuthProviders(): { id: Provider; label: string }[] {
  const configured = (process.env.NEXT_PUBLIC_SUPABASE_OAUTH_PROVIDERS ?? "google")
    .split(",")
    .map((provider) => provider.trim().toLowerCase())
    .filter(Boolean);

  return [...new Set(configured)]
    .filter((provider): provider is (typeof supportedProviders)[number] =>
      (supportedProviders as readonly string[]).includes(provider),
    )
    .map((id) => ({ id, label: providerLabels[id] }));
}
