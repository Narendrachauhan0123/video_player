import axios from "axios";
import { API_ENDPOINTS } from "./endpoints";
import { IExtendedUserProfile } from "utils/auth";

/**
 * Get extended user profile information from Moodle
 * Uses core_user_get_users_by_field to fetch detailed user data
 */
export async function getUserProfile(
  userId: number,
  token: string
): Promise<IExtendedUserProfile> {
  try {
    const params = {
      wstoken: token,
      wsfunction: "core_user_get_users_by_field",
      moodlewsrestformat: "json",
      field: "id",
      "values[0]": userId.toString(),
    };

    const { data } = await axios.get<IExtendedUserProfile[]>(
      API_ENDPOINTS.baseUrl,
      { params }
    );

    if (data && data.length > 0) {
      return data[0];
    }

    throw new Error("User profile not found");
  } catch (error: any) {
    console.error("Error fetching user profile:", error);
    throw new Error(
      error?.response?.data?.message || "Failed to fetch user profile"
    );
  }
}

/**
 * Update user profile information
 * Uses core_user_update_users to update user data
 */
export async function updateUserProfile(
  userId: number,
  token: string,
  profileData: {
    firstname?: string;
    lastname?: string;
    email?: string;
    phone1?: string;
    phone2?: string;
    city?: string;
    country?: string;
    description?: string;
    customfields?: Array<{
      type: string;
      value: string;
    }>;
  }
): Promise<void> {
  try {
    const params: any = {
      wstoken: token,
      wsfunction: "core_user_update_users",
      moodlewsrestformat: "json",
      "users[0][id]": userId.toString(),
    };

    // Add optional fields if provided
    if (profileData.firstname)
      params["users[0][firstname]"] = profileData.firstname;
    if (profileData.lastname)
      params["users[0][lastname]"] = profileData.lastname;
    if (profileData.email) params["users[0][email]"] = profileData.email;
    if (profileData.phone1) params["users[0][phone1]"] = profileData.phone1;
    if (profileData.phone2) params["users[0][phone2]"] = profileData.phone2;
    if (profileData.city) params["users[0][city]"] = profileData.city;
    if (profileData.country) params["users[0][country]"] = profileData.country;
    if (profileData.description)
      params["users[0][description]"] = profileData.description;

    // Add custom fields if provided
    if (profileData.customfields && profileData.customfields.length > 0) {
      profileData.customfields.forEach((field, index) => {
        params[`users[0][customfields][${index}][type]`] = field.type;
        params[`users[0][customfields][${index}][value]`] = field.value;
      });
    }

    await axios.post(API_ENDPOINTS.baseUrl, new URLSearchParams(params), {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });
  } catch (error: any) {
    console.error("Error updating user profile:", error);
    throw new Error(
      error?.response?.data?.message || "Failed to update user profile"
    );
  }
}

/**
 * Get user custom profile fields
 * Custom fields can include: college name, graduation year, company, etc.
 */
export async function getUserCustomFields(
  userId: number,
  token: string
): Promise<
  Array<{
    name: string;
    shortname: string;
    type: string;
    value: string;
  }>
> {
  try {
    const profile = await getUserProfile(userId, token);
    return profile.customfields || [];
  } catch (error) {
    console.error("Error fetching custom fields:", error);
    return [];
  }
}

