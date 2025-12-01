import { getSignedUrl } from "@aws-sdk/cloudfront-signer";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import {addSeconds, getUnixTime} from 'date-fns'
const privateKey = await readFile(resolve('./key/courses.pem'), 'utf8');
const keyPairId = "K3YXZI83WGAB6";

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const url = searchParams.get("url");
        const policy = {
          Statement: [
            {
              Resource: url,
              Condition: {
                DateLessThan: {
                  "AWS:EpochTime": getUnixTime(addSeconds(new Date(), 50))
                },
              },
            },
          ],
        };
        const policyString = JSON.stringify(policy);
        const signed=  getSignedUrl({
          keyPairId,
          privateKey,
          policy: policyString,
        });
        return new Response(signed, {   status: 200})
    } catch (error:unknown) {
        // console.error("Error fetching videos:", error);
        return new Response(JSON.stringify({ error }), {
            status: 500,
            
        });
    }
}