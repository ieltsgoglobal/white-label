"use server"

import { createClient } from "@supabase/supabase-js"
import { getSubmitterIdServerSide } from "@/lib/auth/session/check-auth"
import type {
    PracticeSetsSpeakingSubmission,
    PracticeSetsWritingSubmission,
} from "@/app/(student-auth)/practice-sets/_utils/santizeGetUserSubmissions"

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
)

type InsertListeningInput = {
    testPath: string
    answers: any
    startedAt: string
    metadata?: any
}

type InsertReadingInput = InsertListeningInput

export async function getPracticeSetAttempt(section: string, attemptId: string) {
    if (section !== "reading" && section !== "listening") return null

    const userId = await getSubmitterIdServerSide()
    if (!userId) return null

    const table = section === "reading" ? "practice_sets_reading_submissions" : "practice_sets_listening_submissions"

    const { data, error } = await supabase
        .from(table)
        .select("attempt_id, test_path, answers, started_at, submitted_at")
        .eq("attempt_id", attemptId)
        .eq("user_id", userId)
        .maybeSingle()

    if (error?.code === "22P02") return null
    if (error) throw new Error("Failed to fetch practice attempt")

    return data
}

export async function getPracticeSetWritingAttempt(attemptId: string): Promise<PracticeSetsWritingSubmission | null> {
    if (!attemptId?.trim()) return null

    const userId = await getSubmitterIdServerSide()
    if (!userId) return null

    const { data, error } = await supabase
        .from("practice_sets_writing_submissions")
        .select("id, user_id, test_path, user_responses_with_scores, started_at, submitted_at, metadata")
        .eq("id", attemptId)
        .eq("user_id", userId)
        .maybeSingle<PracticeSetsWritingSubmission>()

    if (error?.code === "22P02") return null
    if (error) throw new Error("Failed to fetch writing practice attempt")

    return data
}

export async function getPracticeSetSpeakingAttempt(attemptId: string): Promise<PracticeSetsSpeakingSubmission | null> {
    if (!attemptId?.trim()) return null

    const userId = await getSubmitterIdServerSide()
    if (!userId) return null

    const { data, error } = await supabase
        .from("practice_sets_speaking_submissions")
        .select("id, user_id, test_path, user_responses, user_scores, started_at, submitted_at, metadata")
        .eq("id", attemptId)
        .eq("user_id", userId)
        .maybeSingle<PracticeSetsSpeakingSubmission>()

    if (error?.code === "22P02") return null
    if (error) throw new Error("Failed to fetch speaking practice attempt")

    return data
}

type InsertWritingInput = {
    testPath: string
    user_responses_with_scores: any
    startedAt: string
    metadata?: any
}

type InsertSpeakingInput = {
    testPath: string
    user_responses: any
    user_scores?: any
    startedAt: string
    metadata?: any
}

export async function insertListeningSubmission({
    testPath,
    answers,
    startedAt,
    metadata = {},
}: InsertListeningInput) {
    const userId = await getSubmitterIdServerSide()

    const { data, error } = await supabase
        .from("practice_sets_listening_submissions")
        .insert({
            user_id: userId,
            test_path: testPath,
            answers,
            started_at: startedAt,
            metadata,
        })
        .select("attempt_id")
        .single()

    if (error) throw new Error(`Failed to insert listening submission: ${error.message}`)

    return { success: true, attempt_id: data.attempt_id }
}

export async function insertReadingSubmission({
    testPath,
    answers,
    startedAt,
    metadata = {},
}: InsertReadingInput) {
    const userId = await getSubmitterIdServerSide()

    const { data, error } = await supabase
        .from("practice_sets_reading_submissions")
        .insert({
            user_id: userId,
            test_path: testPath,
            answers,
            started_at: startedAt,
            metadata,
        })
        .select("attempt_id")
        .single()

    if (error) throw new Error(`Failed to insert reading submission: ${error.message}`)

    return { success: true, attempt_id: data.attempt_id }
}

export async function insertWritingSubmission({
    testPath,
    user_responses_with_scores,
    startedAt,
    metadata = {},
}: InsertWritingInput) {
    const userId = await getSubmitterIdServerSide()

    const { data, error } = await supabase
        .from("practice_sets_writing_submissions")
        .insert({
            user_id: userId,
            test_path: testPath,
            user_responses_with_scores,
            started_at: startedAt,
            metadata,
        })
        .select("id")
        .single()

    if (error) throw new Error(`Failed to insert writing submission: ${error.message}`)

    return { success: true, id: data.id }
}

export async function insertSpeakingSubmission({
    testPath,
    user_responses,
    user_scores = null,
    startedAt,
    metadata = {},
}: InsertSpeakingInput) {
    const userId = await getSubmitterIdServerSide()

    const { data, error } = await supabase
        .from("practice_sets_speaking_submissions")
        .insert({
            user_id: userId,
            test_path: testPath,
            user_responses,
            user_scores,
            started_at: startedAt,
            metadata,
        })
        .select("id")
        .single()

    if (error) throw new Error(`Failed to insert speaking submission: ${error.message}`)

    return { success: true, id: data.id }
}

export async function getPracticeSetsListeningSubmissions({ returnOnlyTestPaths = false }: { returnOnlyTestPaths?: boolean } = {}) {
    const userId = await getSubmitterIdServerSide()
    if (!userId) return null

    const { data, error } = await supabase
        .from("practice_sets_listening_submissions")
        .select(returnOnlyTestPaths ? "test_path" : "*")
        .eq("user_id", userId)
        .order("submitted_at", { ascending: false })
        .limit(20)

    if (error) throw new Error(`Failed to fetch listening submissions: ${error.message}`)

    return data
}

export async function getPracticeSetsReadingSubmissions({ returnOnlyTestPaths = false }: { returnOnlyTestPaths?: boolean } = {}) {
    const userId = await getSubmitterIdServerSide()
    if (!userId) return null

    const { data, error } = await supabase
        .from("practice_sets_reading_submissions")
        .select(returnOnlyTestPaths ? "test_path" : "*")
        .eq("user_id", userId)
        .order("submitted_at", { ascending: false })
        .limit(20)

    if (error) throw new Error(`Failed to fetch reading submissions: ${error.message}`)

    return data
}

export async function getPracticeSetsWritingSubmissions({ returnOnlyTestPaths = false }: { returnOnlyTestPaths?: boolean } = {}) {
    const userId = await getSubmitterIdServerSide()
    if (!userId) return null

    const { data, error } = await supabase
        .from("practice_sets_writing_submissions")
        .select(returnOnlyTestPaths ? "test_path" : "*")
        .eq("user_id", userId)
        .order("submitted_at", { ascending: false })
        .limit(20)

    if (error) throw new Error(`Failed to fetch writing submissions: ${error.message}`)

    return data
}

export async function getPracticeSetsSpeakingSubmissions({ returnOnlyTestPaths = false }: { returnOnlyTestPaths?: boolean } = {}) {
    const userId = await getSubmitterIdServerSide()
    if (!userId) return null

    const { data, error } = await supabase
        .from("practice_sets_speaking_submissions")
        .select(returnOnlyTestPaths ? "test_path" : "*")
        .eq("user_id", userId)
        .order("submitted_at", { ascending: false })
        .limit(20)

    if (error) throw new Error(`Failed to fetch speaking submissions: ${error.message}`)

    return data
}
