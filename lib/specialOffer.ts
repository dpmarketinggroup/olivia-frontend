import { useEffect, useState } from "react";

/**
 * End of Year Exclusive 2026 (1. – 31. 12. 2026).
 * Ceny sa spravujú v Strapi: `cena` je pôvodná cena, `zlavnena_cena` cena po zľave.
 * Apartmán je v akcii, keď má vyplnené obe a zľavnená cena je nižšia.
 */
export interface SpecialOffer {
    originalPrice: number;
    discountedPrice: number;
    discountPercent: number;
}

interface OfferAttributes {
    /** Strapi vracia biginteger ako string. */
    cena?: string | number | null;
    zlavnena_cena?: number | null;
    dostupnost?: string;
}

/** Po tomto okamihu sa akciové ceny na webe prestanú zobrazovať. */
const OFFER_END = new Date("2027-01-01T00:00:00+01:00");

export function isOfferActive() {
    return new Date() < OFFER_END;
}

/**
 * Akciová cena apartmánu; ponuka po skončení platnosti ju nemá.
 * Predané apartmány ju majú len s `includeSold` – tabuľky a carousel ich ukážu ako predané,
 * detail apartmánu akciovú cenu predaného bytu neponúka.
 */
export function getSpecialOffer(
    { cena, zlavnena_cena, dostupnost }: OfferAttributes,
    { includeSold = false }: { includeSold?: boolean } = {}
): SpecialOffer | undefined {
    const originalPrice = Number(cena);
    const discountedPrice = Number(zlavnena_cena);

    if (!isOfferActive() || (dostupnost === "predaný" && !includeSold)) return undefined;
    if (!(discountedPrice > 0 && discountedPrice < originalPrice)) return undefined;

    return {
        originalPrice,
        discountedPrice,
        discountPercent: Math.round((1 - discountedPrice / originalPrice) * 100),
    };
}

/** Pre staticky generovaný obsah – platnosť sa overí až v prehliadači, nie pri builde. */
export function useOfferActive() {
    const [active, setActive] = useState(true);
    useEffect(() => setActive(isOfferActive()), []);
    return active;
}

export function formatPrice(price: number) {
    return `${price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0")}\u00a0€`;
}
