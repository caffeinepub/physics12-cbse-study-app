import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen, CheckCircle2, Lightbulb, Zap } from "lucide-react";
import type { NavPage } from "../App";
import type { Chapter } from "../hooks/useQueries";

const skeletonKeys = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"];

interface Props {
  chapters: Chapter[];
  selectedChapter: bigint | null;
  onChapterSelect: (num: bigint, page?: NavPage) => void;
  completedTopics: Set<string>;
  completedChapters: Set<bigint>;
  toggleTopicComplete: (key: string, chapter: Chapter) => void;
}

export default function RevisionNotes({
  chapters,
  selectedChapter,
  onChapterSelect,
  completedChapters,
}: Props) {
  const activeChapter =
    chapters.find((c) => c.number === selectedChapter) ?? chapters[0] ?? null;

  return (
    <div className="flex h-full">
      <aside className="w-64 flex-shrink-0 border-r border-border bg-white">
        <div className="px-4 py-4 border-b border-border">
          <h2 className="font-semibold text-sm text-foreground">Chapters</h2>
        </div>
        <ScrollArea className="h-[calc(100vh-120px)]">
          <div className="py-2">
            {chapters.length === 0
              ? skeletonKeys.map((k) => (
                  <Skeleton key={k} className="mx-3 mb-2 h-10 rounded-lg" />
                ))
              : chapters.map((ch, i) => {
                  const isActive =
                    (selectedChapter ?? chapters[0]?.number) === ch.number;
                  const isDone = completedChapters.has(ch.number);
                  return (
                    <button
                      key={ch.number.toString()}
                      type="button"
                      data-ocid={`revision.chapter.item.${i + 1}`}
                      onClick={() => onChapterSelect(ch.number, "revision")}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                        isActive
                          ? "bg-secondary text-primary"
                          : "hover:bg-muted text-foreground"
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                          isActive
                            ? "bg-primary text-white"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {Number(ch.number)}
                      </span>
                      <span className="text-sm flex-1 line-clamp-2 leading-tight">
                        {ch.title}
                      </span>
                      {isDone && (
                        <CheckCircle2 className="w-4 h-4 text-chip-green-text flex-shrink-0" />
                      )}
                    </button>
                  );
                })}
          </div>
        </ScrollArea>
      </aside>

      <div className="flex-1 overflow-y-auto">
        {!activeChapter ? (
          <div
            className="flex items-center justify-center h-full text-muted-foreground"
            data-ocid="revision.empty_state"
          >
            Select a chapter
          </div>
        ) : (
          <div className="p-6 max-w-3xl">
            <div className="mb-6">
              <span className="px-2 py-0.5 rounded-full bg-secondary text-primary text-xs font-semibold">
                Chapter {Number(activeChapter.number)}
              </span>
              <h1 className="text-2xl font-bold text-foreground mt-1">
                {activeChapter.title}
              </h1>
              <p className="text-muted-foreground text-sm mt-1">
                Revision Notes & Key Points
              </p>
            </div>

            <div className="bg-white rounded-xl border border-border shadow-card p-5 mb-5">
              <div className="flex items-center gap-2 mb-3">
                <BookOpen className="w-4 h-4 text-primary" />
                <h2 className="font-semibold text-sm text-foreground">
                  Chapter Notes
                </h2>
              </div>
              <p className="text-sm text-foreground leading-relaxed whitespace-pre-line">
                {activeChapter.notes}
              </p>
            </div>

            {activeChapter.formulas.length > 0 && (
              <div className="bg-white rounded-xl border border-border shadow-card p-5 mb-5">
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="w-4 h-4 text-primary" />
                  <h2 className="font-semibold text-sm text-foreground">
                    Key Formulas
                  </h2>
                </div>
                <ul className="space-y-2">
                  {activeChapter.formulas.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 p-2 bg-secondary rounded-lg"
                    >
                      <span className="text-sm text-foreground font-mono">
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeChapter.topics.length > 0 && (
              <div className="bg-white rounded-xl border border-border shadow-card p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb className="w-4 h-4 text-primary" />
                  <h2 className="font-semibold text-sm text-foreground">
                    Topic Quick Review
                  </h2>
                </div>
                <ul className="space-y-3">
                  {activeChapter.topics.map((t) => (
                    <li
                      key={t.title}
                      className="border-l-2 border-primary pl-3"
                    >
                      <p className="font-medium text-sm text-foreground">
                        {t.title}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5 line-clamp-3">
                        {t.explanation}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
