import { GetStaticPropsContext, InferGetStaticPropsType } from "next";
import style from "./[id].module.css";
import fetchBookInfo from "@/lib/fetch-book-info";
import { useRouter } from "next/router";
import Head from "next/head";

export const getStaticPaths = () => {
  return {
    paths: [//url parameter에 대응하는 params를 작성하고 무조건 "문자열" 형태를 집어넣아야함.
      { params: { id: "1" } },
      { params: { id: "2" } },
      { params: { id: "3" } },
      //사전렌더링을 진행할 페이지들....
    ],
    fallback: true,
    //대비책(3가지,1. false 2. blocking 3. true)
    //false: 404 not found
    //blocking: ssr방식
    //true: ssr방식 + 데이터가 없는 풀백 상태의 페이지부터 반환 데이터는 후속
  }
}

export const getStaticProps = async (
  //동적인 경로를 갖는 페이지에 ssg를 적용하는 방법들..
  context: GetStaticPropsContext
) => {
  const bookId = Number(context.params!.id);//!는 파라미터가 undifine이 아니다 라는 것
  const bookInfo = await fetchBookInfo(bookId as number);

  if (!bookInfo) {
    return {
      notFound: true,
    };
  }//북페이지에 존재하지 않다면 404notfound 페이지...

  return {
    props: {
      bookInfo,
    },
  };
};
export default function Page(
  { bookInfo }: InferGetStaticPropsType<typeof getStaticProps>) {
  const router = useRouter();

  if (router.isFallback) {
    return (
    <>
      <Head>
        <title>한입북스</title>
        <meta property="og:image" content="/thumnail.png" />
        {/* //썸네일 이라는데 모르겠음 */}
        <meta property="og:title" content="한입북스" />
        <meta
          property="og:description"
          content="한입북스에 등록된 도서들을 만나보세요"
        />
      </Head>
      <div>로딩중입니다</div>
    </>
    )
  }
  if (!bookInfo) {
    return "문제발생했다야 다시 싸게싸게 하자잉이이잉"
  };//진짜 문제가 발생했는지 구분이 필요함(로딩/에러)


  const {
    //id,
    title,
    subTitle,
    description,
    author,
    publisher,
    coverImgUrl,
  } = bookInfo;

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta property="og:image" content={coverImgUrl} />
        {/* //썸네일 이라는데 모르겠음 */}
        <meta property="og:title" content={title} />
        <meta
          property="og:description"
          content={description}
        />
      </Head>
      <div className={style.container}>
        <div
          className={style.cover_img_container}
          style={{ backgroundImage: `url('${coverImgUrl}')` }}
        >
          <img src={coverImgUrl} />
        </div>
        <div className={style.title}>{title}</div>
        <div className={style.subTitle}>{subTitle}</div>
        <div className={style.author}>
          {author} | {publisher}
        </div>
        <div className={style.description}>{description}</div>
      </div>
    </>
  );
}
