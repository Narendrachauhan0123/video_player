// pages/api/payment-methods.ts

import type { NextApiRequest, NextApiResponse } from "next";
import axios from "axios";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const response = await axios.get("https://mocki.io/v1/your-endpoint");
    res.status(200).json(response.data);
  } catch (error:unknown) {
    console.log(error)
    res.status(500).json({ error: "Failed to fetch payment methods" });
  }
}
