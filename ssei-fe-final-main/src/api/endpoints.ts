// import { adminApi } from "api"


export const API_ENDPOINTS = {
    baseUrl: 'https://lms.autogpt.tools/webservice/rest/server.php',
    // adminUrl:'http://3.111.171.131:1337/api'
    adminImageBaseUrl:"http://3.111.171.131:1337/admin",
    adminUrl:'https://ssei.autogpt.tools/strapi/api',
    api:'https://ssei.autogpt.tools/api'
    // api:'http://localhost:33333'
}

export const FUNCTIONS = {
    course: {
        getBBUrl:'mod_bigbluebuttonbn_get_join_url',
        getS3Url:'coursehook_get_s3url',
        getCategories: "core_course_get_categories",
        getCourses: "core_course_get_courses",
        getCoursesByField: "core_course_get_courses_by_field",
        getRecentCourses: "core_course_get_recent_courses",
        getContents: "core_course_get_contents", //courseid=1
        getCourseContentItems: "core_course_get_course_content_items",//courseid=1
        getCourseModule: "core_course_get_course_module",
        getCourseModuleByInstance: "core_course_get_course_module_by_instance",
        getEnrolledCoursesByTimelineClassification: "core_course_get_enrolled_courses_by_timeline_classification",
        getEnrolledCoursesWithActionEventsByTimelineClassification: "core_course_get_enrolled_courses_with_action_events_by_timeline_classification",
        getEnrolledUsersByCmid: "core_course_get_enrolled_users_by_cmid",
        getModule: "core_course_get_module",
        getPrice: "coursehook_get_price",
    }
}