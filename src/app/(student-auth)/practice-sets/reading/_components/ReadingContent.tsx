import NotFound from "@/app/not-found";
import { buildReadingTest } from "../_utils/buildReadingTest";
import ReadingUI from "./ReadingUI";
import { getPracticeSetAttempt } from "@/lib/superbase/practice-sets/user-submissions";

export default async function ReadingContent({ searchParams }: { searchParams: { attemptId?: string | string[] } }) {

    const history_attempt_data = typeof searchParams.attemptId === "string" ? await getPracticeSetAttempt("reading", searchParams.attemptId) : null;

    try {
        const { questions, passages, answers, testPath } = await buildReadingTest({ history_attempt_data_test_path: history_attempt_data?.test_path, });
        return <ReadingUI questions={questions} passages={passages} answers={answers} testPath={testPath} history_attempt_data={history_attempt_data} />

    } catch (err) {
        console.error(err);
        return <NotFound />;
    }
}
