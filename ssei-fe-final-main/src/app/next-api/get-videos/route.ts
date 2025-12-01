// // app/api/videos/route.js

// import clientPromise from "utils/mongo-client";
// interface IQuery {
//     course_id?: string
//     module_id?: string
// }
// export async function GET(req:Request) {
//   try {
//     const { searchParams } = new URL(req.url);
//     const course_id = searchParams.get("course_id");
//     const module_id = searchParams.get("module_id");
//     const query:IQuery = {};
//     if (course_id) query.course_id = course_id;
//     if (module_id) query.module_id = module_id;
//     const client = await clientPromise;
//     const db = client.db("ssei");
//     const collection = db.collection("videos");
//     const videos = await collection
//       .find(query)
//       .sort({ created_at: -1 })
//       .toArray();
//     return new Response(JSON.stringify({ success: true, videos }), {
//       status: 200,
//     });
//   } catch (error) {
//     console.error("Error fetching videos:", error);
//     return new Response(JSON.stringify({ error: "Error while fetching" }), {
//       status: 500,
//     });
//   }
// }

// import clientPromise from "utils/mongo-client";
import signUrl from "./sign-url";
import { adminApi } from "api";

// const cloudfrontDistributionDomain = process.env.CLOUDFRONT_DOMAIN;
// const keyPairId = process.env.CLOUDFRONT_KEY_PAIR_ID;
// const privateKey = process.env.CLOUDFRONT_PRIVATE_KEY;
// interface IQuery {
//     course_id?: string
//     module_id?: string
// }
export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        // const course_id = searchParams.get("course_id");
        const module_id = searchParams.get("module_id");
        const {data} = await adminApi.get(`/modules?filters[module_id][$eq]=${module_id}`)
        const video =data.data[0]
        video.hls_url = signUrl(video.hls_url)
        return new Response(JSON.stringify({ success: true,videos:video }), {
            status: 200,
        });
    } catch (error) {
        console.error("Error fetching videos:", error);
        return new Response(JSON.stringify({ error: "Server error" }), {
            status: 500,
        });
    }
}
