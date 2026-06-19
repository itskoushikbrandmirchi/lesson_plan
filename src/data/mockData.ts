import { LessonPlan } from "../types";

export const initialLessonPlans: LessonPlan[] = [
  {
    id: "lp-class-v-sst",
    board: "CBSE",
    class: "V",
    subject: "Social Science (S.S.T)",
    chapterName: "The Grids of the Earth, AGRICULTURE (Buffer Period for UNIT-I Test)",
    dateRange: "15/06/26 TO 19/06/26",
    timeAllocated: "5 Periods",
    prerequisiteKnowledge: "Students are familiar with the globe, directions, maps, and basic farming activities.",
    objectives: [
      "Understand latitudes and longitudes.",
      "Identify important lines on the globe.",
      "Learn the importance of agriculture.",
      "Recognize different crops and farming practices."
    ],
    learningOutcomes: [
      "Students will be able to locate places using grids and explain the significance of agriculture in daily life."
    ],
    competencyFocus: "Map-reading skills, observation, geographical understanding, and analytical thinking.",
    briefDescription: "Introduction to Earth's grid system, important latitudes and longitudes, and agricultural practices in India.",
    teachingAids: ["Globe", "atlas", "map", "Black board", "worksheets"],
    teachingMethods: ["Discussion", "demonstration", "activity-based learning", "question-answer method"],
    procedure: [
      "Introduction → Explanation of grids → Map activity → Discussion on agriculture → Worksheet practice → Recapitulation."
    ],
    supplementalActivities: [
      "Map marking activity and crop identification chart."
    ],
    expectedOutcome: "Students will accurately identify grid lines and explain the role of agriculture.",
    studentDeliverables: "Completed worksheet, map work, and class notes.",
    assessments: "Oral questioning, worksheet evaluation, class participation, unit test."
  },
  {
    id: "lp-class-vi-lang",
    board: "CBSE",
    class: "VI",
    subject: "English Language",
    chapterName: "THE SENTENCES, PRONOUNS, NOUNS: NUMBER AND GENDER (Buffer Period for UNIT-I Test)",
    dateRange: "15/06/26 TO 19/06/26",
    timeAllocated: "5 Periods",
    prerequisiteKnowledge: "Students are familiar with basic sentence structures. They can identify common nouns and personal pronouns.",
    objectives: [
      "Understand the structure of sentences.",
      "Identify and use pronouns correctly.",
      "Differentiate singular and plural nouns.",
      "Recognize masculine, feminine, common and neuter gender nouns."
    ],
    learningOutcomes: [
      "Constructs meaningful sentences.",
      "Uses pronouns appropriately in speech and writing.",
      "Converts singular nouns into plural forms.",
      "Classifies nouns according to gender."
    ],
    competencyFocus: "Grammar and language accuracy. Communication and sentence formation skills.",
    briefDescription: "Introduction to sentence structure, types of pronouns, noun number and gender through examples, exercises and collaborative activities.",
    teachingAids: ["Black Board", "Grammar Charts", "Worksheets"],
    teachingMethods: ["Interactive discussion", "Demonstration", "Peer learning", "Worksheet-based practice"],
    procedure: [
      "Period 1: Revision of sentence structure and sentence formation.",
      "Period 2: Pronouns and their types with examples.",
      "Period 3: Nouns – Number (Singular and Plural).",
      "Period 4: Nouns – Gender.",
      "Period 5: Revision and Class Test.",
      "Class Test (10 Marks):",
      "- Define a sentence. (2)",
      "- Replace the noun with a suitable pronoun. (2)",
      "- Change singular to plural. (2)",
      "- Identify the gender of given nouns. (2)",
      "- Sentence correction. (2)"
    ],
    supplementalActivities: [
      "Pronoun relay game.",
      "Gender sorting activity."
    ],
    expectedOutcome: "Students will accurately use pronouns and identify noun number and gender.",
    studentDeliverables: "Completed worksheet and class test.",
    assessments: "Oral questioning, worksheet evaluation and class test."
  }
];
