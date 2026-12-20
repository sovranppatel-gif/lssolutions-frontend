import Image from "next/image";

export function ClientLogo({ client }) {
  return (
    <div className="group relative bg-white border border-navy/10 rounded-sm p-5 sm:p-6 flex flex-col justify-between min-h-[210px] transition-all duration-300 hover:border-gold/80 hover:shadow-[0_18px_36px_-22px_rgba(11,23,48,0.2)]">
      <span
        className="absolute top-0 left-0 w-0 h-[2px] bg-gold transition-all duration-500 group-hover:w-full"
        aria-hidden="true"
      />

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-end">
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted/80 text-right">
            {client.location}
          </span>
        </div>

        {client.logoPath ? (
          <div className="relative h-24 w-full bg-white rounded-sm flex items-center justify-center p-2 transition-transform duration-300 group-hover:scale-[1.03]">
            <Image
              src={client.logoPath}
              alt={`${client.name} logo`}
              fill
              sizes="(max-width: 640px) 100vw, 240px"
              className="object-contain object-center"
            />
          </div>
        ) : (
          <div
            className="inline-flex items-center justify-center w-12 h-12 rounded-sm bg-navy text-champagne font-display text-lg font-semibold tracking-wider border border-gold/30 group-hover:bg-gold group-hover:text-navy transition-colors duration-300"
            aria-hidden="true"
          >
            {client.shortCode}
          </div>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-navy/10">
        <h3 className="text-sm sm:text-base font-semibold text-navy leading-snug group-hover:text-navy-light transition-colors">
          {client.name}
        </h3>
        <p className="mt-1 text-xs text-muted">{client.sector}</p>
      </div>
    </div>
  );
}
