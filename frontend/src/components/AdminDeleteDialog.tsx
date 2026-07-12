import { createSignal, type Component, type JSXElement } from "solid-js";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

interface AdminDeleteDialogProps {
  title?: string;
  itemName?: string;
  description?: string;
  triggerLabel?: JSXElement | string | Component;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => Promise<void> | void;
  disabled?: boolean;
}

export default function AdminDeleteDialog(props: AdminDeleteDialogProps) {
  const [open, setOpen] = createSignal(false);
  const [loading, setLoading] = createSignal(false);

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await props.onConfirm();
      setOpen(false);
    } finally {
      setLoading(false);
    }
  };

  const renderTriggerLabel = () => {
    if (typeof props.triggerLabel === "string") {
      return props.triggerLabel;
    }

    if (typeof props.triggerLabel === "function") {
      const TriggerLabel = props.triggerLabel as Component;
      return <TriggerLabel />;
    }

    return props.triggerLabel ?? "Xóa";
  };

  return (
    <Dialog open={open()} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button
          variant="destructive"
          disabled={props.disabled}
        >
          {renderTriggerLabel()}
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>{props.title ?? "Xác nhận xóa"}</DialogTitle>
          <DialogDescription>
            {props.description ??
              `Bạn có chắc chắn muốn xóa ${props.itemName ?? "mục này"}? Hành động này không thể hoàn tác.`}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter class="sm:justify-end">
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
            disabled={loading()}
          >
            {props.cancelLabel ?? "Hủy"}
          </Button>
          <Button
            variant="destructive"
            onClick={handleConfirm}
            disabled={loading()}
          >
            {loading() ? "Đang xóa..." : props.confirmLabel ?? "Xóa"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
