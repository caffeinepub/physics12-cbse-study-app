import { Toaster } from "@/components/ui/sonner";
import { useCallback, useEffect, useRef, useState } from "react";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import { useActor } from "./hooks/useActor";
import { useGetAllChapters, useSeed } from "./hooks/useQueries";
import type { Chapter } from "./hooks/useQueries";
import Dashboard from "./pages/Dashboard";
import Formulas from "./pages/Formulas";
import NCERTSolutions from "./pages/NCERTSolutions";
import PYQBank from "./pages/PYQBank";
import ProgressPage from "./pages/Progress";
import RevisionNotes from "./pages/RevisionNotes";

export type NavPage =
  | "dashboard"
  | "ncert"
  | "revision"
  | "pyq"
  | "formulas"
  | "progress";

export default function App() {
  const [activePage, setActivePage] = useState<NavPage>("dashboard");
  const [selectedChapter, setSelectedChapter] = useState<bigint | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [completedTopics, setCompletedTopics] = useState<Set<string>>(
    new Set(),
  );
  const [completedChapters, setCompletedChapters] = useState<Set<bigint>>(
    new Set(),
  );
  const seededRef = useRef(false);

  const { actor, isFetching } = useActor();
  const seed = useSeed();
  const { data: chapters = [] } = useGetAllChapters();

  useEffect(() => {
    if (actor && !isFetching && !seededRef.current) {
      seededRef.current = true;
      seed.mutate(undefined);
    }
  }, [actor, isFetching, seed]);

  const handleNavChange = useCallback((page: NavPage) => {
    setActivePage(page);
    setSelectedChapter(null);
    setSearchQuery("");
  }, []);

  const handleChapterSelect = useCallback((num: bigint, page?: NavPage) => {
    setSelectedChapter(num);
    if (page) setActivePage(page);
  }, []);

  const toggleTopicComplete = useCallback(
    (topicKey: string, chapter: Chapter) => {
      setCompletedTopics((prev) => {
        const next = new Set(prev);
        if (next.has(topicKey)) {
          next.delete(topicKey);
        } else {
          next.add(topicKey);
        }
        const chapterTopics = chapter.topics.map(
          (t) => `${chapter.number}-${t.title}`,
        );
        const allDone = chapterTopics.every((k) => next.has(k));
        setCompletedChapters((prevChaps) => {
          const nc = new Set(prevChaps);
          if (allDone) nc.add(chapter.number);
          else nc.delete(chapter.number);
          return nc;
        });
        return next;
      });
    },
    [],
  );

  const renderPage = () => {
    const props = {
      chapters,
      selectedChapter,
      onChapterSelect: handleChapterSelect,
      completedTopics,
      completedChapters,
      toggleTopicComplete,
    };
    switch (activePage) {
      case "dashboard":
        return <Dashboard {...props} onNavigate={handleNavChange} />;
      case "ncert":
        return <NCERTSolutions {...props} />;
      case "revision":
        return <RevisionNotes {...props} />;
      case "pyq":
        return <PYQBank chapters={chapters} searchQuery={searchQuery} />;
      case "formulas":
        return (
          <Formulas
            chapters={chapters}
            selectedChapter={selectedChapter}
            onChapterSelect={handleChapterSelect}
          />
        );
      case "progress":
        return (
          <ProgressPage
            chapters={chapters}
            completedChapters={completedChapters}
            completedTopics={completedTopics}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar activePage={activePage} onNavigate={handleNavChange} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearchSubmit={() => {
            setActivePage("pyq");
          }}
        />
        <main className="flex-1 overflow-y-auto">{renderPage()}</main>
      </div>
      <Toaster />
    </div>
  );
}
