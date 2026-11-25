"use client";

import React, { useMemo, useState } from "react";
import {
  GoogleMap,
  InfoWindowF,
  MarkerF,
  useJsApiLoader,
} from "@react-google-maps/api";
import { EnvValues } from "@/lib";
import { DutyPharmacyType, PharmacyType } from "@/types";

type MapDetailProps = {
  item: PharmacyType | DutyPharmacyType;
};

function MapDetail({ item }: MapDetailProps) {
  const { isLoaded, loadError } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: EnvValues.GoogleMapsApiKey,
  });

  const [isInfoOpen, setIsInfoOpen] = useState(true);

  const position = useMemo(
    () => ({
      lat: Number(item.latitude),
      lng: Number(item.longitude),
    }),
    [item.latitude, item.longitude],
  );

  if (loadError) {
    return <div>Harita yüklenirken hata oluştu.</div>;
  }

  if (!isLoaded) {
    return <div>Harita yükleniyor...</div>;
  }

  if (
    item.latitude == null ||
    item.longitude == null ||
    !Number.isFinite(position.lat) ||
    !Number.isFinite(position.lng)
  ) {
    return <div>Geçerli konum bilgisi bulunamadı.</div>;
  }

  return (
    <GoogleMap
      mapContainerStyle={{ width: "100%", height: "400px" }}
      center={position}
      zoom={15}
    >
      <MarkerF
        position={position}
        title={item.pharmacyName}
        onClick={() => setIsInfoOpen(true)}
      />

      {isInfoOpen && (
        <InfoWindowF
          position={position}
          options={{
            pixelOffset: new window.google.maps.Size(0, -40),
          }}
          onCloseClick={() => setIsInfoOpen(false)}
        >
          <div className="max-w-64 space-y-2 text-gray-900">
            <h3 className="text-base font-bold">{item.pharmacyName}</h3>
            <p>{item.address}</p>
            <p>{item.phone}</p>
          </div>
        </InfoWindowF>
      )}
    </GoogleMap>
  );
}

export default React.memo(MapDetail);
