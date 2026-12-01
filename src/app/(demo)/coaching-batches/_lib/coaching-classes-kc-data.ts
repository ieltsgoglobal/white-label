type CoachingCourseTitle =
    | "IELTS" | "PTE" | "DET" | "TOEFL" | "GRE/GMAT" | "SAT"
    | "German (A1)" | "German (A2)" | "German (B1)"
    | "French (A1)" | "French (A2)" | "French (B1)";

type MonthNumber = "01" | "02" | "03" | "04" | "05" | "06" | "07" | "08" | "09" | "10" | "11" | "12";
type MonthName =
    | "January" | "February" | "March" | "April" | "May" | "June"
    | "July" | "August" | "September" | "October" | "November" | "December";
type MonthAbbreviation = "Jan" | "Feb" | "Mar" | "Apr" | "May" | "Jun" | "Jul" | "Aug" | "Sep" | "Oct" | "Nov" | "Dec";
type NonZeroDigit = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
type DayOfMonth = `${NonZeroDigit | 10 | 20 | 30 | 31}` | `${1 | 2}${NonZeroDigit}`;
type CoachingClassStartTime = `${NonZeroDigit | 10 | 11 | 12}:${0 | 1 | 2 | 3 | 4 | 5}${0 | NonZeroDigit} ${"AM" | "PM"}`;

type CoachingClassesCalendarMonth = {
    id: `${number}-${MonthNumber}`;
    title: `${MonthName} ${number}`;
    range: `${MonthAbbreviation} ${number}, ${number} - ${MonthAbbreviation} ${number}, ${number}`;
    badgeMonth: MonthAbbreviation;
    days: {
        date: DayOfMonth;
        muted?: boolean;
        events: {
            title: CoachingCourseTitle;
            time: CoachingClassStartTime;
        }[];
    }[];
};

export const COACHING_CLASSES_KC_DATA = [
    {
        id: "2025-12",
        title: "December 2025",
        range: "Dec 1, 2025 - Dec 31, 2025",
        badgeMonth: "Dec",
        days: [
            { date: "30", muted: true, events: [] },
            { date: "31", muted: true, events: [] },
            {
                date: "1",
                events: [
                    {
                        title: "IELTS",
                        time: "7:00 AM",
                    },
                    {
                        title: "PTE",
                        time: "9:00 AM",
                    },
                ],
            },
            {
                date: "2",
                events: [
                    {
                        title: "IELTS",
                        time: "5:30 PM",
                    },
                ],
            },
            { date: "3", events: [] },
            {
                date: "4",
                events: [
                    {
                        title: "French (A1)",
                        time: "6:30 AM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "9:00 AM",
                    },
                    {
                        title: "German (A2)",
                        time: "7:30 AM",
                    },
                ],
            },
            {
                date: "5",
                events: [
                    {
                        title: "French (A1)",
                        time: "5:00 PM",
                    },
                    {
                        title: "SAT",
                        time: "6:30 AM",
                    },
                ],
            },
            { date: "6", events: [] },
            {
                date: "7",
                events: [
                    {
                        title: "German (A2)",
                        time: "6:30 AM",
                    },
                ],
            },
            {
                date: "8",
                events: [
                    {
                        title: "DET",
                        time: "6:30 AM",
                    },
                    {
                        title: "IELTS",
                        time: "6:00 PM",
                    },
                    {
                        title: "German (A2)",
                        time: "5:00 PM",
                    },
                ],
            },
            {
                date: "9",
                events: [
                    {
                        title: "SAT",
                        time: "6:00 PM",
                    },
                    {
                        title: "German (A2)",
                        time: "6:00 PM",
                    },
                    {
                        title: "French (A1)",
                        time: "9:00 AM",
                    },
                ],
            },
            {
                date: "10",
                events: [
                    {
                        title: "GRE/GMAT",
                        time: "7:00 AM",
                    },
                ],
            },
            { date: "11", events: [] },
            {
                date: "12",
                events: [
                    {
                        title: "IELTS",
                        time: "6:30 AM",
                    },
                ],
            },
            {
                date: "13",
                events: [
                    {
                        title: "IELTS",
                        time: "9:00 AM",
                    },
                ],
            },
            {
                date: "14",
                events: [
                    {
                        title: "GRE/GMAT",
                        time: "6:30 AM",
                    },
                    {
                        title: "PTE",
                        time: "9:00 AM",
                    },
                ],
            },
            {
                date: "15",
                events: [
                    {
                        title: "IELTS",
                        time: "10:30 PM",
                    },
                    {
                        title: "DET",
                        time: "7:30 PM",
                    },
                    {
                        title: "TOEFL",
                        time: "5:30 PM",
                    },
                    {
                        title: "German (A1)",
                        time: "8:30 PM",
                    },
                ],
            },
            { date: "16", events: [] },
            {
                date: "17",
                events: [
                    {
                        title: "TOEFL",
                        time: "6:30 AM",
                    },
                    {
                        title: "SAT",
                        time: "10:00 PM",
                    },
                ],
            },
            { date: "18", events: [] },
            { date: "19", events: [] },
            { date: "20", events: [] },
            {
                date: "21",
                events: [
                    {
                        title: "DET",
                        time: "7:30 AM",
                    },
                ],
            },
            {
                date: "22",
                events: [
                    {
                        title: "DET",
                        time: "7:30 PM",
                    },
                    {
                        title: "German (A2)",
                        time: "10:30 PM",
                    },
                    {
                        title: "IELTS",
                        time: "9:00 AM",
                    },
                ],
            },
            { date: "23", events: [] },
            {
                date: "24",
                events: [
                    {
                        title: "DET",
                        time: "8:30 PM",
                    },
                ],
            },
            {
                date: "25",
                events: [
                    {
                        title: "French (A1)",
                        time: "5:30 PM",
                    },
                    {
                        title: "SAT",
                        time: "9:00 AM",
                    },
                ],
            },
            { date: "26", events: [] },
            {
                date: "27",
                events: [
                    {
                        title: "DET",
                        time: "6:30 PM",
                    },
                    {
                        title: "French (A1)",
                        time: "7:30 PM",
                    },
                    {
                        title: "PTE",
                        time: "6:30 AM",
                    },
                ],
            },
            {
                date: "28",
                events: [
                    {
                        title: "GRE/GMAT",
                        time: "7:30 AM",
                    },
                    {
                        title: "French (A1)",
                        time: "7:00 AM",
                    },
                    {
                        title: "PTE",
                        time: "6:30 PM",
                    },
                ],
            },
            {
                date: "29",
                events: [
                    {
                        title: "GRE/GMAT",
                        time: "6:00 PM",
                    },
                ],
            },
            { date: "30", events: [] },
            { date: "31", events: [] },
            { date: "1", muted: true, events: [] },
            { date: "2", muted: true, events: [] },
        ],
    },
    {
        id: "2026-01",
        title: "January 2026",
        range: "Jan 1, 2026 - Jan 31, 2026",
        badgeMonth: "Jan",
        days: [
            { date: "30", muted: true, events: [] },
            { date: "31", muted: true, events: [] },
            {
                date: "1",
                events: [
                    {
                        title: "IELTS",
                        time: "10:00 AM",
                    },
                    {
                        title: "PTE",
                        time: "5:00 PM",
                    },
                ],
            },
            {
                date: "2",
                events: [
                    {
                        title: "SAT",
                        time: "11:00 AM",
                    },
                    {
                        title: "French (A1)",
                        time: "6:00 PM",
                    },
                ],
            },
            {
                date: "3",
                events: [
                    {
                        title: "GRE/GMAT",
                        time: "9:00 AM",
                    },
                    {
                        title: "French (A1)",
                        time: "10:00 PM",
                    },
                    {
                        title: "PTE",
                        time: "10:00 PM",
                    },
                ],
            },
            {
                date: "4",
                events: [
                    {
                        title: "IELTS",
                        time: "6:30 PM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "7:30 PM",
                    },
                    {
                        title: "DET",
                        time: "10:00 PM",
                    },
                ],
            },
            {
                date: "5",
                events: [
                    {
                        title: "IELTS",
                        time: "8:00 PM",
                    },
                    {
                        title: "German (A2)",
                        time: "7:30 AM",
                    },
                ],
            },
            {
                date: "6",
                events: [
                    {
                        title: "PTE",
                        time: "6:30 AM",
                    },
                    {
                        title: "IELTS",
                        time: "6:00 PM",
                    },
                ],
            },
            {
                date: "7",
                events: [
                    {
                        title: "TOEFL",
                        time: "8:00 PM",
                    },
                    {
                        title: "German (A2)",
                        time: "10:30 PM",
                    },
                    {
                        title: "French (A1)",
                        time: "7:30 PM",
                    },
                ],
            },
            { date: "8", events: [] },
            {
                date: "9",
                events: [
                    {
                        title: "GRE/GMAT",
                        time: "5:00 PM",
                    },
                ],
            },
            {
                date: "10",
                events: [
                    {
                        title: "TOEFL",
                        time: "5:30 PM",
                    },
                    {
                        title: "German (A1)",
                        time: "9:00 AM",
                    },
                    {
                        title: "DET",
                        time: "6:00 PM",
                    },
                ],
            },
            { date: "11", events: [] },
            { date: "12", events: [] },
            {
                date: "13",
                events: [
                    {
                        title: "DET",
                        time: "8:30 PM",
                    },
                ],
            },
            { date: "14", events: [] },
            { date: "15", events: [] },
            {
                date: "16",
                events: [
                    {
                        title: "German (A1)",
                        time: "8:00 AM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "6:00 PM",
                    },
                    {
                        title: "IELTS",
                        time: "10:00 PM",
                    },
                ],
            },
            {
                date: "17",
                events: [
                    {
                        title: "SAT",
                        time: "6:30 PM",
                    },
                    {
                        title: "IELTS",
                        time: "10:00 PM",
                    },
                ],
            },
            { date: "18", events: [] },
            {
                date: "19",
                events: [
                    {
                        title: "DET",
                        time: "9:00 AM",
                    },
                    {
                        title: "German (A1)",
                        time: "8:30 PM",
                    },
                    {
                        title: "IELTS",
                        time: "8:00 AM",
                    },
                ],
            },
            {
                date: "20",
                events: [
                    {
                        title: "French (A1)",
                        time: "8:30 PM",
                    },
                ],
            },
            { date: "21", events: [] },
            {
                date: "22",
                events: [
                    {
                        title: "TOEFL",
                        time: "10:30 PM",
                    },
                ],
            },
            {
                date: "23",
                events: [
                    {
                        title: "SAT",
                        time: "6:30 AM",
                    },
                    {
                        title: "German (A1)",
                        time: "7:30 PM",
                    },
                    {
                        title: "French (A1)",
                        time: "6:00 PM",
                    },
                ],
            },
            {
                date: "24",
                events: [
                    {
                        title: "French (A1)",
                        time: "7:30 PM",
                    },
                    {
                        title: "DET",
                        time: "6:30 PM",
                    },
                    {
                        title: "TOEFL",
                        time: "6:30 AM",
                    },
                ],
            },
            { date: "25", events: [] },
            {
                date: "26",
                events: [
                    {
                        title: "DET",
                        time: "8:30 PM",
                    },
                    {
                        title: "TOEFL",
                        time: "7:30 PM",
                    },
                ],
            },
            {
                date: "27",
                events: [
                    {
                        title: "IELTS",
                        time: "7:30 PM",
                    },
                    {
                        title: "TOEFL",
                        time: "7:30 PM",
                    },
                    {
                        title: "SAT",
                        time: "10:30 PM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "9:00 AM",
                    },
                ],
            },
            { date: "28", events: [] },
            { date: "29", events: [] },
            {
                date: "30",
                events: [
                    {
                        title: "SAT",
                        time: "6:30 AM",
                    },
                    {
                        title: "TOEFL",
                        time: "5:30 PM",
                    },
                ],
            },
            {
                date: "31",
                events: [
                    {
                        title: "German (A1)",
                        time: "6:30 PM",
                    },
                ],
            },
            { date: "1", muted: true, events: [] },
            { date: "2", muted: true, events: [] },
        ],
    },
    {
        id: "2026-02",
        title: "February 2026",
        range: "Feb 1, 2026 - Feb 28, 2026",
        badgeMonth: "Feb",
        days: [
            { date: "30", muted: true, events: [] },
            { date: "31", muted: true, events: [] },
            {
                date: "1",
                events: [
                    {
                        title: "GRE/GMAT",
                        time: "9:00 AM",
                    },
                ],
            },
            { date: "2", events: [] },
            { date: "3", events: [] },
            {
                date: "4",
                events: [
                    {
                        title: "IELTS",
                        time: "6:00 PM",
                    },
                    {
                        title: "German (A1)",
                        time: "7:30 AM",
                    },
                    {
                        title: "SAT",
                        time: "10:00 PM",
                    },
                ],
            },
            {
                date: "5",
                events: [
                    {
                        title: "GRE/GMAT",
                        time: "5:30 PM",
                    },
                    {
                        title: "DET",
                        time: "7:30 AM",
                    },
                    {
                        title: "French (A1)",
                        time: "10:30 PM",
                    },
                ],
            },
            {
                date: "6",
                events: [
                    {
                        title: "PTE",
                        time: "8:00 PM",
                    },
                    {
                        title: "French (A1)",
                        time: "7:30 AM",
                    },
                    {
                        title: "SAT",
                        time: "8:30 PM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "6:30 PM",
                    },
                ],
            },
            { date: "7", events: [] },
            {
                date: "8",
                events: [
                    {
                        title: "PTE",
                        time: "8:00 PM",
                    },
                    {
                        title: "DET",
                        time: "8:30 PM",
                    },
                ],
            },
            {
                date: "9",
                events: [
                    {
                        title: "TOEFL",
                        time: "8:30 PM",
                    },
                    {
                        title: "IELTS",
                        time: "7:30 PM",
                    },
                    {
                        title: "German (A1)",
                        time: "8:00 AM",
                    },
                    {
                        title: "PTE",
                        time: "8:30 PM",
                    },
                ],
            },
            {
                date: "10",
                events: [
                    {
                        title: "German (A1)",
                        time: "7:30 PM",
                    },
                ],
            },
            { date: "11", events: [] },
            { date: "12", events: [] },
            {
                date: "13",
                events: [
                    {
                        title: "DET",
                        time: "8:00 AM",
                    },
                ],
            },
            {
                date: "14",
                events: [
                    {
                        title: "IELTS",
                        time: "7:30 AM",
                    },
                    {
                        title: "German (A1)",
                        time: "10:30 PM",
                    },
                    {
                        title: "German (A2)",
                        time: "5:00 PM",
                    },
                    {
                        title: "TOEFL",
                        time: "7:00 AM",
                    },
                ],
            },
            {
                date: "15",
                events: [
                    {
                        title: "PTE",
                        time: "6:00 PM",
                    },
                    {
                        title: "DET",
                        time: "10:00 PM",
                    },
                ],
            },
            { date: "16", events: [] },
            {
                date: "17",
                events: [
                    {
                        title: "French (A1)",
                        time: "6:30 PM",
                    },
                ],
            },
            { date: "18", events: [] },
            { date: "19", events: [] },
            {
                date: "20",
                events: [
                    {
                        title: "TOEFL",
                        time: "6:00 PM",
                    },
                    {
                        title: "SAT",
                        time: "10:30 PM",
                    },
                ],
            },
            {
                date: "21",
                events: [
                    {
                        title: "German (A2)",
                        time: "7:00 AM",
                    },
                    {
                        title: "IELTS",
                        time: "5:00 PM",
                    },
                    {
                        title: "DET",
                        time: "5:00 PM",
                    },
                    {
                        title: "German (A1)",
                        time: "6:30 AM",
                    },
                ],
            },
            { date: "22", events: [] },
            { date: "23", events: [] },
            {
                date: "24",
                events: [
                    {
                        title: "GRE/GMAT",
                        time: "6:30 PM",
                    },
                    {
                        title: "German (A1)",
                        time: "7:00 AM",
                    },
                    {
                        title: "IELTS",
                        time: "8:00 AM",
                    },
                ],
            },
            { date: "25", events: [] },
            {
                date: "26",
                events: [
                    {
                        title: "DET",
                        time: "7:00 AM",
                    },
                    {
                        title: "IELTS",
                        time: "7:00 AM",
                    },
                ],
            },
            {
                date: "27",
                events: [
                    {
                        title: "German (A2)",
                        time: "6:00 PM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "7:00 AM",
                    },
                ],
            },
            {
                date: "28",
                events: [
                    {
                        title: "German (A1)",
                        time: "8:00 PM",
                    },
                    {
                        title: "SAT",
                        time: "8:00 PM",
                    },
                    {
                        title: "IELTS",
                        time: "6:30 PM",
                    },
                ],
            },
            { date: "1", muted: true, events: [] },
            { date: "2", muted: true, events: [] },
        ],
    },
    {
        id: "2026-03",
        title: "March 2026",
        range: "Mar 1, 2026 - Mar 31, 2026",
        badgeMonth: "Mar",
        days: [
            { date: "30", muted: true, events: [] },
            { date: "31", muted: true, events: [] },
            {
                date: "1",
                events: [
                    {
                        title: "DET",
                        time: "8:00 AM",
                    },
                    {
                        title: "German (A1)",
                        time: "8:00 PM",
                    },
                ],
            },
            { date: "2", events: [] },
            {
                date: "3",
                events: [
                    {
                        title: "PTE",
                        time: "6:30 PM",
                    },
                    {
                        title: "IELTS",
                        time: "9:00 AM",
                    },
                    {
                        title: "German (A1)",
                        time: "8:30 PM",
                    },
                ],
            },
            { date: "4", events: [] },
            {
                date: "5",
                events: [
                    {
                        title: "IELTS",
                        time: "8:30 PM",
                    },
                    {
                        title: "PTE",
                        time: "10:00 PM",
                    },
                    {
                        title: "German (A1)",
                        time: "5:30 PM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "7:30 PM",
                    },
                ],
            },
            {
                date: "6",
                events: [
                    {
                        title: "SAT",
                        time: "5:30 PM",
                    },
                    {
                        title: "German (A1)",
                        time: "6:30 AM",
                    },
                ],
            },
            {
                date: "7",
                events: [
                    {
                        title: "German (A2)",
                        time: "6:00 PM",
                    },
                    {
                        title: "TOEFL",
                        time: "5:00 PM",
                    },
                    {
                        title: "French (A1)",
                        time: "7:30 AM",
                    },
                    {
                        title: "German (A1)",
                        time: "8:30 PM",
                    },
                ],
            },
            {
                date: "8",
                events: [
                    {
                        title: "TOEFL",
                        time: "10:00 AM",
                    },
                    {
                        title: "German (A1)",
                        time: "5:00 PM",
                    },
                ],
            },
            {
                date: "9",
                events: [
                    {
                        title: "IELTS",
                        time: "11:00 AM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "7:00 PM",
                    },
                ],
            },
            {
                date: "10",
                events: [
                    {
                        title: "DET",
                        time: "10:00 PM",
                    },
                    {
                        title: "French (A1)",
                        time: "7:00 AM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "8:00 AM",
                    },
                ],
            },
            {
                date: "11",
                events: [
                    {
                        title: "PTE",
                        time: "6:30 PM",
                    },
                    {
                        title: "German (A2)",
                        time: "8:00 PM",
                    },
                ],
            },
            {
                date: "12",
                events: [
                    {
                        title: "SAT",
                        time: "5:30 PM",
                    },
                ],
            },
            { date: "13", events: [] },
            { date: "14", events: [] },
            { date: "15", events: [] },
            {
                date: "16",
                events: [
                    {
                        title: "TOEFL",
                        time: "8:30 PM",
                    },
                    {
                        title: "German (A1)",
                        time: "7:30 PM",
                    },
                    {
                        title: "PTE",
                        time: "6:00 PM",
                    },
                ],
            },
            { date: "17", events: [] },
            {
                date: "18",
                events: [
                    {
                        title: "SAT",
                        time: "8:00 PM",
                    },
                    {
                        title: "PTE",
                        time: "5:00 PM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "8:30 PM",
                    },
                ],
            },
            {
                date: "19",
                events: [
                    {
                        title: "TOEFL",
                        time: "8:00 AM",
                    },
                    {
                        title: "PTE",
                        time: "6:00 PM",
                    },
                    {
                        title: "German (A1)",
                        time: "5:00 PM",
                    },
                ],
            },
            { date: "20", events: [] },
            { date: "21", events: [] },
            {
                date: "22",
                events: [
                    {
                        title: "IELTS",
                        time: "8:00 AM",
                    },
                ],
            },
            {
                date: "23",
                events: [
                    {
                        title: "SAT",
                        time: "7:30 PM",
                    },
                ],
            },
            {
                date: "24",
                events: [
                    {
                        title: "French (A1)",
                        time: "8:30 PM",
                    },
                ],
            },
            { date: "25", events: [] },
            {
                date: "26",
                events: [
                    {
                        title: "French (A1)",
                        time: "6:30 AM",
                    },
                    {
                        title: "German (A1)",
                        time: "8:30 PM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "8:00 PM",
                    },
                ],
            },
            { date: "27", events: [] },
            { date: "28", events: [] },
            {
                date: "29",
                events: [
                    {
                        title: "French (A1)",
                        time: "8:00 AM",
                    },
                    {
                        title: "TOEFL",
                        time: "5:00 PM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "10:00 PM",
                    },
                ],
            },
            { date: "30", events: [] },
            { date: "31", events: [] },
            { date: "1", muted: true, events: [] },
            { date: "2", muted: true, events: [] },
        ],
    },
    {
        id: "2026-04",
        title: "April 2026",
        range: "Apr 1, 2026 - Apr 30, 2026",
        badgeMonth: "Apr",
        days: [
            { date: "30", muted: true, events: [] },
            { date: "31", muted: true, events: [] },
            {
                date: "1",
                events: [
                    {
                        title: "IELTS",
                        time: "6:30 PM",
                    },
                    {
                        title: "DET",
                        time: "8:00 PM",
                    },
                ],
            },
            {
                date: "2",
                events: [
                    {
                        title: "French (A1)",
                        time: "6:00 PM",
                    },
                    {
                        title: "SAT",
                        time: "10:00 PM",
                    },
                ],
            },
            { date: "3", events: [] },
            { date: "4", events: [] },
            {
                date: "5",
                events: [
                    {
                        title: "TOEFL",
                        time: "6:00 PM",
                    },
                    {
                        title: "French (A1)",
                        time: "5:00 PM",
                    },
                ],
            },
            {
                date: "6",
                events: [
                    {
                        title: "German (A2)",
                        time: "6:30 AM",
                    },
                    {
                        title: "SAT",
                        time: "9:00 AM",
                    },
                    {
                        title: "IELTS",
                        time: "8:00 PM",
                    },
                ],
            },
            {
                date: "7",
                events: [
                    {
                        title: "IELTS",
                        time: "6:00 PM",
                    },
                    {
                        title: "PTE",
                        time: "5:00 PM",
                    },
                    {
                        title: "TOEFL",
                        time: "7:00 AM",
                    },
                ],
            },
            {
                date: "8",
                events: [
                    {
                        title: "PTE",
                        time: "9:00 AM",
                    },
                    {
                        title: "SAT",
                        time: "7:00 AM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "6:00 PM",
                    },
                ],
            },
            { date: "9", events: [] },
            {
                date: "10",
                events: [
                    {
                        title: "DET",
                        time: "8:00 AM",
                    },
                    {
                        title: "German (A2)",
                        time: "10:30 PM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "10:00 PM",
                    },
                ],
            },
            {
                date: "11",
                events: [
                    {
                        title: "GRE/GMAT",
                        time: "7:30 AM",
                    },
                    {
                        title: "SAT",
                        time: "5:00 PM",
                    },
                    {
                        title: "French (A1)",
                        time: "5:00 PM",
                    },
                    {
                        title: "DET",
                        time: "7:30 AM",
                    },
                ],
            },
            {
                date: "12",
                events: [
                    {
                        title: "German (A2)",
                        time: "8:30 PM",
                    },
                    {
                        title: "SAT",
                        time: "7:30 AM",
                    },
                    {
                        title: "German (A1)",
                        time: "6:00 PM",
                    },
                ],
            },
            {
                date: "13",
                events: [
                    {
                        title: "GRE/GMAT",
                        time: "7:30 PM",
                    },
                    {
                        title: "German (A2)",
                        time: "7:00 AM",
                    },
                    {
                        title: "German (A1)",
                        time: "6:30 AM",
                    },
                    {
                        title: "TOEFL",
                        time: "5:30 PM",
                    },
                ],
            },
            { date: "14", events: [] },
            { date: "15", events: [] },
            {
                date: "16",
                events: [
                    {
                        title: "German (A1)",
                        time: "8:00 PM",
                    },
                    {
                        title: "German (A2)",
                        time: "6:30 AM",
                    },
                ],
            },
            {
                date: "17",
                events: [
                    {
                        title: "GRE/GMAT",
                        time: "7:30 AM",
                    },
                    {
                        title: "PTE",
                        time: "5:30 PM",
                    },
                    {
                        title: "French (A1)",
                        time: "6:30 PM",
                    },
                ],
            },
            { date: "18", events: [] },
            {
                date: "19",
                events: [
                    {
                        title: "DET",
                        time: "5:00 PM",
                    },
                ],
            },
            { date: "20", events: [] },
            {
                date: "21",
                events: [
                    {
                        title: "SAT",
                        time: "7:00 AM",
                    },
                ],
            },
            {
                date: "22",
                events: [
                    {
                        title: "DET",
                        time: "6:30 AM",
                    },
                    {
                        title: "SAT",
                        time: "7:00 AM",
                    },
                    {
                        title: "PTE",
                        time: "5:30 PM",
                    },
                ],
            },
            {
                date: "23",
                events: [
                    {
                        title: "SAT",
                        time: "7:30 AM",
                    },
                    {
                        title: "German (A2)",
                        time: "6:30 AM",
                    },
                ],
            },
            {
                date: "24",
                events: [
                    {
                        title: "SAT",
                        time: "6:00 PM",
                    },
                    {
                        title: "German (A2)",
                        time: "6:30 PM",
                    },
                    {
                        title: "PTE",
                        time: "5:30 PM",
                    },
                ],
            },
            { date: "25", events: [] },
            { date: "26", events: [] },
            {
                date: "27",
                events: [
                    {
                        title: "German (A2)",
                        time: "8:30 PM",
                    },
                    {
                        title: "TOEFL",
                        time: "8:00 AM",
                    },
                ],
            },
            {
                date: "28",
                events: [
                    {
                        title: "German (A2)",
                        time: "5:30 PM",
                    },
                    {
                        title: "French (A1)",
                        time: "6:30 PM",
                    },
                    {
                        title: "IELTS",
                        time: "7:00 AM",
                    },
                ],
            },
            { date: "29", events: [] },
            {
                date: "30",
                events: [
                    {
                        title: "German (A2)",
                        time: "7:00 AM",
                    },
                    {
                        title: "French (A1)",
                        time: "6:00 PM",
                    },
                    {
                        title: "German (A1)",
                        time: "7:00 AM",
                    },
                    {
                        title: "DET",
                        time: "9:00 AM",
                    },
                ],
            },
            { date: "1", muted: true, events: [] },
            { date: "2", muted: true, events: [] },
        ],
    },
    {
        id: "2026-05",
        title: "May 2026",
        range: "May 1, 2026 - May 31, 2026",
        badgeMonth: "May",
        days: [
            { date: "30", muted: true, events: [] },
            { date: "31", muted: true, events: [] },
            {
                date: "1",
                events: [
                    {
                        title: "SAT",
                        time: "7:00 AM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "8:00 AM",
                    },
                    {
                        title: "German (A2)",
                        time: "8:30 PM",
                    },
                ],
            },
            { date: "2", events: [] },
            { date: "3", events: [] },
            {
                date: "4",
                events: [
                    {
                        title: "German (A1)",
                        time: "8:30 PM",
                    },
                    {
                        title: "PTE",
                        time: "7:00 AM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "7:30 AM",
                    },
                    {
                        title: "TOEFL",
                        time: "6:00 PM",
                    },
                ],
            },
            {
                date: "5",
                events: [
                    {
                        title: "DET",
                        time: "6:00 PM",
                    },
                ],
            },
            { date: "6", events: [] },
            { date: "7", events: [] },
            { date: "8", events: [] },
            { date: "9", events: [] },
            { date: "10", events: [] },
            { date: "11", events: [] },
            { date: "12", events: [] },
            {
                date: "13",
                events: [
                    {
                        title: "SAT",
                        time: "8:00 PM",
                    },
                    {
                        title: "DET",
                        time: "8:30 PM",
                    },
                    {
                        title: "TOEFL",
                        time: "6:00 PM",
                    },
                ],
            },
            {
                date: "14",
                events: [
                    {
                        title: "German (A1)",
                        time: "6:30 PM",
                    },
                    {
                        title: "French (A1)",
                        time: "8:00 PM",
                    },
                    {
                        title: "TOEFL",
                        time: "8:00 PM",
                    },
                    {
                        title: "German (A2)",
                        time: "10:30 PM",
                    },
                ],
            },
            { date: "15", events: [] },
            {
                date: "16",
                events: [
                    {
                        title: "IELTS",
                        time: "6:30 AM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "6:00 PM",
                    },
                    {
                        title: "SAT",
                        time: "10:00 PM",
                    },
                    {
                        title: "TOEFL",
                        time: "5:00 PM",
                    },
                ],
            },
            { date: "17", events: [] },
            {
                date: "18",
                events: [
                    {
                        title: "French (A1)",
                        time: "6:00 PM",
                    },
                    {
                        title: "German (A2)",
                        time: "6:30 AM",
                    },
                ],
            },
            { date: "19", events: [] },
            {
                date: "20",
                events: [
                    {
                        title: "DET",
                        time: "8:30 PM",
                    },
                    {
                        title: "TOEFL",
                        time: "7:30 PM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "6:30 AM",
                    },
                    {
                        title: "French (A1)",
                        time: "6:00 PM",
                    },
                ],
            },
            { date: "21", events: [] },
            {
                date: "22",
                events: [
                    {
                        title: "TOEFL",
                        time: "10:00 PM",
                    },
                ],
            },
            {
                date: "23",
                events: [
                    {
                        title: "SAT",
                        time: "7:00 AM",
                    },
                    {
                        title: "PTE",
                        time: "6:00 PM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "7:00 AM",
                    },
                ],
            },
            {
                date: "24",
                events: [
                    {
                        title: "French (A1)",
                        time: "5:00 PM",
                    },
                ],
            },
            {
                date: "25",
                events: [
                    {
                        title: "French (A1)",
                        time: "8:00 AM",
                    },
                ],
            },
            {
                date: "26",
                events: [
                    {
                        title: "IELTS",
                        time: "8:30 PM",
                    },
                    {
                        title: "German (A2)",
                        time: "8:00 PM",
                    },
                ],
            },
            {
                date: "27",
                events: [
                    {
                        title: "IELTS",
                        time: "7:30 AM",
                    },
                    {
                        title: "German (A2)",
                        time: "6:30 AM",
                    },
                    {
                        title: "SAT",
                        time: "8:30 PM",
                    },
                ],
            },
            {
                date: "28",
                events: [
                    {
                        title: "German (A2)",
                        time: "6:30 AM",
                    },
                    {
                        title: "DET",
                        time: "8:00 PM",
                    },
                    {
                        title: "IELTS",
                        time: "8:00 PM",
                    },
                ],
            },
            { date: "29", events: [] },
            {
                date: "30",
                events: [
                    {
                        title: "DET",
                        time: "8:00 PM",
                    },
                    {
                        title: "IELTS",
                        time: "8:30 PM",
                    },
                ],
            },
            {
                date: "31",
                events: [
                    {
                        title: "IELTS",
                        time: "5:30 PM",
                    },
                ],
            },
            { date: "1", muted: true, events: [] },
            { date: "2", muted: true, events: [] },
        ],
    },
    {
        id: "2026-06",
        title: "June 2026",
        range: "Jun 1, 2026 - Jun 30, 2026",
        badgeMonth: "Jun",
        days: [
            { date: "30", muted: true, events: [] },
            { date: "31", muted: true, events: [] },
            { date: "1", events: [] },
            {
                date: "2",
                events: [
                    {
                        title: "German (A1)",
                        time: "7:30 PM",
                    },
                    {
                        title: "SAT",
                        time: "7:30 AM",
                    },
                ],
            },
            { date: "3", events: [] },
            { date: "4", events: [] },
            {
                date: "5",
                events: [
                    {
                        title: "GRE/GMAT",
                        time: "6:00 PM",
                    },
                    {
                        title: "German (A2)",
                        time: "6:30 PM",
                    },
                    {
                        title: "PTE",
                        time: "7:30 PM",
                    },
                ],
            },
            { date: "6", events: [] },
            {
                date: "7",
                events: [
                    {
                        title: "TOEFL",
                        time: "9:00 AM",
                    },
                ],
            },
            {
                date: "8",
                events: [
                    {
                        title: "TOEFL",
                        time: "7:30 AM",
                    },
                    {
                        title: "IELTS",
                        time: "10:30 PM",
                    },
                ],
            },
            {
                date: "9",
                events: [
                    {
                        title: "French (A1)",
                        time: "6:00 PM",
                    },
                    {
                        title: "German (A2)",
                        time: "10:30 PM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "7:00 AM",
                    },
                ],
            },
            {
                date: "10",
                events: [
                    {
                        title: "DET",
                        time: "7:00 AM",
                    },
                    {
                        title: "IELTS",
                        time: "6:00 PM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "6:30 AM",
                    },
                    {
                        title: "PTE",
                        time: "5:00 PM",
                    },
                ],
            },
            {
                date: "11",
                events: [
                    {
                        title: "DET",
                        time: "8:30 PM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "8:30 PM",
                    },
                    {
                        title: "German (A2)",
                        time: "9:00 AM",
                    },
                ],
            },
            {
                date: "12",
                events: [
                    {
                        title: "SAT",
                        time: "5:30 PM",
                    },
                    {
                        title: "German (A1)",
                        time: "10:30 PM",
                    },
                ],
            },
            {
                date: "13",
                events: [
                    {
                        title: "French (A1)",
                        time: "5:30 PM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "6:30 AM",
                    },
                    {
                        title: "German (A2)",
                        time: "10:30 PM",
                    },
                ],
            },
            {
                date: "14",
                events: [
                    {
                        title: "GRE/GMAT",
                        time: "6:30 PM",
                    },
                    {
                        title: "PTE",
                        time: "6:00 PM",
                    },
                    {
                        title: "French (A1)",
                        time: "6:30 PM",
                    },
                ],
            },
            {
                date: "15",
                events: [
                    {
                        title: "French (A1)",
                        time: "6:30 PM",
                    },
                ],
            },
            {
                date: "16",
                events: [
                    {
                        title: "SAT",
                        time: "7:30 PM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "10:30 PM",
                    },
                ],
            },
            { date: "17", events: [] },
            {
                date: "18",
                events: [
                    {
                        title: "PTE",
                        time: "10:00 PM",
                    },
                    {
                        title: "SAT",
                        time: "7:30 AM",
                    },
                    {
                        title: "German (A2)",
                        time: "6:00 PM",
                    },
                ],
            },
            { date: "19", events: [] },
            {
                date: "20",
                events: [
                    {
                        title: "TOEFL",
                        time: "8:00 AM",
                    },
                    {
                        title: "IELTS",
                        time: "7:00 AM",
                    },
                ],
            },
            { date: "21", events: [] },
            {
                date: "22",
                events: [
                    {
                        title: "GRE/GMAT",
                        time: "10:30 PM",
                    },
                ],
            },
            {
                date: "23",
                events: [
                    {
                        title: "French (A1)",
                        time: "5:30 PM",
                    },
                    {
                        title: "PTE",
                        time: "6:30 AM",
                    },
                    {
                        title: "DET",
                        time: "7:30 AM",
                    },
                ],
            },
            {
                date: "24",
                events: [
                    {
                        title: "DET",
                        time: "6:30 AM",
                    },
                    {
                        title: "German (A2)",
                        time: "8:00 AM",
                    },
                    {
                        title: "German (A1)",
                        time: "10:30 PM",
                    },
                    {
                        title: "TOEFL",
                        time: "5:30 PM",
                    },
                ],
            },
            { date: "25", events: [] },
            {
                date: "26",
                events: [
                    {
                        title: "SAT",
                        time: "9:00 AM",
                    },
                    {
                        title: "DET",
                        time: "10:30 PM",
                    },
                ],
            },
            {
                date: "27",
                events: [
                    {
                        title: "GRE/GMAT",
                        time: "10:30 PM",
                    },
                ],
            },
            {
                date: "28",
                events: [
                    {
                        title: "GRE/GMAT",
                        time: "8:00 PM",
                    },
                ],
            },
            {
                date: "29",
                events: [
                    {
                        title: "German (A2)",
                        time: "9:00 AM",
                    },
                ],
            },
            {
                date: "30",
                events: [
                    {
                        title: "French (A1)",
                        time: "7:30 PM",
                    },
                    {
                        title: "DET",
                        time: "5:30 PM",
                    },
                ],
            },
            { date: "1", muted: true, events: [] },
            { date: "2", muted: true, events: [] },
        ],
    },
    {
        id: "2026-07",
        title: "July 2026",
        range: "Jul 1, 2026 - Jul 31, 2026",
        badgeMonth: "Jul",
        days: [
            { date: "30", muted: true, events: [] },
            { date: "31", muted: true, events: [] },
            {
                date: "1",
                events: [
                    {
                        title: "German (A1)",
                        time: "6:30 PM",
                    },
                ],
            },
            {
                date: "2",
                events: [
                    {
                        title: "SAT",
                        time: "6:00 PM",
                    },
                    {
                        title: "French (A1)",
                        time: "6:30 PM",
                    },
                ],
            },
            {
                date: "3",
                events: [
                    {
                        title: "IELTS",
                        time: "8:00 PM",
                    },
                ],
            },
            {
                date: "4",
                events: [
                    {
                        title: "GRE/GMAT",
                        time: "7:30 AM",
                    },
                ],
            },
            { date: "5", events: [] },
            { date: "6", events: [] },
            {
                date: "7",
                events: [
                    {
                        title: "PTE",
                        time: "8:00 AM",
                    },
                ],
            },
            {
                date: "8",
                events: [
                    {
                        title: "IELTS",
                        time: "10:00 PM",
                    },
                ],
            },
            { date: "9", events: [] },
            {
                date: "10",
                events: [
                    {
                        title: "TOEFL",
                        time: "5:00 PM",
                    },
                    {
                        title: "DET",
                        time: "7:00 AM",
                    },
                    {
                        title: "German (A1)",
                        time: "7:00 AM",
                    },
                    {
                        title: "French (A1)",
                        time: "7:30 AM",
                    },
                ],
            },
            {
                date: "11",
                events: [
                    {
                        title: "IELTS",
                        time: "6:00 PM",
                    },
                ],
            },
            { date: "12", events: [] },
            {
                date: "13",
                events: [
                    {
                        title: "SAT",
                        time: "8:00 PM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "10:00 PM",
                    },
                    {
                        title: "German (A2)",
                        time: "6:00 PM",
                    },
                ],
            },
            { date: "14", events: [] },
            {
                date: "15",
                events: [
                    {
                        title: "IELTS",
                        time: "8:00 AM",
                    },
                ],
            },
            {
                date: "16",
                events: [
                    {
                        title: "French (A1)",
                        time: "8:30 PM",
                    },
                ],
            },
            {
                date: "17",
                events: [
                    {
                        title: "German (A1)",
                        time: "10:00 PM",
                    },
                ],
            },
            {
                date: "18",
                events: [
                    {
                        title: "IELTS",
                        time: "8:00 PM",
                    },
                    {
                        title: "PTE",
                        time: "8:30 PM",
                    },
                ],
            },
            { date: "19", events: [] },
            { date: "20", events: [] },
            { date: "21", events: [] },
            {
                date: "22",
                events: [
                    {
                        title: "DET",
                        time: "10:00 PM",
                    },
                ],
            },
            {
                date: "23",
                events: [
                    {
                        title: "IELTS",
                        time: "10:00 PM",
                    },
                ],
            },
            { date: "24", events: [] },
            {
                date: "25",
                events: [
                    {
                        title: "PTE",
                        time: "6:00 PM",
                    },
                ],
            },
            { date: "26", events: [] },
            {
                date: "27",
                events: [
                    {
                        title: "IELTS",
                        time: "6:00 PM",
                    },
                ],
            },
            { date: "28", events: [] },
            { date: "29", events: [] },
            { date: "30", events: [] },
            {
                date: "31",
                events: [
                    {
                        title: "IELTS",
                        time: "8:00 AM",
                    },
                ],
            },
            { date: "1", muted: true, events: [] },
            { date: "2", muted: true, events: [] },
        ],
    },
    {
        id: "2026-08",
        title: "August 2026",
        range: "Aug 1, 2026 - Aug 31, 2026",
        badgeMonth: "Aug",
        days: [
            { date: "27", muted: true, events: [] },
            { date: "28", muted: true, events: [] },
            { date: "29", muted: true, events: [] },
            { date: "30", muted: true, events: [] },
            { date: "31", muted: true, events: [] },
            { date: "1", events: [] },
            { date: "2", events: [] },
            {
                date: "3",
                events: [
                    {
                        title: "SAT",
                        time: "6:00 PM",
                    },
                    {
                        title: "German (A1)",
                        time: "8:00 PM",
                    },
                ],
            },
            {
                date: "4",
                events: [
                    {
                        title: "IELTS",
                        time: "8:00 PM",
                    },
                    {
                        title: "French (A1)",
                        time: "8:00 AM",
                    },
                ],
            },
            {
                date: "5",
                events: [
                    {
                        title: "PTE",
                        time: "8:00 AM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "7:30 AM",
                    },
                ],
            },
            {
                date: "6",
                events: [
                    {
                        title: "French (A2)",
                        time: "10:00 PM",
                    },
                ],
            },
            {
                date: "7",
                events: [
                    {
                        title: "IELTS",
                        time: "8:00 PM",
                    },
                    {
                        title: "TOEFL",
                        time: "5:00 PM",
                    },
                    {
                        title: "DET",
                        time: "7:00 AM",
                    },
                    {
                        title: "German (B1)",
                        time: "4:00 PM",
                    },
                ],
            },
            { date: "8", events: [] },
            { date: "9", events: [] },
            {
                date: "10",
                events: [
                    {
                        title: "IELTS",
                        time: "2:30 PM",
                    },
                    {
                        title: "German (A1)",
                        time: "10:00 PM",
                    },
                ],
            },
            { date: "11", events: [] },
            {
                date: "12",
                events: [
                    {
                        title: "IELTS",
                        time: "10:00 PM",
                    },
                ],
            },
            {
                date: "13",
                events: [
                    {
                        title: "French (A1)",
                        time: "7:30 AM",
                    },
                ],
            },
            {
                date: "14",
                events: [
                    {
                        title: "IELTS",
                        time: "6:00 PM",
                    },
                    {
                        title: "SAT",
                        time: "8:00 PM",
                    },
                    {
                        title: "German (A2)",
                        time: "8:00 PM",
                    },
                ],
            },
            {
                date: "15",
                events: [
                    {
                        title: "DET",
                        time: "10:00 AM",
                    },
                    {
                        title: "PTE",
                        time: "6:00 PM",
                    },
                ],
            },
            {
                date: "16",
                events: [
                    {
                        title: "IELTS",
                        time: "10:00 AM",
                    },
                    {
                        title: "French (A2)",
                        time: "5:00 PM",
                    },
                ],
            },
            {
                date: "17",
                events: [
                    {
                        title: "PTE",
                        time: "8:30 PM",
                    },
                    {
                        title: "DET",
                        time: "10:00 PM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "8:00 PM",
                    },
                ],
            },
            {
                date: "18",
                events: [
                    {
                        title: "IELTS",
                        time: "8:00 AM",
                    },
                ],
            },
            {
                date: "19",
                events: [
                    {
                        title: "French (B1)",
                        time: "6:30 PM",
                    },
                ],
            },
            {
                date: "20",
                events: [
                    {
                        title: "IELTS",
                        time: "10:00 PM",
                    },
                ],
            },
            {
                date: "21",
                events: [
                    {
                        title: "German (A1)",
                        time: "8:00 AM",
                    },
                ],
            },
            {
                date: "22",
                events: [
                    {
                        title: "SAT",
                        time: "10:30 AM",
                    },
                    {
                        title: "German (B1)",
                        time: "6:00 PM",
                    },
                ],
            },
            {
                date: "23",
                events: [
                    {
                        title: "IELTS",
                        time: "11:00 AM",
                    },
                    {
                        title: "TOEFL",
                        time: "5:00 PM",
                    },
                ],
            },
            {
                date: "24",
                events: [
                    {
                        title: "IELTS",
                        time: "8:00 PM",
                    },
                ],
            },
            {
                date: "25",
                events: [
                    {
                        title: "PTE",
                        time: "6:00 PM",
                    },
                ],
            },
            { date: "26", events: [] },
            {
                date: "27",
                events: [
                    {
                        title: "French (A1)",
                        time: "10:00 PM",
                    },
                ],
            },
            { date: "28", events: [] },
            {
                date: "29",
                events: [
                    {
                        title: "PTE",
                        time: "10:00 AM",
                    },
                    {
                        title: "GRE/GMAT",
                        time: "6:00 PM",
                    },
                ],
            },
            {
                date: "30",
                events: [
                    {
                        title: "IELTS",
                        time: "10:30 AM",
                    },
                    {
                        title: "French (B1)",
                        time: "5:00 PM",
                    },
                ],
            },
            {
                date: "31",
                events: [
                    {
                        title: "IELTS",
                        time: "10:00 PM",
                    },
                ],
            },
            { date: "1", muted: true, events: [] },
            { date: "2", muted: true, events: [] },
            { date: "3", muted: true, events: [] },
            { date: "4", muted: true, events: [] },
            { date: "5", muted: true, events: [] },
            { date: "6", muted: true, events: [] },
        ],
    },
    {
        id: "2026-09",
        title: "September 2026",
        range: "Sep 1, 2026 - Sep 30, 2026",
        badgeMonth: "Sep",
        days: [
            { date: "31", muted: true, events: [] },
            { date: "1", events: [{ title: "IELTS", time: "7:00 AM" }, { title: "PTE", time: "6:00 PM" }] },
            { date: "2", events: [{ title: "German (A1)", time: "7:30 PM" }] },
            { date: "3", events: [{ title: "French (A1)", time: "6:30 PM" }, { title: "GRE/GMAT", time: "8:00 PM" }] },
            { date: "4", events: [{ title: "IELTS", time: "5:30 PM" }] },
            { date: "5", events: [{ title: "SAT", time: "10:00 AM" }, { title: "DET", time: "6:00 PM" }] },
            { date: "6", events: [] },
            { date: "7", events: [{ title: "IELTS", time: "8:00 AM" }, { title: "German (A2)", time: "6:30 PM" }] },
            { date: "8", events: [{ title: "PTE", time: "7:00 PM" }] },
            { date: "9", events: [{ title: "TOEFL", time: "6:30 PM" }, { title: "French (A2)", time: "8:00 PM" }] },
            { date: "10", events: [{ title: "IELTS", time: "6:00 PM" }, { title: "GRE/GMAT", time: "7:30 PM" }] },
            { date: "11", events: [{ title: "DET", time: "5:30 PM" }] },
            { date: "12", events: [{ title: "SAT", time: "11:00 AM" }, { title: "German (B1)", time: "6:00 PM" }] },
            { date: "13", events: [] },
            { date: "14", events: [{ title: "IELTS", time: "7:00 AM" }, { title: "French (A1)", time: "6:30 PM" }] },
            { date: "15", events: [{ title: "PTE", time: "8:00 PM" }] },
            { date: "16", events: [{ title: "German (A1)", time: "7:30 PM" }, { title: "TOEFL", time: "6:00 PM" }] },
            { date: "17", events: [{ title: "IELTS", time: "5:30 PM" }, { title: "GRE/GMAT", time: "8:00 PM" }] },
            { date: "18", events: [{ title: "DET", time: "6:30 PM" }] },
            { date: "19", events: [{ title: "SAT", time: "10:00 AM" }, { title: "French (B1)", time: "5:00 PM" }] },
            { date: "20", events: [] },
            { date: "21", events: [{ title: "IELTS", time: "8:00 AM" }, { title: "German (A2)", time: "6:30 PM" }] },
            { date: "22", events: [{ title: "PTE", time: "7:00 PM" }, { title: "French (A1)", time: "6:00 PM" }] },
            { date: "23", events: [{ title: "TOEFL", time: "5:30 PM" }] },
            { date: "24", events: [{ title: "IELTS", time: "6:00 PM" }, { title: "GRE/GMAT", time: "7:30 PM" }] },
            { date: "25", events: [{ title: "DET", time: "6:30 PM" }] },
            { date: "26", events: [{ title: "SAT", time: "11:00 AM" }, { title: "German (B1)", time: "5:00 PM" }] },
            { date: "27", events: [] },
            { date: "28", events: [{ title: "IELTS", time: "7:00 AM" }, { title: "French (A2)", time: "6:30 PM" }] },
            { date: "29", events: [{ title: "PTE", time: "8:00 PM" }, { title: "German (A1)", time: "7:30 PM" }] },
            { date: "30", events: [{ title: "IELTS", time: "6:00 PM" }, { title: "TOEFL", time: "5:30 PM" }] },
            { date: "1", muted: true, events: [] },
            { date: "2", muted: true, events: [] },
            { date: "3", muted: true, events: [] },
            { date: "4", muted: true, events: [] },
        ],
    },
    {
        id: "2026-10",
        title: "October 2026",
        range: "Oct 1, 2026 - Oct 31, 2026",
        badgeMonth: "Oct",
        days: [
            { date: "28", muted: true, events: [] },
            { date: "29", muted: true, events: [] },
            { date: "30", muted: true, events: [] },
            { date: "1", events: [{ title: "IELTS", time: "7:00 AM" }, { title: "GRE/GMAT", time: "7:30 PM" }] },
            { date: "2", events: [{ title: "PTE", time: "6:00 PM" }, { title: "French (A1)", time: "7:30 PM" }] },
            { date: "3", events: [{ title: "SAT", time: "10:00 AM" }, { title: "DET", time: "6:00 PM" }] },
            { date: "4", events: [] },
            { date: "5", events: [{ title: "IELTS", time: "8:00 AM" }, { title: "German (A1)", time: "6:30 PM" }] },
            { date: "6", events: [{ title: "PTE", time: "7:00 PM" }] },
            { date: "7", events: [{ title: "TOEFL", time: "6:00 PM" }, { title: "French (A2)", time: "7:30 PM" }] },
            { date: "8", events: [{ title: "IELTS", time: "5:30 PM" }, { title: "GRE/GMAT", time: "8:00 PM" }] },
            { date: "9", events: [{ title: "DET", time: "6:30 PM" }] },
            { date: "10", events: [{ title: "SAT", time: "11:00 AM" }, { title: "German (B1)", time: "5:00 PM" }] },
            { date: "11", events: [] },
            { date: "12", events: [{ title: "IELTS", time: "7:00 AM" }, { title: "French (A1)", time: "6:30 PM" }] },
            { date: "13", events: [{ title: "PTE", time: "8:00 PM" }, { title: "German (A2)", time: "6:00 PM" }] },
            { date: "14", events: [{ title: "TOEFL", time: "5:30 PM" }] },
            { date: "15", events: [{ title: "IELTS", time: "6:00 PM" }, { title: "GRE/GMAT", time: "7:30 PM" }] },
            { date: "16", events: [{ title: "DET", time: "6:30 PM" }, { title: "French (B1)", time: "7:00 PM" }] },
            { date: "17", events: [{ title: "SAT", time: "10:00 AM" }, { title: "German (A1)", time: "5:30 PM" }] },
            { date: "18", events: [] },
            { date: "19", events: [{ title: "IELTS", time: "8:00 AM" }, { title: "French (A2)", time: "6:30 PM" }] },
            { date: "20", events: [{ title: "PTE", time: "7:00 PM" }] },
            { date: "21", events: [{ title: "German (B1)", time: "6:00 PM" }, { title: "TOEFL", time: "7:30 PM" }] },
            { date: "22", events: [{ title: "IELTS", time: "5:30 PM" }, { title: "GRE/GMAT", time: "8:00 PM" }] },
            { date: "23", events: [{ title: "DET", time: "6:30 PM" }] },
            { date: "24", events: [{ title: "SAT", time: "11:00 AM" }, { title: "French (A1)", time: "5:00 PM" }] },
            { date: "25", events: [] },
            { date: "26", events: [{ title: "IELTS", time: "7:00 AM" }, { title: "German (A2)", time: "6:30 PM" }] },
            { date: "27", events: [{ title: "PTE", time: "8:00 PM" }, { title: "French (B1)", time: "6:00 PM" }] },
            { date: "28", events: [{ title: "TOEFL", time: "5:30 PM" }] },
            { date: "29", events: [{ title: "IELTS", time: "6:00 PM" }, { title: "GRE/GMAT", time: "7:30 PM" }] },
            { date: "30", events: [{ title: "DET", time: "6:30 PM" }, { title: "German (A1)", time: "7:00 PM" }] },
            { date: "31", events: [{ title: "SAT", time: "10:00 AM" }, { title: "IELTS", time: "5:30 PM" }] },
            { date: "1", muted: true, events: [] },
        ],
    },
    {
        id: "2026-11",
        title: "November 2026",
        range: "Nov 1, 2026 - Nov 30, 2026",
        badgeMonth: "Nov",
        days: [
            { date: "26", muted: true, events: [] },
            { date: "27", muted: true, events: [] },
            { date: "28", muted: true, events: [] },
            { date: "29", muted: true, events: [] },
            { date: "30", muted: true, events: [] },
            { date: "31", muted: true, events: [] },
            { date: "1", events: [] },
            { date: "2", events: [{ title: "IELTS", time: "8:00 AM" }, { title: "German (A1)", time: "6:30 PM" }] },
            { date: "3", events: [{ title: "PTE", time: "7:00 PM" }] },
            { date: "4", events: [{ title: "TOEFL", time: "6:00 PM" }, { title: "French (A2)", time: "7:30 PM" }] },
            { date: "5", events: [{ title: "IELTS", time: "5:30 PM" }, { title: "GRE/GMAT", time: "8:00 PM" }] },
            { date: "6", events: [{ title: "DET", time: "6:30 PM" }] },
            { date: "7", events: [{ title: "SAT", time: "11:00 AM" }, { title: "German (B1)", time: "5:00 PM" }] },
            { date: "8", events: [] },
            { date: "9", events: [{ title: "IELTS", time: "7:00 AM" }, { title: "French (A1)", time: "6:30 PM" }] },
            { date: "10", events: [{ title: "PTE", time: "8:00 PM" }, { title: "German (A2)", time: "6:00 PM" }] },
            { date: "11", events: [{ title: "TOEFL", time: "5:30 PM" }] },
            { date: "12", events: [{ title: "IELTS", time: "6:00 PM" }, { title: "GRE/GMAT", time: "7:30 PM" }] },
            { date: "13", events: [{ title: "DET", time: "6:30 PM" }, { title: "French (B1)", time: "7:00 PM" }] },
            { date: "14", events: [{ title: "SAT", time: "10:00 AM" }, { title: "German (A1)", time: "5:30 PM" }] },
            { date: "15", events: [] },
            { date: "16", events: [{ title: "IELTS", time: "8:00 AM" }, { title: "French (A2)", time: "6:30 PM" }] },
            { date: "17", events: [{ title: "PTE", time: "7:00 PM" }] },
            { date: "18", events: [{ title: "German (B1)", time: "6:00 PM" }, { title: "TOEFL", time: "7:30 PM" }] },
            { date: "19", events: [{ title: "IELTS", time: "5:30 PM" }, { title: "GRE/GMAT", time: "8:00 PM" }] },
            { date: "20", events: [{ title: "DET", time: "6:30 PM" }] },
            { date: "21", events: [{ title: "SAT", time: "11:00 AM" }, { title: "French (A1)", time: "5:00 PM" }] },
            { date: "22", events: [] },
            { date: "23", events: [{ title: "IELTS", time: "7:00 AM" }, { title: "German (A2)", time: "6:30 PM" }] },
            { date: "24", events: [{ title: "PTE", time: "8:00 PM" }, { title: "French (B1)", time: "6:00 PM" }] },
            { date: "25", events: [{ title: "TOEFL", time: "5:30 PM" }] },
            { date: "26", events: [{ title: "IELTS", time: "6:00 PM" }, { title: "GRE/GMAT", time: "7:30 PM" }] },
            { date: "27", events: [{ title: "DET", time: "6:30 PM" }, { title: "German (A1)", time: "7:00 PM" }] },
            { date: "28", events: [{ title: "SAT", time: "10:00 AM" }, { title: "IELTS", time: "5:30 PM" }] },
            { date: "29", events: [] },
            { date: "30", events: [{ title: "IELTS", time: "8:00 AM" }, { title: "German (A1)", time: "6:30 PM" }] },
            { date: "1", muted: true, events: [] },
            { date: "2", muted: true, events: [] },
            { date: "3", muted: true, events: [] },
            { date: "4", muted: true, events: [] },
            { date: "5", muted: true, events: [] },
            { date: "6", muted: true, events: [] },
        ],
    },
    {
        id: "2026-12",
        title: "December 2026",
        range: "Dec 1, 2026 - Dec 31, 2026",
        badgeMonth: "Dec",
        days: [
            { date: "30", muted: true, events: [] },
            { date: "1", events: [{ title: "French (A1)", time: "8:30 PM" }] },
            { date: "2", events: [{ title: "IELTS", time: "6:00 PM" }] },
            { date: "3", events: [{ title: "PTE", time: "6:00 PM" }] },
            { date: "4", events: [{ title: "German (A2)", time: "8:00 AM" }, { title: "French (A2)", time: "4:30 PM" }] },
            { date: "5", events: [{ title: "IELTS", time: "8:00 AM" }] },
            { date: "6", events: [] },
            { date: "7", events: [{ title: "German (A1)", time: "6:30 PM" }] },
            { date: "8", events: [{ title: "DET", time: "7:00 AM" }] },
            { date: "9", events: [{ title: "IELTS", time: "8:00 PM" }] },
            { date: "10", events: [] },
            { date: "11", events: [{ title: "French (A1)", time: "7:30 AM" }] },
            { date: "12", events: [{ title: "IELTS", time: "10:00 PM" }] },
            { date: "13", events: [] },
            { date: "14", events: [{ title: "SAT", time: "8:00 PM" }, { title: "German (A1)", time: "10:00 PM" }] },
            { date: "15", events: [{ title: "PTE", time: "8:00 AM" }] },
            { date: "16", events: [{ title: "IELTS", time: "8:00 PM" }] },
            { date: "17", events: [{ title: "TOEFL", time: "7:00 AM" }] },
            { date: "18", events: [{ title: "GRE/GMAT", time: "10:00 PM" }] },
            { date: "19", events: [{ title: "DET", time: "10:00 PM" }] },
            { date: "20", events: [] },
            { date: "21", events: [{ title: "IELTS", time: "10:00 PM" }] },
            { date: "22", events: [{ title: "German (A1)", time: "8:00 PM" }] },
            { date: "23", events: [] },
            { date: "24", events: [] },
            { date: "25", events: [] },
            { date: "26", events: [] },
            { date: "27", events: [] },
            { date: "28", events: [] },
            { date: "29", events: [{ title: "PTE", time: "8:30 PM" }] },
            { date: "30", events: [] },
            { date: "31", events: [] },
            { date: "1", muted: true, events: [] },
            { date: "2", muted: true, events: [] },
            { date: "3", muted: true, events: [] },
        ],
    },
] satisfies CoachingClassesCalendarMonth[];
