import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronDown, ChevronUp, Filter, Search } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Difficulty, ExamType } from "../backend.d";
import { useFilterQuestions, useSearchQuestions } from "../hooks/useQueries";
import type { Chapter, Question } from "../hooks/useQueries";

interface Props {
  chapters: Chapter[];
  searchQuery: string;
}

const difficultyColors: Record<string, string> = {
  Easy: "bg-chip-green text-chip-green-text",
  Medium: "bg-yellow-100 text-yellow-700",
  Hard: "bg-red-100 text-red-700",
};

const examColors: Record<string, string> = {
  Board: "bg-blue-100 text-blue-700",
  JEEMain: "bg-purple-100 text-purple-700",
  NEET: "bg-orange-100 text-orange-700",
  Other: "bg-gray-100 text-gray-600",
};

const years = [2024, 2023, 2022, 2021, 2020, 2019, 2018];
const skeletonKeys = ["sk-a", "sk-b", "sk-c", "sk-d"];

function QuestionRow({ q, index }: { q: Question; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      data-ocid={`pyq.question.item.${index + 1}`}
      className="bg-white rounded-xl border border-border shadow-card overflow-hidden"
    >
      <button
        type="button"
        className="w-full flex items-start gap-3 px-4 py-3 text-left hover:bg-muted/30 transition-colors"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="w-6 h-6 rounded-md bg-secondary text-primary text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
          {index + 1}
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-sm text-foreground leading-relaxed">
            {q.questionText}
          </p>
          <div className="flex flex-wrap gap-1.5 mt-2">
            <span
              className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                examColors[q.examType] ?? "bg-gray-100 text-gray-600"
              }`}
            >
              {q.examType}
            </span>
            <span
              className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                difficultyColors[q.difficulty] ?? "bg-gray-100"
              }`}
            >
              {q.difficulty}
            </span>
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-secondary text-primary">
              {Number(q.year)}
            </span>
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground">
              {q.topic}
            </span>
          </div>
        </div>
        {open ? (
          <ChevronUp className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-1" />
        ) : (
          <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-1" />
        )}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 border-t border-border pt-3 space-y-3">
              <div>
                <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-1">
                  Answer
                </p>
                <p className="text-sm text-foreground">{q.answer}</p>
              </div>
              {q.explanation && (
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                    Explanation
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {q.explanation}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function PYQBank({ chapters, searchQuery }: Props) {
  const [examType, setExamType] = useState<ExamType | null>(null);
  const [chapterNum, setChapterNum] = useState<bigint | null>(null);
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
  const [year, setYear] = useState<bigint | null>(null);
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const isSearching = localSearch.trim().length > 0;
  const filterResult = useFilterQuestions(
    chapterNum,
    examType,
    difficulty,
    year,
  );
  const searchResult = useSearchQuestions(localSearch);

  const questions: Question[] = isSearching
    ? (searchResult.data ?? [])
    : (filterResult.data ?? []);
  const isLoading = isSearching
    ? searchResult.isLoading
    : filterResult.isLoading;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">PYQ Bank</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Previous Year Questions — Board, JEE Main, NEET & more
        </p>
      </div>

      <div className="bg-white rounded-xl border border-border shadow-card p-4 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="w-4 h-4 text-primary" />
          <span className="font-semibold text-sm">Filters</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
          <Select
            onValueChange={(v) =>
              setExamType(v === "all" ? null : (v as ExamType))
            }
          >
            <SelectTrigger
              data-ocid="pyq.examtype.select"
              className="h-8 text-xs"
            >
              <SelectValue placeholder="Exam Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Exams</SelectItem>
              <SelectItem value={ExamType.Board}>Board</SelectItem>
              <SelectItem value={ExamType.JEEMain}>JEE Main</SelectItem>
              <SelectItem value={ExamType.NEET}>NEET</SelectItem>
              <SelectItem value={ExamType.Other}>Other</SelectItem>
            </SelectContent>
          </Select>

          <Select
            onValueChange={(v) => setChapterNum(v === "all" ? null : BigInt(v))}
          >
            <SelectTrigger
              data-ocid="pyq.chapter.select"
              className="h-8 text-xs"
            >
              <SelectValue placeholder="Chapter" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Chapters</SelectItem>
              {chapters.map((ch) => (
                <SelectItem
                  key={ch.number.toString()}
                  value={ch.number.toString()}
                >
                  Ch {Number(ch.number)}: {ch.title.slice(0, 20)}
                  {ch.title.length > 20 ? "…" : ""}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            onValueChange={(v) =>
              setDifficulty(v === "all" ? null : (v as Difficulty))
            }
          >
            <SelectTrigger
              data-ocid="pyq.difficulty.select"
              className="h-8 text-xs"
            >
              <SelectValue placeholder="Difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value={Difficulty.Easy}>Easy</SelectItem>
              <SelectItem value={Difficulty.Medium}>Medium</SelectItem>
              <SelectItem value={Difficulty.Hard}>Hard</SelectItem>
            </SelectContent>
          </Select>

          <Select
            onValueChange={(v) => setYear(v === "all" ? null : BigInt(v))}
          >
            <SelectTrigger data-ocid="pyq.year.select" className="h-8 text-xs">
              <SelectValue placeholder="Year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Years</SelectItem>
              {years.map((y) => (
                <SelectItem key={y} value={y.toString()}>
                  {y}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            data-ocid="pyq.search_input"
            placeholder="Search questions…"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="pl-9 h-8 text-xs"
          />
        </div>

        <div className="flex flex-wrap gap-2 mt-3">
          {examType && (
            <Badge variant="secondary" className="text-xs">
              {examType}
            </Badge>
          )}
          {difficulty && (
            <Badge variant="secondary" className="text-xs">
              {difficulty}
            </Badge>
          )}
          {year && (
            <Badge variant="secondary" className="text-xs">
              {Number(year)}
            </Badge>
          )}
          {chapterNum && (
            <Badge variant="secondary" className="text-xs">
              Ch {Number(chapterNum)}
            </Badge>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-muted-foreground">
          {isLoading ? "Loading…" : `${questions.length} questions found`}
        </span>
      </div>

      {isLoading ? (
        <div className="space-y-3" data-ocid="pyq.loading_state">
          {skeletonKeys.map((k) => (
            <Skeleton key={k} className="h-20 rounded-xl" />
          ))}
        </div>
      ) : questions.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-16 text-center"
          data-ocid="pyq.empty_state"
        >
          <Search className="w-10 h-10 text-muted-foreground mb-3" />
          <p className="text-muted-foreground text-sm">
            No questions found. Try adjusting filters.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {questions.map((q, i) => (
            <QuestionRow
              key={`${q.chapterNumber}-${q.topic}-${q.year}-${i}`}
              q={q}
              index={i}
            />
          ))}
        </div>
      )}
    </div>
  );
}
