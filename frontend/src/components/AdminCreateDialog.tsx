import { createSignal, For, Show } from "solid-js";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { TextField, TextFieldInput, TextFieldLabel } from "./ui/text-field";

export interface AdminCreateField {
  name: string;
  label: string;
  type?: "text" | "email" | "password" | "number";
  placeholder?: string;
  required?: boolean;
}

interface AdminCreateDialogProps {
  title: string;
  fields: AdminCreateField[];
  onSubmit: (values: Record<string, string>) => Promise<void> | void;
}

export default function AdminCreateDialog(props: AdminCreateDialogProps) {
  const [open, setOpen] = createSignal(false);
  const [values, setValues] = createSignal<Record<string, string>>({});
  const [loading, setLoading] = createSignal(false);
  const [error, setError] = createSignal("");

  const updateField = (name: string, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: Event) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await props.onSubmit(values());
      setValues({});
      setOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Có lỗi xảy ra");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open()} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button>Tạo mới {props.title.toLowerCase()}</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{props.title}</DialogTitle>
          <DialogDescription>
            Tạo mới {props.title.toLowerCase()} vô danh sách{" "}
            {props.title.toLowerCase()}
          </DialogDescription>
        </DialogHeader>

        <form class="flex flex-col gap-4" onSubmit={handleSubmit}>
          <For each={props.fields}>
            {(field) => (
              <div class="flex flex-col gap-1.5">
                <TextField>
                  <TextFieldLabel for={field.name}>
                    {field.label}
                  </TextFieldLabel>
                  <TextFieldInput
                    id={field.name}
                    type={field.type ?? "text"}
                    required={field.required ?? true}
                    placeholder={field.placeholder}
                    value={values()[field.name] ?? ""}
                    onInput={(e) =>
                      updateField(field.name, e.currentTarget.value)
                    }
                  />
                </TextField>
              </div>
            )}
          </For>

          <Show when={error()}>
            <p class="text-sm text-destructive">{error()}</p>
          </Show>

          <Button type="submit" disabled={loading()}>
            {loading() ? "Đang tạo..." : "Tạo mới"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
