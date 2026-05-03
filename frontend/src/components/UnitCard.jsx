import { Link } from "react-router-dom";
import { Lock, BedDouble, Maximize2, Building2 } from "lucide-react";
import { buildWaUrl, unitInquiryText } from "@/lib/whatsapp";

export default function UnitCard({ unit, whatsapp }) {
  const booked = unit.is_booked;
  return (
    <article
      data-testid={`unit-card-${unit.slug}`}
      className="group relative flex flex-col bg-card border border-foreground/10 hover:border-gold/60 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_80px_-30px_rgba(201,168,76,0.35)]"
    >
      {/* Photo */}
      <Link to={`/unit/${unit.slug}`} className="relative block overflow-hidden">
        <div className="aspect-[4/3] w-full overflow-hidden bg-muted">
          <img
            src={unit.image}
            alt={unit.name}
            className="w-full h-full object-cover photo-mono group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
        </div>

        {/* Badge */}
        {booked ? (
          <span className="absolute top-4 left-4 small-caps bg-ink text-white px-3 py-1.5">SUDAH DI BOOK</span>
        ) : (
          <span className="absolute top-4 left-4 small-caps bg-gold text-ink px-3 py-1.5">TERSEDIA</span>
        )}

        {/* Booked overlay */}
        {booked && (
          <div className="absolute inset-0 bg-ink/60 flex items-center justify-center">
            <div className="flex flex-col items-center gap-2 text-white">
              <Lock className="h-8 w-8 text-gold" strokeWidth={1.2} />
              <p className="small-caps text-gold">Tidak Tersedia</p>
            </div>
          </div>
        )}
      </Link>

      {/* Body */}
      <div className="flex flex-col gap-4 p-6 pt-5 flex-1">
        <Link to={`/unit/${unit.slug}`} className="block">
          <h3 className="font-serif text-2xl leading-tight hover:text-gold transition-colors">
            {unit.name}
          </h3>
        </Link>

        <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-foreground/70 text-sm">
          <li className="inline-flex items-center gap-1.5"><BedDouble className="h-4 w-4 text-gold" strokeWidth={1.4} /> {unit.type}</li>
          <li className="inline-flex items-center gap-1.5"><Maximize2 className="h-4 w-4 text-gold" strokeWidth={1.4} /> {unit.sqm} m²</li>
          <li className="inline-flex items-center gap-1.5"><Building2 className="h-4 w-4 text-gold" strokeWidth={1.4} /> Lantai {unit.floor}</li>
        </ul>

        <p className="font-serif text-2xl text-gold">
          {unit.price_label} <span className="text-sm text-foreground/50 font-sans">/ bulan</span>
        </p>

        <p className="text-sm text-foreground/60 line-clamp-2">{unit.short_desc}</p>

        <div className="mt-auto pt-2">
          {booked ? (
            <button
              data-testid={`unit-cta-disabled-${unit.slug}`}
              disabled
              className="w-full small-caps bg-foreground/10 text-foreground/40 px-4 py-3 cursor-not-allowed"
            >
              Unit Tidak Tersedia
            </button>
          ) : (
            <a
              data-testid={`unit-cta-wa-${unit.slug}`}
              href={buildWaUrl(whatsapp, unitInquiryText(unit.name))}
              target="_blank"
              rel="noreferrer"
              className="block text-center w-full small-caps bg-foreground text-background px-4 py-3 hover:bg-gold hover:text-ink transition-colors"
            >
              Book Sekarang via WhatsApp
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
