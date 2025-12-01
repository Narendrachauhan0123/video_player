import { getSiteInfo } from "api/exam"
import { useEffect, useState } from "react"
import { ISiteInfo, useAuthStore } from "./auth"

export default function useAuthCheck(){
    const [siteInfo,setSiteInfo] = useState<ISiteInfo>()
    const {token} = useAuthStore()
    console.log({token,siteInfo})
    useEffect(()=>{
        if(!token) return
        const timer = setInterval(async ()=>{
            if(!timer) clearInterval(timer)
            const siteInfo = await getSiteInfo(token!)
        console.log({siteInfo})
            setSiteInfo(siteInfo)
        },1000*30)
        return ()=>clearInterval(timer)
    },[token])
    return siteInfo
}