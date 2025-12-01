// import { useSearchParams, useRouter } from "next/navigation";
"use client"
import { useSearchParams,useRouter } from "next/navigation";
// import { useRouter } from "next/router";
import { useEffect } from "react";

export function useQueryString<T>(name: string, def?:any) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const queryValue = searchParams.get(name) || def;
  const params = new URLSearchParams(searchParams.toString());

  useEffect(()=>{
    // setTimeout(()=>setValue(def),500)
  },[name,def])

  function setValue(newValue: any,additionalParams:any={}) {
    // if(!newValue) return 
    if (additionalParams) {
      Object.entries(additionalParams).forEach(([key, val]) => {
        params.set(key, String(val));
      });
    }
    params.set(name, newValue);
    if(!newValue) params.delete(name)
    router.push(`?${params.toString()}`);
  }

  return [queryValue as T, setValue] as const;
}

// "use client";
// import { useSearchParams, useRouter } from "next/navigation";
// // import NProgress from "nprogress";
// // import "nprogress/nprogress.css";

// export function useQueryString<T>(name: string,multiple:boolean=false) {
//   const searchParams = useSearchParams();
//   const router = useRouter();

//   const queryValue = searchParams.get(name);
//   let value = multiple ? queryValue?.split(",").filter(Boolean)??[] : queryValue;

//   const params = new URLSearchParams(searchParams.toString());

//   function setValue(newValue: any, additionalParams?: Record<string, any>) {
//     params.set(name, newValue);
//     if (additionalParams) {
//       Object.entries(additionalParams).forEach(([key, val]) => {
//         params.set(key, String(val));
//       });
//     }
//     const newQueryString = params.toString();
//     // NProgress.start();
//     router.push(`products?${newQueryString}`);
//   }

//   return [value as T, setValue] as const;
// }