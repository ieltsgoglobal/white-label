import { isRedirectError } from "next/dist/client/components/redirect";
import NotFound from "@/app/not-found";
import SpeakingUI from "./SpeakingUI";
import { buidSpeakingTest } from "../_utils/buildSpeakingTest";
import { getPracticeSetSpeakingAttempt } from "@/lib/superbase/practice-sets/user-submissions";

interface SpeakingQuestion {
    id: number
    transcript: string
    audioUrl: string
}

export interface SpeakingPart {
    part: number
    questions: SpeakingQuestion[]
}

export default async function SpeakingContent({ searchParams }: { searchParams: { attemptId?: string | string[] } }) {

    const history_attempt_data = typeof searchParams.attemptId === "string" ? await getPracticeSetSpeakingAttempt(searchParams.attemptId) : null;

    try {
        const { speakingQuestionWithAudioUrl, testPath } = await buidSpeakingTest({ history_attempt_data_test_path: history_attempt_data?.test_path, });
        return <SpeakingUI key={history_attempt_data?.id ?? testPath} speakingData={speakingQuestionWithAudioUrl ?? []} testPath={testPath} history_attempt_data={history_attempt_data} />

    } catch (err) {
        if (isRedirectError(err)) throw err;
        console.error(err);
        return <NotFound />;
    }
}