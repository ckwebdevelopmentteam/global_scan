"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import styles from "./inner-pages.module.css";

const rooms = [
  { src: "/images/reception.webp", title: "A warm welcome", alt: "The reception at Global Scans in Medimall, Malappuram" },
  { src: "/images/scanner-room.webp", title: "Inside the MRI room", alt: "The MRI scanner and scanning bed at Global Scans" },
  { src: "/images/lounge.webp", title: "Space to feel at ease", alt: "Patient seating in the Global Scans lounge" },
];

export function FacilityGallery() {
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const open = (index: number) => { setSelected(index); dialog.current?.showModal(); };
  const next = (direction: number) => setSelected((index) => (index + direction + rooms.length) % rooms.length);
  return (
    <>
      <div className={styles.gallery} aria-label="Explore the Global Scans facility">
        {rooms.map((room, index) => <button data-photo-tile key={room.src} className={styles.galleryItem} onClick={() => open(index)} aria-label={`View photo: ${room.title}`}><Image src={room.src} alt={room.alt} fill loading={index === 0 ? "eager" : "lazy"} sizes="(max-width: 700px) 100vw, 60vw" /><span className={styles.galleryLabel}>{room.title}<Expand size={20} aria-hidden="true" /></span></button>)}
      </div>
      <dialog ref={dialog} className={styles.lightbox} aria-label="Facility photo viewer" data-lenis-prevent onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }} onKeyDown={(e) => { if (e.key === "ArrowRight") next(1); if (e.key === "ArrowLeft") next(-1); }}>
        <button className={styles.lightboxClose} aria-label="Close photo viewer" onClick={() => dialog.current?.close()}><X size={19} /></button>
        <div className={styles.lightboxImage}><Image src={rooms[selected].src} alt={rooms[selected].alt} fill sizes="90vw" /></div>
        <div className={styles.lightboxBottom}><span aria-live="polite">{rooms[selected].title}</span><div className={styles.lightboxControls}><button onClick={() => next(-1)} aria-label="Previous photo"><ChevronLeft size={20} /></button><button onClick={() => next(1)} aria-label="Next photo"><ChevronRight size={20} /></button></div></div>
      </dialog>
    </>
  );
}
