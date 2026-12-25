"use client";
import { useMobile } from "@comwit/ui";
import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetHeader,
  BottomSheetTitle,
} from "@/lib/components/ui/bottom-sheet";
import { Button } from "@/lib/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/lib/components/ui/dialog";
import { buyableSku, type PairSide } from "@/lib/pair";
import { Shot } from "./shot";

/** 짝에서 하나만 바꾸는 창. 휴대폰에서는 아래에서 올라온다. */
export function SwapPanel({
  title,
  side,
  onPick,
  onClose,
}: {
  title: string;
  side: PairSide | undefined;
  onPick(productId: string): void;
  onClose(): void;
}) {
  const { isMobile } = useMobile();
  const list = side && (
    <ul className="lr-swap">
      {side.choices.map((product) => (
        <li key={product.id}>
          <Button
            variant="plain"
            size="none"
            aria-pressed={product.id === side.product.id}
            onClick={() => onPick(product.id)}
          >
            <Shot
              image={product.images[0]}
              tone={product.detail.tone}
              className="lr-thumb"
            />
            <span>
              <b>{product.name}</b>
              <small>
                {[product.detail.texture, product.skus[0]?.options[0]?.value]
                  .filter(Boolean)
                  .join(" · ")}
              </small>
            </span>
            <span>{buyableSku(product)?.priceLabel}</span>
          </Button>
        </li>
      ))}
    </ul>
  );
  const change = (open: boolean) => {
    if (!open) onClose();
  };
  return isMobile ? (
    <BottomSheet open={Boolean(side)} onOpenChange={change}>
      <BottomSheetContent aria-describedby={undefined}>
        <BottomSheetHeader>
          <BottomSheetTitle>{title}</BottomSheetTitle>
        </BottomSheetHeader>
        <div className="min-h-0 overflow-y-auto px-5 pb-6">{list}</div>
      </BottomSheetContent>
    </BottomSheet>
  ) : (
    <Dialog open={Boolean(side)} onOpenChange={change}>
      <DialogContent aria-describedby={undefined}>
        <DialogTitle>{title}</DialogTitle>
        <div className="max-h-[70vh] overflow-y-auto">{list}</div>
      </DialogContent>
    </Dialog>
  );
}
