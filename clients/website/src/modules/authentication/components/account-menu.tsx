import { Button } from "bokman-ui/button";
import { getViewer } from "../api/get-viewer";
import { logOut } from "../api/actions";

export async function AccountMenu() {
  const viewer = await getViewer();

  if (!viewer) {
    return <span className="text-sm text-muted-foreground">No account needed on this machine</span>;
  }

  return (
    <form action={logOut} className="flex min-w-0 items-center gap-3">
      <span className="hidden max-w-56 truncate text-sm text-muted-foreground sm:inline">{viewer.email}</span>
      <Button type="submit" variant="outline">
        Log out
      </Button>
    </form>
  );
}
