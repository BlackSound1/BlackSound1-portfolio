import posthog from "posthog-js";

const isProd = process.env.NEXT_PUBLIC_ENV === "prod";

posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
  api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
  defaults: "2025-11-30",
  opt_out_useragent_filter: true,
  opt_out_capturing_by_default: !isProd,
  disable_session_recording: !isProd,
});
