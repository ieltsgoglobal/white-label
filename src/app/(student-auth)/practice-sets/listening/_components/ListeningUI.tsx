"use client";

import AudioPlayer from "./AudioPlayer";
import QuizStatusCard from "../../_components/QuizStatusCard";
import QuestionRenderer from "./QuestionRenderer";
import SoundTest from "@/components/mock-tests/sound-check/SoundTest";
import { useEffect, useState } from "react";
import { saveCurrentMockSection, setReviewMode } from "@/lib/mock-tests/indexedDb";
import { normalizePracticeSetsAnswers, transformAnswerAttemptsToJson } from "../_utils/misc";
import { getPracticeSetAnswers, initializePracticeSet, storePracticeSetCorrectAnswers, updatePracticeSetAnswers } from "@/lib/practice-sets/user-submissions/sessionStorage";
import { insertListeningSubmission } from "@/lib/superbase/practice-sets/user-submissions";
import type { getPracticeSetAttempt } from "@/lib/superbase/practice-sets/user-submissions";

type AttemptWithCorrectAnswers = {
    user: string;
    correct: string;
};


export const MAX_LECTURES = 4
const TOTAL_QUESTIONS = 40;

export default function ListeningUI({
    audioUrls,
    questions,
    testPath,
    answers,
    history_attempt_data,
}: {
    audioUrls: string[];
    questions: any[][];
    testPath: string
    answers: string[]
    history_attempt_data: Awaited<ReturnType<typeof getPracticeSetAttempt>>;
}) {
    const [hasCompletedSoundCheck, setHasCompletedSoundCheck] = useState(false);

    const [currentIndex, setCurrentIndex] = useState(0);
    const currentAudioUrl = audioUrls[currentIndex];
    const currentQuestion = questions[currentIndex];

    const [userAttemptsWithAnswers, setUserAttemptsWithAnswers] = useState<AttemptWithCorrectAnswers[]>(
        () =>
            Array.from({ length: TOTAL_QUESTIONS }, (_, i) => ({
                user: "",
                correct: answers[i] || "",
            }))
    );

    const [forceRender, setforceRender] = useState(0);


    // turn OFF isReviewMode on load
    useEffect(() => {
        if (history_attempt_data) { setReviewMode(true); return }
        setReviewMode(false)
    }, [])

    // Initialize empty listening answers in session storage
    useEffect(() => {
        if (history_attempt_data) return
        initializePracticeSet("practice-sets-listening")
    }, [])

    // to tell child component that practice-sets-listening section is going on though indexedDB,
    useEffect(() => {
        saveCurrentMockSection("practice-sets-listening") // Save on mount
            .then(() => setforceRender(n => n + 1)); // Re-render child
    }, [])

    // -------------------------------------------------
    // 🔁 Live sync user answers when sessionStorage updates
    // -------------------------------------------------
    useEffect(() => {
        const handleUpdate = () => {
            const updatedAnswers = getPracticeSetAnswers("practice-sets-listening") || {};
            setUserAttemptsWithAnswers((prev) =>
                prev.map((item, idx) => ({
                    ...item,
                    user: updatedAnswers[idx + 1] || "",
                }))
            );
        };

        window.addEventListener("update-practice-set", handleUpdate);
        return () => window.removeEventListener("update-practice-set", handleUpdate);
    }, []);

    // update the sessionStorage with answers stored-in-db during review with attempid in params
    useEffect(() => {
        if (!history_attempt_data) return
        const savedAnswers = Object.fromEntries(Object.entries(history_attempt_data.answers ?? {}).map(([number, answer]) => [number, (answer as { user?: string } | null)?.user ?? "",]),)
        updatePracticeSetAnswers("practice-sets-listening", savedAnswers)
    }, [history_attempt_data])

    // -------------------------------------------------
    // Store the correct answers (from S3) on mount
    // This ensures AnswerInput can access them immediately,
    // even before "Check Results" is pressed.
    // -------------------------------------------------
    useEffect(() => {
        const normalized = normalizePracticeSetsAnswers(answers)
        storePracticeSetCorrectAnswers("practice-sets-listening", normalized)
    }, [answers])


    async function handleCheckResults() {
        //  Turn on review mode so AnswerInput.tsx can show answers
        setReviewMode(true)
        setforceRender(n => n + 1); //trick: this forces the AnswerInput.tsx to read the updated setReviewMode
    }

    async function handelSubmitScores({ startedAt, timeTaken, }: { startedAt: Date; timeTaken: number; }) {
        try {
            // convert the array to json, beacuse answers coloums is a JSOB field
            const answersJson = transformAnswerAttemptsToJson(userAttemptsWithAnswers);

            const response = await insertListeningSubmission({
                testPath: testPath,
                answers: answersJson,
                startedAt: startedAt.toISOString(),
                metadata: { 'device': "browser", 'timeTaken': timeTaken },
            });

            console.log("✅ Submission stored:", response);
        } catch (err) {
            console.error("❌ Error submitting:", err);
        }
    }

    if (!hasCompletedSoundCheck) {
        return <div className="p-4 "><SoundTest onNext={() => setHasCompletedSoundCheck(true)} /></div>
    }

    return (
        <div data-highlight-version={forceRender} data-highlight-scope={`listening-highlights:${JSON.stringify([testPath, history_attempt_data?.attempt_id, currentIndex])}`} className="space-y-10 p-6 bg-muted-foreground/10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <AudioPlayer key={currentIndex} src={currentAudioUrl} />
                <QuizStatusCard
                    history_attempt_data_attempt_id={history_attempt_data?.attempt_id}
                    NextSet={() => setCurrentIndex((prev) => Math.min(prev + 1, MAX_LECTURES - 1))}
                    PrevSet={() => setCurrentIndex((prev) => Math.max(prev - 1, 0))}
                    currentIndex={currentIndex}
                    CheckResulsts={async ({ startedAt, timeTaken }) => {
                        handleCheckResults();
                        handelSubmitScores({ startedAt, timeTaken })
                    }}
                    MAX_INDEX={MAX_LECTURES - 1}
                    userAttemptsWithAnswers={userAttemptsWithAnswers}
                    testPath={testPath}
                />
            </div>

            {currentQuestion.map((questionRaw: any, index: number) => (
                <QuestionRenderer
                    // trick: this forces the AnswerInput.tsx to read the updated setReviewMode which is deep nested
                    key={`${forceRender}-${index}`}
                    questionRaw={questionRaw}
                    index={`${currentIndex} + ${index}`} />
            ))
            }
        </div >
    );
}
