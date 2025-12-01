import api from "api";
import { Course, ICourseContent } from "interfaces/course";
import { Price } from "./price";
import {  FUNCTIONS } from "./endpoints";

export async function getCourse<T>(
  fn: string=FUNCTIONS.course.getCoursesByField,
  params: Record<string, string> = {}
) {
  try {
    const { data } = await api.get<T>("", {
      params: {
        wsfunction: fn,
        ...params,
      },
    });
    return data;
  } catch (e) {
    throw e;
  }
}

export async function get<T>(fn: string = "core_course_get_courses", params: Record<string, string | number> = {}) {
  try {
    const { data } = await api.get<T>("", {
      params: {
        wsfunction: fn,
        ...params
      },
    });
    return data;
  } catch (e) {
    throw e;
  }
}

export async function getCourseBy(field:string,value:string){
  const course = await  getCourse<{courses:Course[]}>(FUNCTIONS.course.getCoursesByField,{ field, value})
  console.log(course,'course by field')
  return course?.courses?.[0]

}

// export interface Course {
//   displayname: string
//   id: number;
//   length?: number;
//   fullname: string;
//   shortname: string;
//   idnumber: string;
//   summary: string;
//   summaryformat: number;
//   format: string;
//   showgrades: boolean;
//   lang: string;
//   startdate: number;
//   enddate: number;
//   visible: boolean;
//   courseimage: string;
//   progress: number;
//   overviewfiles: { fileurl: string }[];
//   // Add other fields as needed
// }

// Course content interfaces
export interface CourseModule {
  id: number;
  name: string;
  modname: string;
  instance: number;
  visible: boolean;
  availablefrom?: number;
  availableuntil?: number;
  timelimit?: number;
  attempts?: number;
}

export interface CourseSection {
  id: number;
  name: string;
  modules: CourseModule[];
}

export async function getUserCourses(
  userId?: string
): Promise<Course[]> {
  if(!userId) return [];
  const params = {
    wsfunction: "core_enrol_get_users_courses",
    moodlewsrestformat: "json",
    userid: userId,
  };
  const { data } = await api.get<Course[]>('', { params });
  return data;
}

export async function getCourseContents(courseId: number) {
  const response = await api.get<ICourseContent[]>('', {
    params: {
      wsfunction: 'core_course_get_contents',
      moodlewsrestformat: 'json',
      courseid: courseId.toString()
    }
  });
  return response.data;
}


export async function getCoursePrice(courseId: number) {
  const response = await api.get<Price>('', {
    params: {
      wsfunction: 'coursehook_get_price',
      moodlewsrestformat: 'json',
      courseid: courseId.toString()
    }
  });
  return response.data;
}






interface RazorpayOrder {
  id: string;
  amount: number;
  currency: string;
  status: string;
  created_at: string;
}

export async function createRazorpayOrder(courseId: number, couponcode?: string) {
  const params: Record<string, string> = {
    wsfunction: 'razorpayhook_create_order',
    moodlewsrestformat: 'json',
    course_id: String(courseId),
    receipt: `rcpt_${Date.now()}`,
  };
  
  // Add coupon ID if provided
  if (couponcode) {
    params.coupon_code = String(couponcode);
  }
  
  const body = new URLSearchParams(params);
  
  const response = await api.post<{ order: RazorpayOrder }>('', body, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  });
  return response.data;
}

interface IPayment {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
  amount: string;
  currency: string;
}

export async function verifyRazorpayOrder(payload: IPayment) {

  const body = new URLSearchParams({
    wsfunction: 'razorpayhook_verify_capture',
    moodlewsrestformat: 'json',
    ...payload
  })
  const response = await api.post<RazorpayOrder>('', body, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  });
  return response.data;
}