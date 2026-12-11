import axios from "axios";
import useSWR from "swr";
import type { Response } from "@components/filter/BuildingFilter/BuildingFilter";
import { STRAPI_PROXY } from "../api";
import { getSpecialOffer, useOfferActive } from "../specialOffer";

const ROOMS: Record<string, number> = {
  "jedno-izbový": 1,
  "jeden a pol-izbový": 1.5,
  "dvoj-izbový": 2,
  "dva a pol-izbový": 2.5,
  "troj-izbový": 3,
  "štvor-izbový": 4,
  "štyri a pol-izbový": 4.5,
};

const APARTMENTS_URL = `${STRAPI_PROXY}/byts?pagination[pageSize]=200&populate=*`;

const fetcher = (url: string): Promise<Response[]> =>
  axios.get(url).then((res) => res.data.data);

/** Zvýhodnené apartmány zo Strapi od najlacnejšieho, predané na konci – spoločné pre tabuľku aj carousel. */
export function useSpecialOffers() {
  const active = useOfferActive();
  const { data, error } = useSWR(APARTMENTS_URL, fetcher);

  const apartments = (data ?? [])
    .flatMap(({ id, attributes }) => {
      const offer = getSpecialOffer(attributes, { includeSold: true });
      if (!offer) return [];

      return {
        id,
        offer,
        apartmentNumber: attributes.cislo_bytu,
        floor: attributes.poschodie,
        numberOfRooms: ROOMS[attributes.pocet_izieb],
        totalArea: attributes.celkova_rozloha,
        additionalRoom: Number(
          ((attributes.balkon_rozloha ?? 0) + (attributes.terasa_rozloha ?? 0)).toFixed(2)
        ),
        hasBalcony: (attributes.balkon_rozloha ?? 0) > 0,
        hasTerrace: (attributes.terasa_rozloha ?? 0) > 0,
        availability: attributes.dostupnost,
        sold: attributes.dostupnost === "predaný",
        img: attributes.primarna_foto.data.attributes.url,
      };
    })
    .sort((a, b) => Number(a.sold) - Number(b.sold) || a.offer.discountedPrice - b.offer.discountedPrice);

  return { active, apartments, error, isLoading: !data && !error };
}
