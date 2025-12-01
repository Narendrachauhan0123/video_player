import { adminApi } from "api"
import { StoryData } from "app/about-us/interface"

export async function getAboutPage() {
    try {
        const dt= await adminApi.get<{data:StoryData}>('/about', {
            params: {
                'populate': '*'
            }
        })
        const data = dt?.data?.data
        return data
    } catch (e) {
        console.log(e)
        return null
    }
}