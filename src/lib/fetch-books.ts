import { BookData } from "@/types";

export default async function fetchBooks(q?:string) : Promise<BookData[]>{
    let url = `http://localhost:12345/book`
    
    if(q){
        url += `/search?q=${q}`;
    }
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error();
        }

        return await response.json();//조건문에 걸리지 않았다면
    } catch (err) {
        console.error(err);
        return [];
    }
}