// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import { retrieveDataByID, retrieveProducts } from "../../utlis/db/servicefirebase";
import type { NextApiRequest, NextApiResponse } from "next";

type Data = { 
    status: boolean;
    status_code: number;
    data: any;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  if (req.query.product![1]) {
    const data = await retrieveDataByID("produk", req.query.product![1]);
    res.status(200).json({ status: true, status_code: 200, data });
    return;
  } else {
    const data = await retrieveProducts("produk");
    res.status(200).json({ status: true, status_code: 200, data });
  };
}
