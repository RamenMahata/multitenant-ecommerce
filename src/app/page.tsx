import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";

/**
 * Render a padded vertical layout showcasing various UI controls.
 *
 * Renders a container with vertical spacing that includes an elevated Button labeled "Click me",
 * an Input with a placeholder, a Progress bar set to 50, a Textarea with a placeholder, and a Checkbox.
 *
 * @returns A JSX element containing the composed UI controls arranged in a vertical stack
 */
export default function Home() {
  return (
    <div className="p-4">
    <div className="flex flex-col gap-y-4">
      <div>
        <Button variant={"elevated"}>Click me</Button>

      </div>
      <div>
        <Input placeholder="I am a input" />
      </div>
      <div>
        <Progress value={50} />
      </div>
      <div>
        <Textarea placeholder="I am a text area"></Textarea>
      </div>
      <div>
        <Checkbox />
      </div>
    </div>
    </div>
  );
}