export interface IAttempt {
  id: number;
  quiz: number;
  userid: number;
  attempt: number;
  uniqueid: number;
  layout: string;
  currentpage: number;
  preview: number;
  state: 'inprogress'| 'finished'|'overdue'| 'abandoned';
  timestart: number;
  timefinish: number;
  timemodified: number;
  timemodifiedoffline: number;
  timecheckstate: number | null;
  sumgrades: number | null;
  gradednotificationsenttime: number | null;
}


export interface IQuestion {
  slot: number;
  type: string;
  page: number;
  html: string;
  responsefileareas: unknown[]; // Can be typed better if structure is known
  sequencecheck: number;
  lastactiontime: number;
  hasautosavedstep: boolean;
  flagged: boolean;
  number: number;
  status: string;
  blockedbyprevious: boolean;
  maxmark: number;
  settings: string; // This could be parsed into an object if needed
}

export interface IQuiz {
  attempt: IAttempt;
  messages: unknown[];
  nextpage: number;
  questions: IQuestion[];
  warnings: unknown[];
}

// Quiz-related interfaces
export interface QuizActivity {
  id: number;
  name: string;
  modname: string;
  instance: number; 
  visible: boolean;
  availablefrom: number;
  availableuntil: number;
  timelimit: number;
  attempts: number;
}


// export interface QuizQuestion {
//   slot: number;
//   type: string;
//   page: number;
//   html: string;
//   sequencecheck: number;
//   lastactiontime: number;
//   hasautosavedstep: boolean;
//   flagged: boolean;
//   number: number;
//   state: string;
//   status: string;
//   maxmark: number;
//   mark: number;
//   isflagged: boolean;
//   isautosaved: boolean;
//   responses: Record<string, unknown>;
// }

export interface QuizAttemptReview {
  grade: number;
  feedback: string;
  questions: IQuestion[];
  additionaldata: unknown[];
  attempt: IAttempt;
}