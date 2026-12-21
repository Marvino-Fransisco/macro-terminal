import { Logo } from "@/components/shared/logo";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-10">
      <div className="mb-5 [&_img]:size-24">
        <Logo />
      </div>
      {children}
    </div>
  );
}
