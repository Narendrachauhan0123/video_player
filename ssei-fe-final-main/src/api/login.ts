// import api from "api";
// import axios, { AxiosError } from "axios";

// // shape of the Moodle response
// interface LoginResponse {
//   token: string;
//   privatetoken: string | null;
//   error?: string;
// }
// export async function login(
//   username?: string,
//   password?: string
// ): Promise<LoginResponse> {
//   const url = "https://lms.autogpt.tools/login/token.php";
//   const params = {
//     username,
//     password,
//     service: "moodle_mobile_app",
//   };
//   const { data } = await axios.get<LoginResponse>(url, { params });
//   return data;
// }

// // export async function signup(form: FormData) {
// //   console.log({form})
// //   form.delete("confirmPassword");
// //   form.delete('state')

// //   try {
// //     form.append("wstoken", "6ed5647e0a06379844961c4ffa1cdeaf");
// //     form.append("wsfunction", "core_user_create_users");
// //     form.append("moodlewsrestformat", "json");
// //     const response = await api.post(
// //       "https://lms.autogpt.tools/webservice/rest/server.php",
// //       form,
// //       {
// //         headers: { "Content-Type": "multipart/form-data" },
// //       }
// //     );
// //     if(!response.data?.[0]?.username)  throw new AxiosError(response.data)
// //     console.log("✅ User created:", response.data);
// //     return login(form.get('users[0][username]')as string, form.get('users[0][password]')as string)
// //   } catch (error: any) {
// //     console.error("❌ Error creating user:", error.response?.data || error.message);
// //     throw error;
// //   }
// // }