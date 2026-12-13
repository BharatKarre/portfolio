import type { Experience } from "../models/experience";

const millisecondsPerYear = 365 * 24 * 60 * 60 * 1000;

interface DateRange {
    start: number;
    end: number;
}

export function getTotalExperienceYears(
    experiences: Experience[],
    asOfDate = new Date()
): number {
    const today = asOfDate.getTime();
    const ranges = experiences
        .map((experience): DateRange => ({
            start: Date.parse(experience.startDate),
            end: Math.min(
                experience.isCurrentRole || !experience.endDate
                    ? today
                    : Date.parse(experience.endDate),
                today
            ),
        }))
        .filter((range) => range.start < today && range.end > range.start)
        .sort((left, right) => left.start - right.start);

    const mergedRanges: DateRange[] = [];

    for (const range of ranges) {
        const previous = mergedRanges[mergedRanges.length - 1];

        if (previous && range.start <= previous.end) {
            previous.end = Math.max(previous.end, range.end);
        } else {
            mergedRanges.push({ ...range });
        }
    }

    const totalDuration = mergedRanges.reduce(
        (total, range) => total + range.end - range.start,
        0
    );

    return Math.floor(totalDuration / millisecondsPerYear);
}

export function formatExperienceYears(years: number): string {
    return years > 0 ? `${years}+` : "<1";
}
