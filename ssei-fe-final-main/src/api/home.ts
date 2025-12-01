import  { adminApi } from "api";
import { HomeRoot, Testimonial, LinkedInReview } from "interfaces/home";


export async function getHome() {
  try {
    const {data} = await adminApi.get<HomeRoot>("/home-content", {
      params: {
       "populate[achievement]": "*",
        "populate[milestones][populate]": "metrics",
        "populate[advantage][populate]": "icon",
        "populate[webinars][populate]": "banner",
        "populate[success_toolkit][populate]": "items",
        "populate[cta][populate]": "feature_image",
        "populate[icon][populate]": "profile",
        "populate[featured_courses][populate][courses][populate]": "*",
        "populate[course_preview][populate][features][populate]": "*",
        "populate[course_preview][populate][cta]": "*",
        "populate[rank_holders][populate][students][populate]": "*",
        "populate[ready_take][populate][buttons]": "*",
        "populate[footer][populate][newsletter]": "*",
        "populate[footer][populate][quickLinks]": "*",
        "populate[footer][populate][legalLinks]": "*",
        "populate[footer][populate][socialLinks]": "*",
        "populate[footer][populate][bottomLinks]": "*",
        "populate[pyramid][populate][pyramid_tiers]": "*",
        "populate[pyramid][populate][matrix_roles]": "*",
        "populate[teacher_profile][populate][teacher][populate]": "profile"
      },
    });
    return data.data;
  } catch (e) {
    console.error("Error fetching home content from Strapi:", e);
    console.log("Falling back to default content - teacher profile will use fallback data");
    return null;
  }
}

export async function getTestimonial() {
  try {
    const { data } = await adminApi.get<{ data: Testimonial[] }>(
      "/student-comments"
    );
    return data.data;
  } catch (e) {
    console.log(e);
    return [];
  }
}

export interface INotice{
  title:string
  redirect:string | null
}

export async function getMarque(){
  try {
    const { data } = await adminApi.get<{ data: INotice[] }>(
      "/notices"
    );
    return data.data;
  } catch (e) {
    console.log(e);
    return [];
  }
}

export async function getLinkedInReviews() {
  try {
    const { data } = await adminApi.get<{ data: LinkedInReview[] }>(
      "/linkedin-reviews",
      {
        params: {
          "populate": "photo",
          "sort": "publishedAt:desc"
        }
      }
    );
    return data.data;
  } catch (e) {
    console.error("Error fetching LinkedIn reviews from Strapi:", e);
    return [];
  }
}

// <img alt="Sample" loading="lazy" decoding="async" data-nimg="fill" class="object-contain rounded-lg" src="/svg/Apart1.svg" style="position: absolute; height: 100%; width: 100%; inset: 0px; color: transparent;">