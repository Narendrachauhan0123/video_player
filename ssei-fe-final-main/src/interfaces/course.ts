export interface CourseFormatOption {
  name: string;
  value: string | number | boolean | null;
}

export interface Course {
  images: string[];
  id: number;
  shortname: string;
  categoryid: number;
  categorysortorder: number;
  fullname: string;
  overviewfiles: { fileurl: string }[];
  displayname: string;
  idnumber: string;
  summary: string;
  summaryformat: number;
  format: string;
  showgrades: number;
  newsitems: number;
  startdate: number;
  enddate: number;
  numsections: number;
  maxbytes: number;
  showreports: number;
  visible: number;
  groupmode: number;
  groupmodeforce: number;
  defaultgroupingid: number;
  timecreated: number;
  timemodified: number;
  enablecompletion: number;
  completionnotify: number;
  lang: string;
  forcetheme: string;
  courseformatoptions: CourseFormatOption[];
  showactivitydates: boolean;
  showcompletionconditions: boolean | null;
  customfields:ICustom []
  categoryname: string;
}

export interface ICustom {
  name: string,
  shortname: string,
  type: string,
  valueraw: string,
  value?: string|any
}
export interface ICourseContent {
  id: number;
  name: string;
  visible: number;
  summary: string;
  summaryformat: number;
  section: number;
  hiddenbynumsections: number;
  uservisible: boolean;
  modules: IModule[];
}
export interface IModule {
  description: string
  content: string
  id: number;
  url: string;
  name: string;
  instance: number;
  contextid: number;
  visible: number;
  uservisible: boolean;
  visibleoncoursepage: number;
  modicon: string;
  modname: string;
  modplural: string;
  availability: unknown | null;
  indent: number;
  onclick: string;
  afterlink: string | null;
  customdata: string;
  noviewlink: boolean;
  completion: number;
  completiondata: CompletionData;
  downloadcontent: number;
  dates: unknown[];
  contents: ModuleContent[];
  contentsinfo: ContentsInfo;
}

export interface CompletionData {
  state: number;
  timecompleted: number;
  overrideby: number | null;
  valueused: boolean;
  hascompletion: boolean;
  isautomatic: boolean;
  istrackeduser: boolean;
  uservisible: boolean;
  details: unknown[];
}

export interface ModuleContent {
  type: string;
  filename: string;
  filepath: string;
  filesize: number;
  fileurl: string;
  timecreated: number;
  timemodified: number;
  sortorder: number;
  mimetype: string;
  isexternalfile: boolean;
  userid: number,
  author: 'Admin User',
  license: 'unknown'
}
export interface ContentsInfo {
  filescount: number;
  filessize: number;
  lastmodified: number;
  mimetypes: string[];
  repositorytype: string;
}


export interface CourseItem {
  content_items: Item[]
}
export interface Item {
  id: number;
  name: string;
  title: string;
  link: string;
  icon: string;
  help: string;
  archetype: number;
  componentname: string;
  purpose: 'activity' | 'resource' | 'assessment' | 'communication' | string;
  favourite: boolean;
  legacyitem: boolean;
  recommended: boolean;
}