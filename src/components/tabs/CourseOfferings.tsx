"use client";

import React from "react";

// Coordinated MAIL / MACI / EDMG / Opus offerings, Spring 2027 - Spring 2029.
// Static reference data: edit here as plans change. Sources: SoED MACI/MAIL
// rotation workbook (v7); Menssen, Keiser, Stoltz, Distelzweig, Moon emails
// (Oct 2026); Gladney (EDMG, Oct 8); Opus certificate and EDMG web pages;
// MAIL substitution decisions through Dec 5, 2026.
// The Graduate Certificate in Applied AI (EDLD/CPSY/NRSG 677 sections, Applied
// Professional Ethics in AI) is paused and deliberately left off until it proceeds.

const AS_OF = "December 6, 2026";

type Tag = { label: string; proposed?: boolean };
type Entry = { code: string; title: string; who?: string; needInstructor?: boolean; tags?: Tag[] };
type Row =
  | { year: string }
  | { session: string; start: string; rotation: Entry[] | string; extra: Entry[]; subs: Entry[] };

const M610: Entry = { code: "MACI 610", title: "Science of Learning" };
const M620: Entry = { code: "MACI 620", title: "Navigating Change" };
const M540: Entry = { code: "MACI 540", title: "Workplace Communication" };
const M550: Entry = { code: "MACI 550", title: "Persuasion" };
const M560: Entry = { code: "MACI 560", title: "Designing Collaborative Work" };
const NO_MAIL = "No MAIL course (program evaluation)";

const rows: Row[] = [
  { year: "2027" },
  { session: "Spring A", start: "Feb 1",
    rotation: [{ code: "MAIL 680", title: "AI and Institutional Change", who: "Liu; counts toward 659" }],
    extra: [{ code: "MAIL 593", title: "AI Alignment", who: "Stoltz", tags: [{ label: "MACI 530" }] }],
    subs: [M610] },
  { session: "Spring B", start: "Mar 30",
    rotation: [{ code: "MAIL 677", title: "AI Leadership: Health Cases", who: "Beasley" }],
    extra: [], subs: [M620, M540] },
  { session: "Summer A", start: "May 24", rotation: NO_MAIL,
    extra: [{ code: "MAIL 571", title: "AI Applications and Ecosystems", who: "Keiser", tags: [{ label: "MACI 510" }] }],
    subs: [M550] },
  { session: "Summer B", start: "Jul 12", rotation: NO_MAIL,
    extra: [{ code: "MAIL 523", title: "AI, Ethics, and Society", who: "Feeney (one combined section)", tags: [{ label: "MACI 520" }] }],
    subs: [M560] },
  { session: "Fall A", start: "Sep 8",
    rotation: [{ code: "MAIL 503", title: "Foundations and History of AI", who: "Distelzweig" }],
    extra: [{ code: "MAIL 593", title: "AI Alignment", who: "Stoltz", tags: [{ label: "MACI 530" }] }],
    subs: [M610] },
  { session: "Fall B", start: "Oct 28",
    rotation: [{ code: "MAIL 557", title: "AI Literacy for Leaders", needInstructor: true, tags: [{ label: "EDMG 557" }] }],
    extra: [], subs: [M620, M540] },
  { year: "2028" },
  { session: "Spring A", start: "Jan 31",
    rotation: [{ code: "MAIL 571", title: "AI Applications and Ecosystems", who: "Keiser", tags: [{ label: "MACI 510" }] }],
    extra: [{ code: "MAIL 677", title: "as EDMG 504: Cybersecurity and AI in Emergency Management", who: "EDMG recruiting instructor", tags: [{ label: "EDMG 504", proposed: true }] }],
    subs: [M550] },
  { session: "Spring B", start: "Mar 27",
    rotation: [{ code: "MAIL 523", title: "AI, Ethics, and Society", who: "Feeney", tags: [{ label: "MACI 520" }, { label: "EDMG, index pending", proposed: true }] }],
    extra: [], subs: [M560] },
  { session: "Summer A", start: "May 22",
    rotation: [{ code: "MAIL 593", title: "AI Alignment", who: "Stoltz", tags: [{ label: "MACI 530" }] }],
    extra: [], subs: [M610] },
  { session: "Summer B", start: "Jul 10",
    rotation: [{ code: "MAIL 607", title: "Identifying AI Opportunities", needInstructor: true, tags: [{ label: "EDMG 607, being replaced", proposed: true }] }],
    extra: [], subs: [M620, M540] },
  { session: "Fall A", start: "TBA",
    rotation: [{ code: "MAIL 619", title: "Implementing AI Solutions", needInstructor: true }],
    extra: [{ code: "MAIL 571", title: "AI Applications and Ecosystems", who: "Keiser", tags: [{ label: "MACI 510" }] }],
    subs: [M550] },
  { session: "Fall B", start: "TBA",
    rotation: [{ code: "MAIL 643", title: "AI Law, Regulation, Liability and Compliance", needInstructor: true }],
    extra: [{ code: "MAIL 523", title: "AI, Ethics, and Society", who: "Feeney? (Menssen asked Oct 7)", tags: [{ label: "MACI 520" }] }],
    subs: [M560] },
  { year: "2029" },
  { session: "Spring A", start: "TBA",
    rotation: [{ code: "MAIL 659", title: "AI and Communication", who: "retitle to AI and Institutional Change pending", needInstructor: true }],
    extra: [{ code: "MAIL 593", title: "AI Alignment", who: "instructor TBD", tags: [{ label: "MACI 530" }] }],
    subs: [M610] },
  { session: "Spring B", start: "TBA",
    rotation: [{ code: "MAIL 677", title: "AI Leadership in Practice: Topics", needInstructor: true }],
    extra: [], subs: [M620, M540] },
];

type Sub = { course: string; program: string; proposed?: boolean; when: string; replaces: string; status: string };
const subs: Sub[] = [
  { course: "MACI 610 Science of Learning", program: "MACI", when: "Sp 27 A, Fa 27 A, Su 28 A, Sp 29 A", replaces: "MAIL 677",
    status: "Approved case by case (Alicia Border, Spring A 2027)." },
  { course: "MACI 620 Navigating Change", program: "MACI", when: "Sp 27 B, Fa 27 B, Su 28 B, Sp 29 B", replaces: "MAIL 503",
    status: "Only for students who can graduate in Spring 2027 (Sep 28 commitment). Rejected for 607." },
  { course: "MACI 540 Workplace Communication", program: "MACI", when: "Sp 27 B, Fa 27 B, Su 28 B, Sp 29 B", replaces: "Not decided",
    status: "Offered for Spring 2027 with prior approval. No requirement mapping set." },
  { course: "MACI 550 Persuasion; MACI 560 Designing Collaborative Work", program: "MACI", when: "550: Su 27 A, Sp 28 A, Fa 28 A. 560: Su 27 B, Sp 28 B, Fa 28 B", replaces: "Not evaluated",
    status: "Not yet offered to MAIL students." },
  { course: "BUAN 630 Harnessing AI for Competitive Advantage", program: "Opus certificate", when: "Semester calendar; terms not published", replaces: "MAIL 607",
    status: "Approved (Nov 5), pending the Coursedog program revision. At most one Opus course, billed at the MAIL rate. Hybrid format, may meet on campus, can be heavily quantitative." },
  { course: "BETH 635 Ethical and Legal Strategies for AI", program: "Opus certificate", when: "Not published", replaces: "Not evaluated (523 or 643 nearest)",
    status: "Same one-Opus-course limit." },
  { course: "MGMT 708 Storytelling; ENTR 707 Innovation and Corporate Entrepreneurship; BUID 650 Modern Business Mindset", program: "Opus certificate", when: "Not published", replaces: "Not evaluated",
    status: "Same one-Opus-course limit." },
  { course: "EDMG 504 Cybersecurity and the Role of AI in Emergency Management", program: "EDMG", proposed: true, when: "Spring A 2028", replaces: "MAIL 677",
    status: "Proposed as an instance of MAIL 677 (Gladney, Oct 8). Needs cross-listing and an instructor." },
  { course: "Other EDMG courses (EDMG 500-507)", program: "EDMG", proposed: true, when: "EDMG rotation", replaces: "None",
    status: "No AI focus apart from 504. EDMG 557 and 607 are MAIL courses under EDMG numbers." },
];

const unknowns = [
  "MAIL 557 (Fall B 2027) has no instructor since Moon declined on Oct 20. It also serves EDMG students. Moon's Individualized Materials need his permission to reuse.",
  "The extra sections are listed in Banner under MACI numbers only, so MAIL students don't see them as MAIL courses, and each one taken needs a degree-evaluation adjustment.",
  "Opus publishes no term schedule for the certificate courses (ask John Olson).",
  "MACI 610, 620 and 540 instructors after Spring 2027, and MACI 530 in Spring A 2029.",
  "Engineering's Graduate Certificate in Enterprise AI Strategy (SEIS 709, 663, 667, 633) hasn't been evaluated for substitutions.",
];

function TagPill({ tag }: { tag: Tag }) {
  return (
    <span
      className={`inline-block mr-1 mt-1 px-1.5 py-px text-xs rounded border whitespace-nowrap ${
        tag.proposed ? "border-dashed border-gray-400 text-gray-500" : "border-blue-500 text-blue-700"
      }`}
    >
      {tag.label}
    </span>
  );
}

function EntryList({ entries }: { entries: Entry[] | string }) {
  if (typeof entries === "string") return <span className="italic text-gray-400">{entries}</span>;
  if (entries.length === 0) return <span className="italic text-gray-400">None</span>;
  return (
    <>
      {entries.map((e, i) => (
        <div key={i} className={i > 0 ? "mt-2" : ""}>
          <span className="font-semibold text-gray-900">{e.code}</span>{" "}
          <span className="text-gray-800">{e.title}</span>
          {e.who && <span className="text-gray-500"> · {e.who}</span>}
          {e.needInstructor && <span className="font-semibold text-rose-600"> · Instructor needed</span>}
          {e.tags && e.tags.length > 0 && (
            <div>{e.tags.map((t) => <TagPill key={t.label} tag={t} />)}</div>
          )}
        </div>
      ))}
    </>
  );
}

export default function CourseOfferings() {
  return (
    <div>
      <div className="mb-4">
        <h2 className="text-xl font-semibold">Course Offerings, Spring 2027 to Spring 2029</h2>
        <p className="mt-1 text-sm text-gray-600 max-w-3xl">
          One required MAIL course runs in each 7-week session. Most sessions also offer an extra MAIL section through
          a cross-listing or a related course from another program. With the director&rsquo;s prior approval, those
          help students catch up on a missed course. As of {AS_OF}; sessions after Summer 2028 have no published dates.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-gray-500">
          <span><TagPill tag={{ label: "MACI 510" }} /> same course, cross-listed</span>
          <span><TagPill tag={{ label: "EDMG 504", proposed: true }} /> proposed or pending</span>
          <span className="font-semibold text-rose-600">Instructor needed</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b-2 border-blue-500 text-left text-gray-600">
              <th className="py-2 px-2 font-medium w-28">Session</th>
              <th className="py-2 px-2 font-medium">Regular MAIL rotation</th>
              <th className="py-2 px-2 font-medium">Extra MAIL sections through other programs</th>
              <th className="py-2 px-2 font-medium">Non-MAIL courses that may substitute</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) =>
              "year" in r ? (
                <tr key={i} className="bg-blue-50">
                  <td colSpan={4} className="py-1.5 px-2 font-semibold text-blue-800">{r.year}</td>
                </tr>
              ) : (
                <tr key={i} className="border-b border-gray-100 align-top">
                  <td className="py-2.5 px-2 whitespace-nowrap">
                    <div className="font-medium text-gray-900">{r.session}</div>
                    <div className="text-xs text-gray-500">{r.start}</div>
                  </td>
                  <td className="py-2.5 px-2"><EntryList entries={r.rotation} /></td>
                  <td className="py-2.5 px-2"><EntryList entries={r.extra} /></td>
                  <td className="py-2.5 px-2"><EntryList entries={r.subs} /></td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>

      <h3 className="mt-8 mb-1 font-semibold text-gray-800">Courses from other programs that could substitute</h3>
      <p className="mb-3 text-sm text-gray-600 max-w-3xl">
        MAIL has no electives, so a substitute is judged against the specific required course it would replace, and
        the student needs the director&rsquo;s approval before registering. Outside credit must meet the Handbook
        transfer standard as written; for internal UST courses it is a rule of thumb.
      </p>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b-2 border-blue-500 text-left text-gray-600">
              <th className="py-2 px-2 font-medium">Course</th>
              <th className="py-2 px-2 font-medium">When</th>
              <th className="py-2 px-2 font-medium">Could replace</th>
              <th className="py-2 px-2 font-medium">Status and conditions</th>
            </tr>
          </thead>
          <tbody>
            {subs.map((s) => (
              <tr key={s.course} className="border-b border-gray-100 align-top">
                <td className="py-2.5 px-2 max-w-xs">
                  <div className="text-gray-900">{s.course}</div>
                  <TagPill tag={{ label: s.program, proposed: s.proposed }} />
                </td>
                <td className="py-2.5 px-2 text-gray-600">{s.when}</td>
                <td className="py-2.5 px-2 font-medium text-gray-800">{s.replaces}</td>
                <td className="py-2.5 px-2 text-gray-600">{s.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-medium text-gray-700 mb-2">Still unknown</h3>
        <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600">
          {unknowns.map((u) => <li key={u}>{u}</li>)}
        </ul>
      </div>
    </div>
  );
}
