"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import type { Map as LMap, LayerGroup } from "leaflet";
import { useLang } from "@/lib/i18n";
import { Speech } from "@/components/Grandma";


type OsmEl = { id: number; lat?: number; lon?: number; center?: { lat: number; lon: number }; tags?: Record<string, string> };
type Place = { id: number; name: string; kind: string; lat: number; lon: number; phone?: string; dist: number };

const MAROUA = { lat: 10.5913, lon: 14.3159 }; // position par défaut si la géolocalisation est refusée
const OVERPASS = "https://overpass-api.de/api/interpreter";

function km(a: { lat: number; lon: number }, b: { lat: number; lon: number }) {
  const R = 6371, r = Math.PI / 180;
  const dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Centres de santé issus d'OpenStreetMap (gratuit, couvre le Cameroun).
 *  Plus tard : compléter avec la liste officielle des formations sanitaires du ministère. */
async function fetchCenters(pos: { lat: number; lon: number }, radius = 15000): Promise<Place[]> {
  const q = `[out:json][timeout:25];(
    nwr["amenity"~"hospital|clinic|doctors"](around:${radius},${pos.lat},${pos.lon});
    nwr["healthcare"~"hospital|clinic|centre|midwife|birthing_centre"](around:${radius},${pos.lat},${pos.lon});
  );out center tags;`;
  const res = await fetch(OVERPASS, { method: "POST", body: "data=" + encodeURIComponent(q) });
  if (!res.ok) throw new Error("overpass " + res.status);
  const json = await res.json();
  const seen = new Set<number>();
  return (json.elements as OsmEl[])
    .map((e) => {
      const lat = e.lat ?? e.center?.lat, lon = e.lon ?? e.center?.lon;
      if (lat == null || lon == null || seen.has(e.id)) return null;
      seen.add(e.id);
      const tags = e.tags ?? {};
      return {
        id: e.id, lat, lon,
        name: tags.name ?? tags["name:fr"] ?? "Centre de santé",
        kind: tags.healthcare ?? tags.amenity ?? "",
        phone: tags.phone ?? tags["contact:phone"],
        dist: km(pos, { lat, lon }),
      } as Place;
    })
    .filter((p): p is Place => p !== null)
    .sort((a, b) => a.dist - b.dist);
}

export default function Centres() {
  const { t } = useLang();
  const mapDiv = useRef<HTMLDivElement>(null);
  const map = useRef<LMap | null>(null);
  const layer = useRef<LayerGroup | null>(null);
  const [places, setPlaces] = useState<Place[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "done">("idle");

  const load = async (pos: { lat: number; lon: number }) => {
    setStatus("loading");
    const L = (await import("leaflet")).default;
    if (!map.current && mapDiv.current) {
      map.current = L.map(mapDiv.current).setView([pos.lat, pos.lon], 13);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "© OpenStreetMap" }).addTo(map.current);
      layer.current = L.layerGroup().addTo(map.current);
    }
    map.current?.setView([pos.lat, pos.lon], 13);
    layer.current?.clearLayers();
    L.circleMarker([pos.lat, pos.lon], { radius: 9, color: "#c2417a", fillOpacity: 0.9 }).bindPopup("📍").addTo(layer.current!);
    try {
      const list = await fetchCenters(pos);
      list.forEach((p) =>
        L.circleMarker([p.lat, p.lon], { radius: 7, color: "#1f8f84", fillOpacity: 0.8 })
          .bindPopup(`<b>${p.name}</b><br>${p.dist.toFixed(1)} km`)
          .addTo(layer.current!)
      );
      setPlaces(list);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  const locate = () => {
    if (!navigator.geolocation) return load(MAROUA);
    navigator.geolocation.getCurrentPosition(
      (p) => load({ lat: p.coords.latitude, lon: p.coords.longitude }),
      () => load(MAROUA),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  useEffect(() => {
    load(MAROUA);
    return () => { map.current?.remove(); map.current = null; };
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t({ fr: "Centres de santé près de moi", en: "Health centres near me" })}</h1>
      <Speech mood="point" audioKey="bulle-centres">{t({ fr: "Regarde, voici les centres de santé autour de toi. Repère le plus proche avant le jour de l'accouchement.", en: "Look, here are the health centres around you. Find the closest one before the day of the birth." })}</Speech>
      <button onClick={locate} className="btn bg-mama-500 text-white">🎯 {t({ fr: "Utiliser ma position", en: "Use my location" })}</button>
      <div ref={mapDiv} className="h-[360px] w-full rounded-2xl border border-mama-100 z-0" />

      {status === "loading" && <p>{t({ fr: "Recherche des centres…", en: "Searching for centres…" })}</p>}
      {status === "error" && <p className="text-red-700">{t({ fr: "Impossible de charger les centres. Vérifie ta connexion et réessaie.", en: "Could not load centres. Check your connection and try again." })}</p>}
      {status === "done" && places.length === 0 && <p>{t({ fr: "Aucun centre trouvé dans un rayon de 15 km sur la carte.", en: "No centre found within 15 km on the map." })}</p>}

      <ul className="space-y-2">
        {places.slice(0, 30).map((p) => (
          <li key={p.id} className="card flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-semibold">{p.name}</p>
              <p className="text-sm text-gray-500">{p.kind} · {p.dist.toFixed(1)} km</p>
            </div>
            <div className="flex gap-2">
              {p.phone && <a href={`tel:${p.phone}`} className="btn bg-soin-50 text-soin-700">📞</a>}
              <a href={`https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lon}`} target="_blank" rel="noreferrer" className="btn bg-mama-50 text-mama-700">🧭 {t({ fr: "Itinéraire", en: "Directions" })}</a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
