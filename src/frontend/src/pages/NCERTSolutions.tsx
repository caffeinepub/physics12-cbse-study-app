import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { CheckCircle2, ChevronRight, Circle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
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

export default function NCERTSolutions({
  chapters,
  selectedChapter,
  onChapterSelect,
  completedTopics,
  completedChapters,
  toggleTopicComplete,
}: Props) {
  const activeChapter =
    chapters.find((c) => c.number === selectedChapter) ?? chapters[0] ?? null;
  const [expandedTopic, setExpandedTopic] = useState<string | null>(null);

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
                      data-ocid={`ncert.chapter.item.${i + 1}`}
                      onClick={() => onChapterSelect(ch.number, "ncert")}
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
            data-ocid="ncert.empty_state"
          >
            Select a chapter to begin
          </div>
        ) : (
          <div className="p-6 max-w-3xl">
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded-full bg-secondary text-primary text-xs font-semibold">
                  Chapter {Number(activeChapter.number)}
                </span>
                {completedChapters.has(activeChapter.number) && (
                  <span className="px-2 py-0.5 rounded-full bg-chip-green text-chip-green-text text-xs font-semibold">
                    Complete
                  </span>
                )}
              </div>
              <h1 className="text-2xl font-bold text-foreground">
                {activeChapter.title}
              </h1>
              <p className="text-muted-foreground text-sm mt-2">
                {activeChapter.description}
              </p>
            </div>

            <h2 className="text-base font-semibold text-foreground mb-3">
              Topics ({activeChapter.topics.length})
            </h2>
            <div className="space-y-3">
              {activeChapter.topics.map((topic, i) => {
                const topicKey = `${activeChapter.number}-${topic.title}`;
                const done = completedTopics.has(topicKey);
                const isOpen = expandedTopic === topicKey;
                return (
                  <div
                    key={topicKey}
                    data-ocid={`ncert.topic.item.${i + 1}`}
                    className="bg-white rounded-xl border border-border shadow-card overflow-hidden"
                  >
                    <button
                      type="button"
                      className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-muted/50 transition-colors"
                      onClick={() => setExpandedTopic(isOpen ? null : topicKey)}
                    >
                      <button
                        type="button"
                        aria-label={done ? "Mark incomplete" : "Mark complete"}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleTopicComplete(topicKey, activeChapter);
                        }}
                        className="flex-shrink-0"
                      >
                        {done ? (
                          <CheckCircle2 className="w-5 h-5 text-chip-green-text" />
                        ) : (
                          <Circle className="w-5 h-5 text-muted-foreground" />
                        )}
                      </button>
                      <span
                        className={`text-sm font-medium flex-1 ${
                          done
                            ? "line-through text-muted-foreground"
                            : "text-foreground"
                        }`}
                      >
                        {topic.title}
                      </span>
                      <ChevronRight
                        className={`w-4 h-4 text-muted-foreground transition-transform ${
                          isOpen ? "rotate-90" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4 pt-1 border-t border-border">
                            <p className="text-sm text-foreground leading-relaxed whitespace-pre-line">
                              {topic.explanation}
                            </p>
                            <div className="flex items-center gap-2 mt-3">
                              <Checkbox
                                id={topicKey}
                                checked={done}
                                onCheckedChange={() =>
                                  toggleTopicComplete(topicKey, activeChapter)
                                }
                                data-ocid={`ncert.topic.checkbox.${i + 1}`}
                              />
                              <label
                                htmlFor={topicKey}
                                className="text-xs text-muted-foreground cursor-pointer"
                              >
                                Mark as complete
                              </label>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
