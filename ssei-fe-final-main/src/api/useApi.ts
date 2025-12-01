// import api from "@/api";
// import { DefinedInitialDataOptions, useQuery, useQueryClient } from "@tanstack/react-query";

// export type TUseApiResponse<T> = [
//   T | undefined,
//   boolean,
//   Error | unknown,
//   (updated: any) => void,
//   () => void,
// ];

// export default function useApi<T>(
//   url: string,
//   params: Record<any, any> = {},
//   options: Partial<
//     DefinedInitialDataOptions<T, Error, T, readonly unknown[]>
//   > = {}
// ): TUseApiResponse<T> {
//   const queryClient = useQueryClient()
//   const queryKey = [
//     url,
//     ...Object.values(params).filter((p) => p ?? undefined),
//   ];
//   const { isLoading, error, data, refetch } = useQuery<T>({
//     queryKey,
//     queryFn: async () => {
//       const { data } = await api.get<T>(url, {
//         params,
//       });
//       return data;
//     },
//     ...options,
//   },);
//   function update(fn: (old: any) => any) {
//     queryClient.setQueryData(queryKey, fn);
//   }
//   return [data, isLoading, error, update, refetch] as const;
// }