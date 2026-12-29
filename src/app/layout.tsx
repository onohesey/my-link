import type { Metadata } from "next";
import { Archivo_Black, Noto_Sans_KR, Silkscreen } from "next/font/google";
import "./globals.css";

const archivoBlack = Archivo_Black({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

const silkscreen = Silkscreen({
  variable: "--font-pixel",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

export const metadata: Metadata = {
  title: "이현서 | 마이링크",
  description: "문제를 코드로 해결하고, 사용자에게 닿는 서비스를 만드는 개발자입니다.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${archivoBlack.variable} ${silkscreen.variable} ${notoSansKr.variable} h-full`}
    >
      <body className="min-h-full flex flex-col selection:bg-[#f68d1f] selection:text-white">
        {children}
      </body>
    </html>
  );
}
