import { Button } from "bokman-ui/button";
import { Checkbox } from "bokman-ui/checkbox";
import { Input } from "bokman-ui/input";
import { Label } from "bokman-ui/label";
import { Field, saveNewsPreferences, type Profile } from "@/modules/workspace";

type PreferencesFormProps = { sources: string[]; profile: Profile; back: string };

export function PreferencesForm({ sources, profile, back }: PreferencesFormProps) {
  return (
    <details className="border p-4">
      <summary className="cursor-pointer font-medium">Choose your news</summary>
      <form action={saveNewsPreferences} className="mt-4 flex flex-col gap-4">
        <Input type="hidden" name="back" value={back} readOnly />
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-sm font-medium">Sources to show</legend>
          {sources.map((source) => (
            <div key={source} className="flex items-center gap-2">
              <Input type="hidden" name="source" value={source} readOnly />
              <Checkbox
                id={`source-${source}`}
                name="shown"
                value={source}
                defaultChecked={!profile.hiddenSources.includes(source)}
              />
              <Label htmlFor={`source-${source}`}>{source}</Label>
            </div>
          ))}
        </fieldset>
        <Field id="news-followed" label="Topics to follow, separated by commas">
          <Input
            id="news-followed"
            name="followed"
            defaultValue={profile.followedKeywords.join(", ")}
            placeholder="inflation, rate cut, tariffs"
          />
        </Field>
        <Field id="news-muted" label="Words to hide, separated by commas">
          <Input id="news-muted" name="muted" defaultValue={profile.mutedKeywords.join(", ")} placeholder="speech" />
        </Field>
        <div>
          <Button type="submit" size="xl">
            Save
          </Button>
        </div>
      </form>
    </details>
  );
}
