import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  Chapter,
  Difficulty,
  ExamType,
  Question,
  UserProgress,
} from "../backend.d";
import { useActor } from "./useActor";
import { useInternetIdentity } from "./useInternetIdentity";

export function useGetAllChapters() {
  const { actor, isFetching } = useActor();
  return useQuery<Chapter[]>({
    queryKey: ["chapters"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllChapters();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetChapter(number: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Chapter | null>({
    queryKey: ["chapter", number?.toString()],
    queryFn: async () => {
      if (!actor || number === null) return null;
      return actor.getChapter(number);
    },
    enabled: !!actor && !isFetching && number !== null,
  });
}

export function useGetQuestionsByChapter(chapterNumber: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Question[]>({
    queryKey: ["questions", "chapter", chapterNumber?.toString()],
    queryFn: async () => {
      if (!actor || chapterNumber === null) return [];
      return actor.getQuestionsByChapter(chapterNumber);
    },
    enabled: !!actor && !isFetching && chapterNumber !== null,
  });
}

export function useFilterQuestions(
  chapterNumber: bigint | null,
  examType: ExamType | null,
  difficulty: Difficulty | null,
  year: bigint | null,
) {
  const { actor, isFetching } = useActor();
  return useQuery<Question[]>({
    queryKey: [
      "questions",
      "filter",
      chapterNumber?.toString(),
      examType,
      difficulty,
      year?.toString(),
    ],
    queryFn: async () => {
      if (!actor) return [];
      return actor.filterQuestions(chapterNumber, examType, difficulty, year);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSearchQuestions(keyword: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Question[]>({
    queryKey: ["questions", "search", keyword],
    queryFn: async () => {
      if (!actor || !keyword.trim()) return [];
      return actor.searchQuestions(keyword);
    },
    enabled: !!actor && !isFetching && keyword.trim().length > 0,
  });
}

export function useGetUserProgress() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<UserProgress | null>({
    queryKey: ["userProgress"],
    queryFn: async () => {
      if (!actor || !identity) return null;
      return actor.getUserProgress(identity.getPrincipal());
    },
    enabled: !!actor && !isFetching && !!identity,
  });
}

export function useUpdateUserProgress() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      completedChapters,
      completedTopics,
    }: {
      completedChapters: bigint[];
      completedTopics: string[];
    }) => {
      if (!actor) return;
      return actor.updateUserProgress(completedChapters, completedTopics);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["userProgress"] });
    },
  });
}

export function useSeed() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) return;
      return actor.seed();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["chapters"] });
      queryClient.invalidateQueries({ queryKey: ["questions"] });
    },
  });
}

export type { Chapter, Question, ExamType, Difficulty, UserProgress };
