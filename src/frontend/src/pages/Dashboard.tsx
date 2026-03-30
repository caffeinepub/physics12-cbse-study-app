import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen, ChevronRight, HelpCircle } from "lucide-react";
import { motion } from "motion/react";
import type { NavPage } from "../App";
import type { Chapter } from "../hooks/useQueries";

interface DashboardProps {
  chapters: Chapter[];
  selectedChapter: bigint | null;
  onChapterSelect: (num: bigint, page?: NavPage) => void;
  onNavigate: (page: NavPage) => void;
  completedTopics: Set<string>;
  completedChapters: Set<bigint>;
  toggleTopicComplete: (key: string, chapter: Chapter) => void;
}

const statLabels = [
  { key: "total", label: "Chapters", sub: "Total" },
  { key: "completed", label: "Completed", sub: "Chapters" },
  { key: "topics", label: "Topics Done", sub: "Topics" },
];

const skeletonKeys = ["sk-a", "sk-b", "sk-c", "sk-d", "sk-e", "sk-f"];

function getChapterProgress(
  chapter: Chapter,
  completedTopics: Set<string>,
): number {
  if (!chapter.topics.length) return 0;
  const done = chapter.topics.filter((t) =>
    completedTopics.has(`${chapter.number}-${t.title}`),
  ).length;
  return Math.round((done / chapter.topics.length) * 100);
}

export default function Dashboard({
  chapters,
  onChapterSelect,
  onNavigate,
  completedTopics,
  completedChapters,
}: DashboardProps) {
  const loading = chapters.length === 0;
  const statValues = [
    chapters.length,
    completedChapters.size,
    completedTopics.size,
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Welcome back! 👋</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Class 12 CBSE Physics — Continue your preparation
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {statLabels.map((stat, i) => (
          <Card key={stat.key} className="p-4 shadow-card border-border">
            <p className="text-2xl font-bold text-primary">{statValues[i]}</p>
            <p className="text-sm text-muted-foreground">
              {stat.sub} {stat.label}
            </p>
          </Card>
        ))}
      </div>

      <h2 className="text-lg font-semibold text-foreground mb-4">
        All Chapters
      </h2>
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skeletonKeys.map((k) => (
            <Skeleton
              key={k}
              className="h-44 rounded-xl"
              data-ocid="dashboard.loading_state"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {chapters.map((ch, idx) => {
            const progress = getChapterProgress(ch, completedTopics);
            const isDone = completedChapters.has(ch.number);
            return (
              <motion.div
                key={ch.number.toString()}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
                data-ocid={`chapter.item.${idx + 1}`}
              >
                <Card className="p-5 shadow-card border-border hover:shadow-card-hover transition-shadow rounded-xl">
                  <div className="flex items-start gap-3 mb-3">
                    <span className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-primary font-bold text-sm flex-shrink-0">
                      {Number(ch.number)}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm text-foreground leading-tight line-clamp-2">
                        {ch.title}
                      </h3>
                      {isDone && (
                        <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-xs font-medium bg-chip-green text-chip-green-text">
                          ✓ Complete
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                    {ch.description}
                  </p>
                  <div className="mb-3">
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>Progress</span>
                      <span>{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-1.5" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <BookOpen className="w-3 h-3" />
                        {ch.topics.length} topics
                      </span>
                    </div>
                    <Button
                      size="sm"
                      data-ocid={`chapter.${idx + 1}.primary_button`}
                      onClick={() => onChapterSelect(ch.number, "ncert")}
                      className="h-7 text-xs px-3"
                    >
                      Study <ChevronRight className="w-3 h-3 ml-1" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}

      <div className="mt-8 grid grid-cols-2 gap-4">
        <button
          type="button"
          className="p-4 bg-white shadow-card border border-border rounded-xl cursor-pointer hover:shadow-card-hover transition-shadow text-left"
          onClick={() => onNavigate("pyq")}
          data-ocid="dashboard.pyq.button"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-sm">PYQ Bank</p>
              <p className="text-xs text-muted-foreground">
                Board · JEE · NEET questions
              </p>
            </div>
          </div>
        </button>
        <button
          type="button"
          className="p-4 bg-white shadow-card border border-border rounded-xl cursor-pointer hover:shadow-card-hover transition-shadow text-left"
          onClick={() => onNavigate("formulas")}
          data-ocid="dashboard.formulas.button"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-sm">Formula Sheet</p>
              <p className="text-xs text-muted-foreground">
                Quick reference for all chapters
              </p>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}
