import { useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { useOnboarding, useMounted } from "@/lib/storage";

export function OnboardingGate({ children }: { children: React.ReactNode }) {
  const mounted = useMounted();
  const [onboarding] = useOnboarding();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    if (!mounted) return;
    if (!onboarding && pathname !== "/onboarding") {
      navigate({ to: "/onboarding" });
    }
  }, [mounted, onboarding, pathname, navigate]);
  if (!mounted) return null;
  if (!onboarding && pathname !== "/onboarding") return null;
  return <>{children}</>;
}
