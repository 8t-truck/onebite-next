import GlobalLayout from "@/components/global-layout";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { NextPage } from "next";
import { ReactNode } from "react";

type NextPageWithLayout = NextPage & { //NextPage에 getLayout 속성을 추가
  getLayout?: (page: ReactNode) => ReactNode;
};//ts

export default function App({ Component, pageProps 
}: AppProps & { 
  Component: NextPageWithLayout; //ts
}) {
  const getLayout =
    Component.getLayout ?? ((page: ReactNode) => page); //getLayout이 없으면 기본적으로 페이지를 반환
//Component가 Home인 경우... getLayout은 <SearchableLayout>Home</SearchableLayout> 형태가 된다.
  return (
    <GlobalLayout>
      {getLayout(<Component {...pageProps} />)}
    </GlobalLayout>
  );
}