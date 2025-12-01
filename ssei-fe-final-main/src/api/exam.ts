import api, { adminApi } from "api";
import axios from "axios";
import { CAData } from "interfaces/ca";
import { ISiteInfo, useAuthStore } from "utils/auth";
import { API_ENDPOINTS } from "./endpoints";
import { getCADataBySlug } from "data/ca-mock-data";
import { getFRMDataBySlug } from "data/frm-mock-data";
import { getCFADataBySlug } from "data/cfa-mock-data";

// Function to get all CA courses

export async function getCA() {
  try {
    const { data } = await adminApi.get<{ data: CAData }>("/ca", {
      params: {
       "populate": "*"
      },
    });
    return data.data;
  } catch (e) {
    console.error("Error fetching CA data:", e);
    return {
      about: null,
      why_ca: [],
      advantage: [],
      foundation: null
    };
  }
}

export async function getCABySlug(slug: string): Promise<CAData | null> {
  try {
    // For quick delivery, use mock data directly
    console.log('📋 Using mock data for CA slug:', slug);
    return getCADataBySlug(slug);
  } catch (e) {
    console.error("Error fetching CA data by slug:", e);
    return null;
  }
}

export async function getFRMBySlug(slug: string): Promise<CAData | null> {
  try {
    // For quick delivery, use mock data directly
    console.log('📋 Using mock data for FRM slug:', slug);
    return getFRMDataBySlug(slug);
  } catch (e) {
    console.error("Error fetching FRM data by slug:", e);
    return null;
  }
}

// Function to get CFA by slug
export async function getCFABySlug(slug: string): Promise<CAData | null> {
  try {
    // For quick delivery, use mock data directly
    console.log('📋 Using mock data for CFA slug:', slug);
    return getCFADataBySlug(slug);
  } catch (e) {
    console.error("Error fetching CFA data by slug:", e);
    return null;
  }
}

export async function getCFA() {
  try {
    const { data } = await adminApi.get<{ data: CAData }>("/cfa ", {
      params: {
        "populate[why_cfa]": "*",
        "populate[requirements]": "*",
        "populate[levels]": "*",
        "populate[challanges][populate]=icon": "*",
      },
    });
    return data.data;
  } catch (e) {
    console.error("Error fetching CFA data:", e);
    return {
      about: null,
      why_cfa: [],
      requirements: [],
      levels: [],
      challanges: [],
      psm: "",
      exam_pattern: ""
    };
  }
}

export async function getFRM() {
  try {
    const { data } = await adminApi.get<{ data: CAData }>("/frm ", {
      params: {
        "populate[why_frm]": "*",
        "populate[course_details]": "*",
        "populate[weightage]": "*",
        "populate[careers][populate]=icon": "*",
      },
    });
    return data.data;
  } catch (e) {
    console.error("Error fetching FRM data:", e);
    return {
      about: null,
      why_frm: [],
      course_details: [],
      weightage: [],
      careers: [],
      exam_pattern: ""
    };
  }
}

/**
 * Fetches basic site & user info from Moodle using a valid token
 */
export async function getSiteInfo(token: string): Promise<ISiteInfo> {
  const params = {
    wstoken: token,
    wsfunction: "core_webservice_get_site_info",
    moodlewsrestformat: "json",
  };

  const { data } = await api.get<ISiteInfo>(API_ENDPOINTS.baseUrl, { params });
  return data;
}

export interface Course {
  id: number;
  length?: number;
  fullname: string;
  shortname: string;
  idnumber: string;
  summary: string;
  summaryformat: number;
  format: string;
  showgrades: boolean;
  lang: string;
  startdate: number;
  enddate: number;
  visible: boolean;
  courseimage: string;
  progress: number;
  overviewfiles: { fileurl: string }[];
}

export async function getUserCourses(
  token?: string,
  userId?: number
): Promise<Course[]> {
  const params = {
    wstoken: token,
    wsfunction: "core_enrol_get_users_courses",
    moodlewsrestformat: "json",
    userid: userId,
  };

  const { data } = await api.get<Course[]>(API_ENDPOINTS.baseUrl, { params });
  return data;
}

export async function getCourseContents(courseId: number) {
  const token = useAuthStore.getState().token

  const response = await api.get(API_ENDPOINTS.baseUrl, {
    params: {
      wsfunction: 'core_course_get_contents',
      moodlewsrestformat: 'json',
      courseid: courseId.toString(),
      wstoken:token
    }
  });

  return response.data;
}

export interface CalendarEvent {
  id: number;
  name: string;
  description: string;
  timestart: number;
  timeduration: number;
  course: {
    id: number;
    shortname: string;
    fullname: string;
  };
  eventtype: string;
  url: string;
  isactionevent: boolean;
  iscourseevent: boolean;
}

export async function getCalendarEvents(token: string, userId: number): Promise<CalendarEvent[]> {
  try {
    const params = {
      wstoken: token,
      wsfunction: "core_calendar_get_calendar_events",
      moodlewsrestformat: "json",
      "events[courseids][0]": 0,
      "events[userids][0]": userId,
      "events[groupids][0]": 0,
      "options[userevents]": 1,
      "options[siteevents]": 1,
      "options[timestart]": Math.floor(Date.now() / 1000) - (30 * 24 * 60 * 60),
      "options[timeend]": Math.floor(Date.now() / 1000) + (90 * 24 * 60 * 60),
    };

    const { data } = await axios.get<{ events: CalendarEvent[] }>(API_ENDPOINTS.baseUrl, { params });
    return data.events || [];
  } catch (error) {
    console.error("Failed to fetch calendar events:", error);
    return [];
  }
}

// Function to get Stock Market data
export async function getStockMarket() {
  try {
    // For now, return mock data - can be replaced with API call later
    const { getStockMarketData } = await import("data/stock-market-mock-data");
    console.log('📈 Using mock data for Stock Market');
    return getStockMarketData();
  } catch (e) {
    console.error("Error fetching Stock Market data:", e);
    const { getStockMarketData } = await import("data/stock-market-mock-data");
    return getStockMarketData();
  }
}