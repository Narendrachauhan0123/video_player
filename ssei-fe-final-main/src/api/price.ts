import { z } from "zod";
import { API_ENDPOINTS, FUNCTIONS } from "./endpoints";
import api from "api";

export const priceSchema = z.object({
  courseid: z.number(),
  cost: z.string(),
  currency: z.string(),
});

export type Price = z.infer<typeof priceSchema>;

export async function getPrice(courseIds: number[]) {
  const params: Record<string, string> = {};
  courseIds.forEach((courseId, index) => {
    params[`courseids[${index}]`] = courseId.toString();
  });

  const response =await api.get(API_ENDPOINTS.baseUrl, {
    params: {
      wsfunction: FUNCTIONS.course.getPrice,
      moodlewsrestformat: "json",
      // "courseids[0]": courseId.toString(),
      ...params,
    },
  });
  const prices = await z.array(priceSchema).parseAsync(response.data);
  return prices;
}
