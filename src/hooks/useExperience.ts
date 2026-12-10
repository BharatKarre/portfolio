
import { useEffect, useState } from "react";
import { getExperiences } from "../services/experienceService";
import type { Experience } from "../models/experience";

export function useExperience() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadExperiences() {
      try {
        const data = await getExperiences();

        if (active) {
          setExperiences(data);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load experience."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadExperiences();

    return () => {
      active = false;
    };
  }, []);

  return { experiences, loading, error };
}
