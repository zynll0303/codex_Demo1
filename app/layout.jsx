import "./globals.css";

export const metadata = {
  title: "沐爪宠物洗护店",
  description: "宠物洗护、美容造型、专项护理预约单页网站",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
