"use client";

import React from "react";
import { useCourses, Course } from "@/hooks/useCourses";

// Course videos carry over from run to run, but should be replaced once they are
// more than two years old. A video is dated by the earliest run whose
// videoRecorded box is checked (repeat runs carry the box over), so this assumes
// each course still uses its first-run video.

const seasonOrder: Record<string, number> = { "Spring A": 0, "Spring B": 1, "Summer A": 2, "Summer B": 3, "Fall A": 4, "Fall B": 5 };

function termKey(term: string): number {
  const [year, ...rest] = term.split(" ");
  return parseInt(year) * 10 + (seasonOrder[rest.join(" ")] ?? 0);
}

export default function CourseVideos() {
  const { courses, isLoading } = useCourses();
  if (isLoading) return null;

  const byCode = new Map<string, Course[]>();
  for (const c of courses) {
    if (!c.code.startsWith("MAIL")) continue;
    byCode.set(c.code, [...(byCode.get(c.code) ?? []), c]);
  }

  const rows = [...byCode.entries()]
    .map(([code, runs]) => {
      runs.sort((a, b) => termKey(a.term) - termKey(b.term));
      const first = runs.find((r) => r.checkpoints.videoRecorded === true);
      const next = first ? runs.find((r) => termKey(r.term) > termKey(first.term)) : undefined;
      const stale = !!(first && next && termKey(next.term) >= termKey(first.term) + 20);
      return { code, first, next, stale };
    })
    .sort((a, b) => a.code.localeCompare(b.code));

  return (
    <div className="mb-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
      <h3 className="font-medium text-gray-700 mb-1">Course &amp; Student Videos</h3>
      <p className="text-sm text-gray-600 mb-3 max-w-3xl">
        The 30-second course videos carry over from run to run. Replace any video that will be more than two years old
        by the course&rsquo;s next run. Also invite students to record short videos about their MAIL experience.
      </p>
      <table className="text-sm">
        <thead>
          <tr className="text-left text-gray-500 border-b border-gray-200">
            <th className="py-1 pr-6 font-medium">Course</th>
            <th className="py-1 pr-6 font-medium">Video from</th>
            <th className="py-1 pr-6 font-medium">Next run</th>
            <th className="py-1 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ code, first, next, stale }) => (
            <tr key={code} className="border-b border-gray-100">
              <td className="py-1 pr-6 font-medium text-gray-800">{code}</td>
              <td className="py-1 pr-6 text-gray-600">{first ? `${first.term} (${first.faculty})` : "—"}</td>
              <td className="py-1 pr-6 text-gray-600">{next ? `${next.term} (${next.faculty})` : "not scheduled"}</td>
              <td className="py-1">
                {!first ? (
                  <span className="text-amber-600">No video yet</span>
                ) : stale ? (
                  <span className="font-semibold text-rose-600">Replace before next run</span>
                ) : (
                  <span className="text-gray-500">OK</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
