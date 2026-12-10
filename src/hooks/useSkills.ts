import { useEffect, useState } from "react";
import { getSkills } from "../services/skillService";
import type { Skill } from "../models/skill";

export function useSkills() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadSkills() {
      try {
        const data = await getSkills();

        if (active) {
          setSkills(data);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load skills."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadSkills();

    return () => {
      active = false;
    };
  }, []);

  return { skills, loading, error };
}
