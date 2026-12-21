import { Card } from "bokman-ui/card";

type MainWrapperProps = { children: React.ReactNode };

export function MainWrapper({ children }: MainWrapperProps) {
  return (
    <main className="w-full max-w-md">
      <Card className="flex flex-col gap-7 p-6 text-left shadow-sm sm:p-9">{children}</Card>
    </main>
  );
}
