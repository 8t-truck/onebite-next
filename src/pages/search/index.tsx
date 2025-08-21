import SearchableLayout from '@/components/searchable-layout';
import { useRouter } from 'next/router';
import { ReactNode, useEffect, useState } from 'react';
import BookItem from '@/components/book-item';
import fetchBooks from '@/lib/fetch-books';
import { BookData } from '@/types';
import Head from 'next/head';

// export const getStaticProps = async (context : GetStaticPropsContext) => {
//     const q = context.query.q;//ssg는 query를 사용하지 못함 이유는 알아서 생각해보시고
//     const books = await fetchBooks(q as string);//string 단언(value값에는 :  string안씀)
//     return {
//         props: {
//             books,
//         }
//     }
// }

export default function SearchIndex(
    // {books}:InferGetServerSidePropsType<typeof getServerSideProps>
) {
    const [books, setBooks] = useState<BookData[]>([]);

    const router = useRouter();
    const q = router.query.q;

    const fetchSearchResult = async () => {
        const data = await fetchBooks(q as string);
        setBooks(data);
    };

    useEffect(() => {
        if (q) {
            fetchSearchResult();
        }
    }, [q]);

    return (
        <div>
            <Head>
                <title>한입북스 -검색결과</title>
                <meta property="og:image" content="/thumnail.png" />
                {/* //썸네일 이라는데 모르겠음 */}
                <meta property="og:title" content="한입북스 -검색결과" />
                <meta
                    property="og:description"
                    content="한입북스에 등록된 도서들을 만나보세요"
                />
            </Head>
            {books.map((book) => (
                <BookItem key={book.id} {...book} />
            ))}
        </div>
    )
}

SearchIndex.getLayout = (page: ReactNode) => {
    return <SearchableLayout>{page}</SearchableLayout>;
};
