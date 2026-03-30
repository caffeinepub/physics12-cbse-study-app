import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Int "mo:core/Int";
import Principal "mo:core/Principal";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Set "mo:core/Set";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";

actor {
  // Types and Modules
  type ChapterNumber = Nat;

  type Topic = {
    title : Text;
    explanation : Text;
  };

  module Topic {
    public func compare(t1 : Topic, t2 : Topic) : Order.Order {
      Text.compare(t1.title, t2.title);
    };
  };

  type Chapter = {
    number : ChapterNumber;
    title : Text;
    description : Text;
    topics : [Topic];
    notes : Text;
    formulas : [Text];
  };

  type ExamType = {
    #Board;
    #JEEMain;
    #NEET;
    #Other;
  };

  module ExamType {
    public func compare(et1 : ExamType, et2 : ExamType) : Order.Order {
      switch (et1, et2) {
        case (#Board, #Board) { #equal };
        case (#Board, _) { #less };
        case (#JEEMain, #JEEMain) { #equal };
        case (#JEEMain, #Board) { #greater };
        case (#JEEMain, _) { #less };
        case (#NEET, #NEET) { #equal };
        case (#NEET, #Board or #JEEMain) { #greater };
        case (#NEET, #Other) { #less };
        case (#Other, #Other) { #equal };
        case (#Other, _) { #greater };
      };
    };
  };

  type Difficulty = {
    #Easy;
    #Medium;
    #Hard;
  };

  module Difficulty {
    public func compare(d1 : Difficulty, d2 : Difficulty) : Order.Order {
      switch (d1, d2) {
        case (#Easy, #Easy) { #equal };
        case (#Easy, _) { #less };
        case (#Medium, #Easy) { #greater };
        case (#Medium, #Medium) { #equal };
        case (#Medium, #Hard) { #less };
        case (#Hard, #Hard) { #equal };
        case (#Hard, _) { #greater };
      };
    };
  };

  type QuestionId = Nat;

  type Question = {
    questionText : Text;
    chapterNumber : ChapterNumber;
    topic : Text;
    examType : ExamType;
    year : Nat;
    difficulty : Difficulty;
    answer : Text;
    explanation : Text;
  };

  type UserProgress = {
    completedChapters : [ChapterNumber];
    completedTopics : [Text];
    timestamp : Time.Time;
  };

  module UserProgress {
    public func compare(up1 : UserProgress, up2 : UserProgress) : Order.Order {
      Int.compare(up1.timestamp, up2.timestamp);
    };
  };

  // Persistent Data Structures
  let chapters = Map.empty<ChapterNumber, Chapter>();
  let questions = Map.empty<QuestionId, Question>();
  let userProgress = Map.empty<Principal, UserProgress>();

  var nextQuestionId : QuestionId = 1;

  // Chapter Management
  public shared ({ caller }) func addChapter(number : ChapterNumber, title : Text, desc : Text, topics : [Topic], notes : Text, formulas : [Text]) : async () {
    if (chapters.containsKey(number)) { Runtime.trap("Chapter already exists") };
    let chapter : Chapter = {
      number;
      title;
      description = desc;
      topics;
      notes;
      formulas;
    };
    chapters.add(number, chapter);
  };

  public query ({ caller }) func getChapter(number : ChapterNumber) : async Chapter {
    switch (chapters.get(number)) {
      case (null) { Runtime.trap("Chapter not found") };
      case (?chapter) { chapter };
    };
  };

  public query ({ caller }) func getAllChapters() : async [Chapter] {
    chapters.values().toArray();
  };

  // Questions Management
  public shared ({ caller }) func addQuestion(question : Question) : async QuestionId {
    let id = nextQuestionId;
    questions.add(id, question);
    nextQuestionId += 1;
    id;
  };

  public query ({ caller }) func getQuestion(id : QuestionId) : async Question {
    switch (questions.get(id)) {
      case (null) { Runtime.trap("Question not found") };
      case (?q) { q };
    };
  };

  public query ({ caller }) func getQuestionsByChapter(chapterNumber : ChapterNumber) : async [Question] {
    questions.values().toArray().filter(
      func(q) {
        q.chapterNumber == chapterNumber;
      }
    );
  };

  // User Progress Tracking
  public shared ({ caller }) func updateUserProgress(completedChapters : [ChapterNumber], completedTopics : [Text]) : async () {
    let progress : UserProgress = {
      completedChapters;
      completedTopics;
      timestamp = Time.now();
    };
    userProgress.add(caller, progress);
  };

  public query ({ caller }) func getUserProgress(user : Principal) : async UserProgress {
    switch (userProgress.get(user)) {
      case (null) { Runtime.trap("No progress for user") };
      case (?p) { p };
    };
  };

  // Search and Filtering
  public query ({ caller }) func searchQuestions(keyword : Text) : async [Question] {
    questions.values().toArray().filter(
      func(q) {
        q.questionText.contains(#text keyword) or q.explanation.contains(#text keyword);
      }
    );
  };

  public query ({ caller }) func filterQuestions(chapterNumber : ?ChapterNumber, examType : ?ExamType, difficulty : ?Difficulty, year : ?Nat) : async [Question] {
    questions.values().toArray().filter(
      func(q) {
        (switch (chapterNumber) {
          case (?c) { q.chapterNumber == c };
          case (null) { true };
        }) and (switch (examType) {
          case (?e) { q.examType == e };
          case (null) { true };
        }) and (switch (difficulty) {
          case (?d) { q.difficulty == d };
          case (null) { true };
        }) and (switch (year) {
          case (?y) { q.year == y };
          case (null) { true };
        });
      }
    );
  };

  // Seed Data (For brevity, only one chapter and a few questions are seeded)
  public shared ({ caller }) func seed() : async () {
    let topics = [
      {
        title = "Electric Charges and Coulomb's Law";
        explanation = "Like charges repel, unlike charges attract. Coulomb's law gives the force between two point charges.";
      },
      {
        title = "Electric Field and Potential";
        explanation = "Electric field is a region where a charge experiences force. Potential is the work done in bringing a unit charge from infinity to a point.";
      },
      {
        title = "Gauss's Law";
        explanation = "Gauss's law relates electric field to the charge enclosed by a surface.";
      },
    ];

    let formulas = [
      "Coulomb's Law: F = (1/4πε₀) * (q₁q₂/r²)",
      "Electric Field: E = F/q",
      "Potential: V = W/q",
    ];

    await addChapter(
      1,
      "Electric Charges and Fields",
      "This chapter covers the basic concepts of electric charges, Coulomb's law, electric field, potential, and Gauss's law.",
      topics,
      "Remember the basic properties of charges: like repels, unlike attracts. Coulomb's law is valid only for point charges.",
      formulas,
    );

    let question1 : Question = {
      questionText = "What is the force between two point charges of +1μC each separated by a distance of 1m?";
      chapterNumber = 1;
      topic = "Electric Charges and Coulomb's Law";
      examType = #Board;
      year = 2022;
      difficulty = #Easy;
      answer = "9 x 10^9 N";
      explanation = "Using Coulomb's law, the force is F = (1/4πε₀) * (1μC * 1μC) / (1m)^2 = 9 x 10^9 N";
    };

    let question2 : Question = {
      questionText = "What is the electric field at a distance r from a point charge q?";
      chapterNumber = 1;
      topic = "Electric Field and Potential";
      examType = #JEEMain;
      year = 2021;
      difficulty = #Medium;
      answer = "(1/4πε₀) * (q/r²)";
      explanation = "Electric field due to a point charge is given by E = (1/4πε₀) * (q/r²)";
    };

    ignore await addQuestion(question1);
    ignore await addQuestion(question2);
  };
};
