// app/api/save-video/route.js

import clientPromise from "utils/mongo-client";
export async function POST(req:Request) {
  try {
    const data = await req.json();
    console.log(data)
    if (!data.course_id || !data.module_id || !data.video_url) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("ssei");
    const collection = db.collection("videos");

    // Save to MongoDB
    const result = await collection.insertOne({
      course_id: data.course_id,
      module_id: data.module_id,
      video_url: data.video_url,
      created_at: new Date(),
    });

    return new Response(
      JSON.stringify({ success: true, insertedId: result.insertedId }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Error saving video:", error);
    return new Response(JSON.stringify({ error: "Server error" }), {
      status: 500,
    });
  }
}
