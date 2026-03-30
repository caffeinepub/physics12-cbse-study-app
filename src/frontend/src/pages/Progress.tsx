import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, Circle, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import type { Chapter } from "../hooks/useQueries";

interface Props {
  chapters: Chapter[];
  completedChapters: Set<bigint>;
  completedTopics: Set<string>;
}

interface StatCard {
  key: string;
  label: string;
  value: string | number;
  sub: string;
}

export default function ProgressPage({
  chapters,
  completedChapters,
  completedTopics,
}: Props) {
  const totalChapters = chapters.length;
  const doneChapters = completedChapters.size;
  const totalTopics = chapters.reduce((sum, c) => sum + c.topics.length, 0);
  const doneTopics = completedTopics.size;
  const overallPct =
    totalChapters > 0 ? Math.round((doneChapters / totalChapters) * 100) : 0;

  const stats: StatCard[] = [
    {
      key: "overall",
      label: "Overall Progress",
      value: `${overallPct}%`,
      sub: `${doneChapters}/${totalChapters} chapters`,
    },
    {
      key: "topics",
      label: "Topics Completed",
      value: doneTopics,
      sub: `of ${totalTopics} total`,
    },
    {
      key: "chapters",
      label: "Chapters Done",
      value: doneChapters,
      sub: `of ${totalChapters} chapters`,
    },
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Your Progress</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Track your Class 12 Physics preparation
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        {stats.map((s) => (
          <Card
            key={s.key}
            className="p-5 shadow-card border-border rounded-xl"
          >
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              <p className="text-xs text-muted-foreground font-medium">
                {s.label}
              </p>
            </div>
            <p className="text-3xl font-bold text-primary">{s.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{s.sub}</p>
          </Card>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-border shadow-card p-5 mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="font-semibold text-sm">Overall Completion</span>
          <span className="text-sm text-primary font-bold">{overallPct}%</span>
        </div>
        <Progress value={overallPct} className="h-3" />
      </div>

      <h2 className="text-base font-semibold text-foreground mb-3">
        Chapter-wise Progress
      </h2>
      <div className="space-y-3">
        {chapters.map((ch, i) => {
          const done = completedChapters.has(ch.number);
          const topicsDone = ch.topics.filter((t) =>
            completedTopics.has(`${ch.number}-${t.title}`),
          ).length;
          const pct =
            ch.topics.length > 0
              ? Math.round((topicsDone / ch.topics.length) * 100)
              : 0;
          return (
            <motion.div
              key={ch.number.toString()}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
              data-ocid={`progress.chapter.item.${i + 1}`}
              className="bg-white rounded-xl border border-border shadow-card p-4 flex items-center gap-4"
            >
              {done ? (
                <CheckCircle2 className="w-5 h-5 text-chip-green-text flex-shrink-0" />
              ) : (
                <Circle className="w-5 h-5 text-muted-foreground flex-shrink-0" />
              )}
              <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                <span className="text-primary font-bold text-xs">
                  {Number(ch.number)}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {ch.title}
                </p>
                <p className="text-xs text-muted-foreground">
                  {topicsDone}/{ch.topics.length} topics
                </p>
              </div>
              <div className="w-28 flex-shrink-0">
                <div className="flex justify-between text-xs text-muted-foreground mb-1">
                  <span>{pct}%</span>
                </div>
                <Progress value={pct} className="h-1.5" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {chapters.length === 0 && (
        <div
          className="text-center py-16 text-muted-foreground"
          data-ocid="progress.empty_state"
        >
          <TrendingUp className="w-10 h-10 mx-auto mb-3 opacity-40" />
          <p className="text-sm">Start studying to track your progress!</p>
        </div>
      )}
    </div>
  );
}
