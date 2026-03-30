import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Sigma } from "lucide-react";
import type { NavPage } from "../App";
import type { Chapter } from "../hooks/useQueries";

const skeletonKeys = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"];

interface Props {
  chapters: Chapter[];
  selectedChapter: bigint | null;
  onChapterSelect: (num: bigint, page?: NavPage) => void;
}

export default function Formulas({
  chapters,
  selectedChapter,
  onChapterSelect,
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
                  return (
                    <button
                      key={ch.number.toString()}
                      type="button"
                      data-ocid={`formulas.chapter.item.${i + 1}`}
                      onClick={() => onChapterSelect(ch.number, "formulas")}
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
            data-ocid="formulas.empty_state"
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
              <p className="text-muted-foreground text-sm">Formula Sheet</p>
            </div>

            {activeChapter.formulas.length === 0 ? (
              <div
                className="bg-white rounded-xl border border-border shadow-card p-8 text-center"
                data-ocid="formulas.chapter.empty_state"
              >
                <Sigma className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground text-sm">
                  No formulas available for this chapter yet.
                </p>
              </div>
            ) : (
              <div className="grid gap-3">
                {activeChapter.formulas.map((formula, i) => (
                  <div
                    key={formula}
                    data-ocid={`formulas.item.${i + 1}`}
                    className="bg-white rounded-xl border border-border shadow-card p-4 flex items-start gap-4"
                  >
                    <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                      <span className="text-primary font-bold text-xs">
                        {i + 1}
                      </span>
                    </div>
                    <p className="text-sm font-mono text-foreground leading-relaxed pt-1">
                      {formula}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
