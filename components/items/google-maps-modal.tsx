"use client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { usePharmacyContext } from "@/contexts/pharmacy-item-context";
import CustomElement from "../base/custom-element";
import MapDetail from "./map-detail";

export default function GoogleMapsModal() {
  const { item: pharmacyItem, setItem } = usePharmacyContext();
  if (!pharmacyItem) return null;

  return (
    <Dialog
      open={!!pharmacyItem}
      onOpenChange={(open) => {
        if (!open) setItem(null);
      }}
    >
      <DialogContent className="w-[95vw] max-w-4xl!">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {pharmacyItem.pharmacyName}{" "}
            <CustomElement as="span" className="text-xs">
              {pharmacyItem.phone}
            </CustomElement>
          </DialogTitle>
        </DialogHeader>

        <MapDetail item={pharmacyItem} />
      </DialogContent>
    </Dialog>
  );
}
