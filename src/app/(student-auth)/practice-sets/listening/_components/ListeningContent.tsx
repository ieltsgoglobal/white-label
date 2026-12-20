
import NotFound from "@/app/not-found";
import { buildListeningTest } from "../_utils/buildListeningTest";
import ListeningUI from "./ListeningUI";
import { getPracticeSetAttempt } from "@/lib/superbase/practice-sets/user-submissions";

export default async function ListeningContent({ searchParams }: { searchParams: { attemptId?: string | string[] } }) {

    const history_attempt_data = typeof searchParams.attemptId === "string" ? await getPracticeSetAttempt("listening", searchParams.attemptId) : null;

    try {
        const { audioUrls, questions, answers, testPath } = await buildListeningTest({ history_attempt_data_test_path: history_attempt_data?.test_path, });

        if (!questions || questions.length === 0) {
            return <div>No questions found</div>;
        }

        return <ListeningUI audioUrls={audioUrls} questions={questions} testPath={testPath} answers={answers} history_attempt_data={history_attempt_data} />;

    } catch (err) {
        console.error(err);
        return <NotFound />;
    }
}