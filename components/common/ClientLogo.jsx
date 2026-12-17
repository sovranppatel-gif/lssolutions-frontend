import Image from "next/image";

export function ClientLogo({ client }) {
  return (
    <div className="group relative bg-white border border-navy/10 rounded-sm p-6 sm:p-7 flex flex-col justify-between min-h-[156px] transition-all duration-300 hover:border-gold/80 hover:shadow-[0_18px_36px_-22px_rgba(11,23,48,0.2)]">
      <span
        className="absolute top-0 left-0 w-0 h-[2px] bg-gold transition-all duration-500 group-hover:w-full"
        aria-hidden="true"
      />

      <div className="flex items-start justify-between gap-4">
        {client.logoPath ? (
          <div className="h-11 w-32 relative">
            <Image
              src={client.logoPath}
              alt={`${client.name} logo`}
              fill
              className="object-contain object-left"
            />
          </div>
        ) : (
          <div
            className="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-navy text-champagne font-display text-lg font-semibold tracking-wider border border-gold/30 group-hover:bg-gold group-hover:text-navy transition-colors duration-300"
            aria-hidden="true"
          >
            {client.shortCode}
          </div>
        )}

        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted/80 text-right">
          {client.location}
        </span>
      </div>

      <div className="mt-5">
        <h3 className="text-base font-semibold text-navy leading-snug group-hover:text-navy-light transition-colors">
          {client.name}
        </h3>
        <p className="mt-1 text-xs text-muted">{client.sector}</p>
      </div>
    </div>
  );
}
