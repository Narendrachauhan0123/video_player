import { getSignedUrl } from "@aws-sdk/cloudfront-signer";

import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import {addSeconds, getUnixTime} from 'date-fns'
// const cloudfrontDistributionDomain = "https://d20ijimwrppsjz.cloudfront.net";
const privateKey = await readFile(resolve('./key/courses.pem'), 'utf8');
const keyPairId = "K3YXZI83WGAB6";
export default function signUrl(url:string){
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
return  getSignedUrl({
  keyPairId,
  privateKey,
  policy: policyString,
});
}


