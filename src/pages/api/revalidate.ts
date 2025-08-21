import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    try {
        await res.revalidate("/");
        return res.json({ revalidate: true });
    } catch (err) {
        res.status(500).send("Revalidation Failed")
    }
}
//api의 revaildate주소로 요청을 보내면 다시 인덱스 페이지가 재생성되어
//index새로고침 할때 새로운 페이지를 보여줌
