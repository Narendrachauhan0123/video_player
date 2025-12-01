import { CourseDetail } from "app/exam/frm/components/frm-details";
import { WeightageItem } from "app/exam/frm/components/frm-pattern";

export interface CAData {
  id: number;
  documentId?: string;
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string;
  slug?: string;
  title?: string;
  about?: string;
  description?: any[]; // Strapi blocks format
  level?: string;
  level_content?: string;
  foundation?: string;
  examStructure?:string,
  intermediate?: string;
  final?: string;
  syllabus?: SyllabusPaper[];
  ca_foundation_syllabus_string?:string;
  ca_foundation_syllabus?: SyllabusPaper[];
  exam_structure?: string;
  ca_foundation_exam_structure?: string;
  eligibility?: string;
  ca_foundation_eligibility?: string;
  why_frm?: WhyCa[];
  course_details?: CourseDetail[];
  weightage?: WeightageItem[];
  levels?: LevelSyllabus[];
  careers?: Advantage[];
  exam_pattern?: string;
  advantages?: Advantage[];
  advantage?: Advantage[];
  why_ca?: WhyCa[];
  why_cfa?: WhyCfa[];
  requirements?: requirements[];
  psm?: string;
  challanges?: requirements[];
  seo?: any;
  audience?: any[]; // For ca-courses structure
  image?: any; // For ca-courses structure
}

export interface SyllabusPaper {
  id: number;
  title: string;
  content: string;
}

 export type LevelSyllabus = {
  id: number;
  title: string | null;
  content: string;
};


export interface requirements {
  id: number;
  title: string;
  content: string;
}
export interface Advantage {
  id: number;
  title: string;
  content: string;
}

export interface WhyCa {
  id?: number;
  content?: string;
  title?:string;
}

export interface WhyCfa {
  id: number;
  title:string;
  content: string;
}