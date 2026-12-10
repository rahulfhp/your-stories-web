import { bodyFontCss } from "../fonts";

export default function WebsiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{bodyFontCss}</style>
      {children}
    </>
  );
}
