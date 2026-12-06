import { useEffect, useRef, useState } from "react";
import { NewProfileDialog } from "../profiles/NewProfileDialog/NewProfileDialog";
import { ProfilesContent } from "../profiles/ProfilesContent";
import { ProfilesErrorNotice } from "../profiles/ProfilesErrorNotice";
import { useProfilesStore } from "../profiles/useProfilesStore";
import { AppHeader } from "./AppHeader";

export function App() {
  const { selectedProfile, loading, error, loadProfiles, selectProfile } =
    useProfilesStore();
  const [creating, setCreating] = useState(false);
  const profileId = selectedProfile?.id;
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    void loadProfiles();
  }, [loadProfiles]);
  useEffect(() => {
    if (!loading) main.current!.focus();
  }, [profileId, loading]);
  return (
    <>
      <AppHeader
        hasSelectedProfile={selectedProfile !== null}
        onLogout={() => void loadProfiles()}
      />
      <main
        ref={main}
        tabIndex={-1}
        aria-busy={loading}
        className="mx-auto max-w-5xl px-5 py-9 focus:outline-none sm:px-8 sm:pt-16 sm:pb-14"
      >
        {error && (
          <ProfilesErrorNotice
            error={error}
            onRetry={() => void loadProfiles()}
          />
        )}
        <ProfilesContent onCreate={() => setCreating(true)} />
      </main>
      {creating && (
        <NewProfileDialog
          onClose={() => setCreating(false)}
          onCreated={(profile) => {
            setCreating(false);
            selectProfile(profile);
          }}
        />
      )}
    </>
  );
}
