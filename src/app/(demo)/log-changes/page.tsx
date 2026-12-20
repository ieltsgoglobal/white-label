import Link from "@/components/demo/link";

import PlaceholderContent from "@/components/demo/placeholder-content";
import { ContentLayout } from "@/components/admin-panel/content-layout";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator
} from "@/components/ui/breadcrumb";
import { pageMetadata } from "@/lib/utils/seo";

export const metadata = pageMetadata(
    "What's New | IELTS Go Global",
    "See recent updates to IELTS Go Global.",
    "/log-changes"
);

const updates = [
    { date: "2026-12-20", title: "Revisit your practice attempts", description: "Open your Practice Sets history to preview an earlier attempt." },
    { date: "2026-12-20", title: "Highlight key text in Reading and Listening", description: "Mark useful details as you work through Reading and Listening practice sets." },
    { date: "2026-11-30", title: "Book a demo IELTS class", description: "Try a paid demo class before deciding whether to join a coaching batch." },
    { date: "2026-10-06", title: "Practice typing for IELTS", description: "Use the typing practice tool to get more comfortable with the keyboard before a computer-delivered test." },
    { date: "2026-07-14", title: "Report a problem in a practice set", description: "Flag a question if you spot an issue while practicing." },
    { date: "2026-07-13", title: "Explore IELTS coaching batches", description: "Browse the coaching batch pages to find a class that suits you." },
    { date: "2026-06-21", title: "Build your vocabulary with Vocab Ladder", description: "Challenge yourself with vocabulary questions as you move up the ladder." },
    { date: "2026-05-31", title: "Practice with an IELTS Speaking partner", description: "Get more practice answering IELTS Speaking questions with an AI partner." },
    { date: "2025-12-09", title: "Get fresh questions in Practice Sets", description: "New sets skip practice material you’ve already attempted." },
    { date: "2025-07-17", title: "Review answers after a mock test", description: "Go back through each section of a completed mock test to see where you can improve." },
];

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
});

export default function LogChangesPage() {
    return (
        <ContentLayout title="What’s New">
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink asChild>
                            <Link href="/">Home</Link>
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbPage>What’s New</BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>
            <PlaceholderContent >
                <div className="container px-4 md:px-6 py-12 relative">
                    <div className="text-center max-w-3xl mx-auto mb-12" >
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
                            What’s New
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                            See what’s changed on IELTS Go Global, starting with the latest update.
                        </p>

                        <div className="mx-auto w-full space-y-6">
                            <div className="rounded-3xl border border-border bg-muted/10 px-5 py-6 text-start sm:px-8 sm:py-8">
                                <p className="text-sm text-muted-foreground">
                                    These sample entries illustrate how release notes will look.
                                </p>
                                <ol className="mt-5 divide-y divide-border border-t border-border">
                                    {updates.map(({ date, title, description }) => (
                                        <li key={title} className="grid gap-1 py-5 last:pb-0 sm:grid-cols-[10rem_1fr] sm:gap-6">
                                            <time dateTime={date} className="text-sm text-muted-foreground sm:pt-1">
                                                {dateFormatter.format(new Date(date))}
                                            </time>
                                            <div>
                                                <h2 className="text-lg font-semibold text-foreground">{title}</h2>
                                                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>
            </PlaceholderContent>
        </ContentLayout >
    );
}
