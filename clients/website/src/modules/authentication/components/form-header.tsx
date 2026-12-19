type FormHeaderProps = { children: React.ReactNode };

export function FormHeader({ children }: FormHeaderProps) {
  return <div className="flex flex-col gap-2 text-center">{children}</div>;
}
