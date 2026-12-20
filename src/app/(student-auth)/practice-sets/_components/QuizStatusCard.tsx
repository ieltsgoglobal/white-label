"use client"
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import ReportErrorModal from "@/components/practice-sets/report-error/ReportErrorModal"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useState } from "react"
import { calculatePracticeSetScore, type AttemptWithCorrectAnswers } from "../listening/_utils/misc"
import { Info } from "lucide-react"
import { QuizTimer } from "./QuizTimer"

const TOTAL_QUESTIONS = 40
const MAX_WRITING_BAND = 9

export default function QuizStatusCard({
  NextSet,
  PrevSet,
  currentIndex,
  CheckResulsts,
  MAX_INDEX,
  userAttemptsWithAnswers,
  history_attempt_data_attempt_id,
  testPath
}: {
  NextSet: () => void
  PrevSet: () => void
  currentIndex: number
  CheckResulsts: (data: { startedAt: Date; timeTaken: number }) => Promise<void>
  MAX_INDEX: number,
  history_attempt_data_attempt_id?: string
  userAttemptsWithAnswers?: AttemptWithCorrectAnswers[] // not present in writing and speaking
  testPath: string
}) {
  const [hasPressedCheckResults, setHasPressedCheckResults] = useState(false)
  const [userScoreAfterSubmission, setUserScoreAfterSubmission] = useState<number | null>(null)

  if (history_attempt_data_attempt_id) { return <QuizStatusCardReview {...{ NextSet, PrevSet, currentIndex, MAX_INDEX, testPath }} /> }

  return (
    <Card className="bg-card text-card-foreground">
      <CardHeader className="hidden">
      </CardHeader>

      <CardContent className="grid gap-4 mt-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <QuizTimer finished={hasPressedCheckResults} />

          {hasPressedCheckResults && (
            <QuizScore score={userScoreAfterSubmission} />
          )}

          <ReportErrorControl testPath={testPath} />
        </div>
      </CardContent >

      <CardFooter className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Navigation / Actions */}
        <div className="flex w-full items-center gap-2 sm:w-auto">
          <Button
            variant="ghost"
            aria-label="Go to previous question"
            onClick={PrevSet}
            disabled={currentIndex === 0}
          >
            Back
          </Button>
          <Button
            variant="outline"
            onClick={NextSet}
            disabled={currentIndex === MAX_INDEX}
          >
            Next Section
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {currentIndex !== MAX_INDEX && <SubmissionInstructions />}
          <Button
            // disabled so user can only submit on last section of test
            disabled={hasPressedCheckResults || currentIndex !== MAX_INDEX}
            onClick={async () => {
              if (hasPressedCheckResults) return

              // When "Check Results" is pressed:
              await CheckResulsts({ startedAt: new Date(Date.now() - 120_000), timeTaken: 120 });
              setHasPressedCheckResults(true);
              if (userAttemptsWithAnswers) {
                setUserScoreAfterSubmission(calculatePracticeSetScore(userAttemptsWithAnswers))
              }
            }}
            variant="outline"
            aria-label="Check results"
          >
            End & Check Results
          </Button>

          <DashboardButton />
        </div>
      </CardFooter>
    </Card >
  )
}

// MISC CODE

function SubmissionInstructions() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-9 w-9 text-muted-foreground"
          aria-label="Submission information"
        >
          <Info className="h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-72 text-sm" align="end">
        You can submit only after reaching the final section. Use Next Section to continue.
      </PopoverContent>
    </Popover>
  )
}

function ReportErrorControl({ testPath }: { testPath: string }) {
  const [reportErrorOpen, setReportErrorOpen] = useState(false)

  return (
    <div className="flex lg:flex-col items-center justify-between rounded-md border p-3">
      <Label htmlFor="flag-review" className="text-muted-foreground">
        Report Error
      </Label>
      <Switch onCheckedChange={setReportErrorOpen} id="flag-review" aria-label="Flag this question for review" />
      <ReportErrorModal open={reportErrorOpen} onOpenChange={setReportErrorOpen} testPath={testPath} />
    </div>
  )
}

function DashboardButton() {
  return (
    <Button
      variant="outline"
      className="text-muted-foreground/80"
      // Reload the document so the practice-sets layout effects run again.
      // switched to window.location.href cuz we want DOM to render from scratch
      // so that side-effects can trigger in src/app/(student-auth)/practice-sets/layout.tsx
      onClick={() => { window.location.href = "/practice-sets" }}
    >
      Dashboard / New Test
    </Button>
  )
}

function QuizScore({ score }: { score: number | null }) {
  return <QuizScoreDisplay score={score} maxScore={TOTAL_QUESTIONS} />
}

function QuizScoreWriting({ score }: { score: number | null }) {
  return <QuizScoreDisplay score={score ?? 0} maxScore={score === null ? TOTAL_QUESTIONS : MAX_WRITING_BAND} />
}

function QuizScoreDisplay({ score, maxScore }: { score: number | null; maxScore: number }) {
  return (
    <div className="rounded-md border p-3 border-green-600 bg-green-50">
      <Label className="text-muted-foreground text-green-600">Score</Label>
      <div className="mt-1 font-medium tabular-nums text-green-600">
        {score === null ? "-" : `${score}/${maxScore}`}
      </div>
    </div>
  )
}

export function QuizCardWriting({
  NextSet,
  PrevSet,
  currentIndex,
  CheckResulsts,
  MAX_INDEX,
  testPath,
  overallWritingScore,
}: {
  NextSet: () => void
  PrevSet: () => void
  currentIndex: number
  CheckResulsts: (data: { startedAt: Date; timeTaken: number }) => Promise<void>
  MAX_INDEX: number
  testPath: string
  overallWritingScore: number | null
}) {
  const [hasPressedCheckResults, setHasPressedCheckResults] = useState(false)

  return (
    <Card className="bg-card text-card-foreground">
      <CardHeader className="hidden">
      </CardHeader>

      <CardContent className="grid gap-4 mt-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <QuizTimer finished={hasPressedCheckResults} />

          {hasPressedCheckResults && (
            <QuizScoreWriting score={overallWritingScore} />
          )}

          <ReportErrorControl testPath={testPath} />
        </div>
      </CardContent >

      <CardFooter className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex w-full items-center gap-2 sm:w-auto">
          <Button
            variant="ghost"
            aria-label="Go to previous question"
            onClick={PrevSet}
            disabled={currentIndex === 0}
          >
            Back
          </Button>
          <Button
            variant="outline"
            onClick={NextSet}
            disabled={currentIndex === MAX_INDEX}
          >
            Next Section
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {currentIndex !== MAX_INDEX && <SubmissionInstructions />}
          <Button
            // disabled so user can only submit on last section of test
            disabled={hasPressedCheckResults || currentIndex !== MAX_INDEX}
            onClick={async () => {
              if (hasPressedCheckResults) return

              // When "Check Results" is pressed:
              await CheckResulsts({ startedAt: new Date(Date.now() - 120_000), timeTaken: 120 });
              setHasPressedCheckResults(true);
            }}
            variant="outline"
            aria-label="Check results"
          >
            End & Check Results
          </Button>

          <DashboardButton />
        </div>
      </CardFooter>
    </Card >
  )
}

function QuizStatusCardReview({
  NextSet,
  PrevSet,
  currentIndex,
  MAX_INDEX,
  testPath,
}: {
  NextSet: () => void
  PrevSet: () => void
  currentIndex: number
  MAX_INDEX: number
  testPath: string
}) {
  return (
    <Card className="bg-card text-card-foreground">
      <CardContent />
      <CardFooter className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex w-full items-center gap-2 sm:w-auto">
          <Button
            variant="ghost"
            aria-label="Go to previous question"
            onClick={PrevSet}
            disabled={currentIndex === 0}
          >
            Back
          </Button>
          <Button
            variant="outline"
            onClick={NextSet}
            disabled={currentIndex === MAX_INDEX}
          >
            Next Section
          </Button>
        </div>

        <DashboardButton />
      </CardFooter>
    </Card>
  )
}
