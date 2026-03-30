import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export type ChapterNumber = bigint;
export interface Topic {
    title: string;
    explanation: string;
}
export type QuestionId = bigint;
export interface Question {
    topic: string;
    chapterNumber: ChapterNumber;
    difficulty: Difficulty;
    explanation: string;
    year: bigint;
    answer: string;
    questionText: string;
    examType: ExamType;
}
export interface UserProgress {
    completedChapters: Array<ChapterNumber>;
    timestamp: Time;
    completedTopics: Array<string>;
}
export interface Chapter {
    title: string;
    description: string;
    formulas: Array<string>;
    topics: Array<Topic>;
    notes: string;
    number: ChapterNumber;
}
export enum Difficulty {
    Easy = "Easy",
    Hard = "Hard",
    Medium = "Medium"
}
export enum ExamType {
    NEET = "NEET",
    Board = "Board",
    JEEMain = "JEEMain",
    Other = "Other"
}
export interface backendInterface {
    addChapter(number: ChapterNumber, title: string, desc: string, topics: Array<Topic>, notes: string, formulas: Array<string>): Promise<void>;
    addQuestion(question: Question): Promise<QuestionId>;
    filterQuestions(chapterNumber: ChapterNumber | null, examType: ExamType | null, difficulty: Difficulty | null, year: bigint | null): Promise<Array<Question>>;
    getAllChapters(): Promise<Array<Chapter>>;
    getChapter(number: ChapterNumber): Promise<Chapter>;
    getQuestion(id: QuestionId): Promise<Question>;
    getQuestionsByChapter(chapterNumber: ChapterNumber): Promise<Array<Question>>;
    getUserProgress(user: Principal): Promise<UserProgress>;
    searchQuestions(keyword: string): Promise<Array<Question>>;
    seed(): Promise<void>;
    updateUserProgress(completedChapters: Array<ChapterNumber>, completedTopics: Array<string>): Promise<void>;
}
