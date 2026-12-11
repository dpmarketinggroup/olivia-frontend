import Link from "next/link";
import { Poppins } from "next/font/google";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import { A11y, Navigation } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { LeftArrow, RightArrow } from "@components/icons";
import OfferIntro from "@components/common/SpecialOffer/OfferIntro";
import { useSpecialOffers } from "../../../lib/hooks/useSpecialOffers";
import { formatPrice } from "../../../lib/specialOffer";
import FloorPlanImage from "./FloorPlanImage";

import "swiper/css";
import "swiper/css/a11y";

const poppins = Poppins({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const NAV_BUTTON =
  "w-[40px] h-[40px] sm:w-[48px] sm:h-[48px] flex items-center justify-center border border-[#E0CFA2] hover:bg-[#E0CFA2]/20 disabled:opacity-30 [&.swiper-button-lock]:hidden";

interface OfferSwiperProps {
  className?: string;
  /** namiesto nadpisu zobrazí celý úvodný text ponuky */
  showIntro?: boolean;
}

const OfferSwiper = ({ className = "", showIntro = false }: OfferSwiperProps) => {
  const { t: translate } = useTranslation("home");
  const { locale } = useRouter();
  const { active, apartments } = useSpecialOffers();

  if (!active || apartments.length === 0) return null;

  const formatNumber = (value: string) =>
    locale === "sk" ? value.replace(".", ",") : value;

  return (
    <div className={`bg-primary px-4 xl:px-0 pb-[20px] sm:pb-[28px] ${showIntro ? "pt-[50px] xl:pt-[70px]" : "pt-[20px] sm:pt-[28px]"} ${className}`}>
      <div className={"w-full max-w-[1200px] mx-auto"}>
        <div className={`flex justify-between gap-4 mb-[14px] sm:mb-[20px] ${showIntro ? "flex-col sm:flex-row sm:items-end" : "items-center"}`}>
          {showIntro ? (
            <OfferIntro />
          ) : (
            <h2 className={`${poppins.className} text-[#E0CFA2] font-semibold text-[20px] leading-[28px] sm:text-[32px] sm:leading-[40px] xl:text-[36px]`}>
              {translate("offer-heading")}
            </h2>
          )}
          <div className={`flex gap-[8px] shrink-0 ${showIntro ? "self-end" : ""}`}>
            <button type="button" className={`offer-prev ${NAV_BUTTON}`}>
              <LeftArrow className="w-[20px] h-[20px]" stroke="#E0CFA2" />
            </button>
            <button type="button" className={`offer-next ${NAV_BUTTON}`}>
              <RightArrow className="w-[20px] h-[20px]" stroke="#E0CFA2" />
            </button>
          </div>
        </div>

        <Swiper
          className={poppins.className}
          modules={[Navigation, A11y]}
          navigation={{ prevEl: ".offer-prev", nextEl: ".offer-next" }}
          a11y={{
            prevSlideMessage: translate("offer-prev") ?? "",
            nextSlideMessage: translate("offer-next") ?? "",
          }}
          slidesPerView={"auto"}
          spaceBetween={24}
        >
          {apartments.map(({ id, apartmentNumber, numberOfRooms, totalArea, additionalRoom, hasBalcony, hasTerrace, floor, img, offer, sold }) => (
            <SwiperSlide key={id} className={"!h-auto !w-full sm:!w-[588px]"}>
              <Link
                href={`/apartman/${id}`}
                className={`group h-full flex flex-col text-[#0E3F3B] p-[14px] sm:px-[28px] sm:py-[20px] ${sold ? "bg-[#E6E6E6]" : "bg-[#F5F0E8]"}`}
              >
                <h3 className={"text-[24px] leading-[30px] sm:text-[30px] sm:leading-[36px]"}>
                  {translate("offer-apartment", { number: apartmentNumber })}
                </h3>
                <p className={"text-green2 font-medium text-[13px] sm:text-[15px] leading-[20px] mt-[2px]"}>
                  {[
                    translate("offer-rooms", { rooms: formatNumber(String(numberOfRooms)) }),
                    // rovnaký súčet ako „Výmera apartmánu + Balkon“ na detaile apartmánu
                    additionalRoom > 0
                      ? `${formatNumber(totalArea.toFixed(2))} m² (${translate(
                          hasBalcony && hasTerrace ? "offer-area-with-both" : hasTerrace ? "offer-area-with-terrace" : "offer-area-with-balcony",
                          { area: formatNumber((totalArea + additionalRoom).toFixed(2)) }
                        )})`
                      : `${formatNumber(totalArea.toFixed(2))} m²`,
                    translate("offer-floor", { floor }),
                  ].map((part, index, parts) => (
                    // zalamuje sa len za bodkou medzi údajmi, nie uprostred údaja
                    <span key={index}>
                      <span className={"whitespace-nowrap"}>
                        {part}
                        {index < parts.length - 1 && " ·"}
                      </span>
                      {index < parts.length - 1 && " "}
                    </span>
                  ))}
                </p>

                <div className={"bg-[#FEFDFA] border border-[#E4DDCC] mt-[10px] sm:mt-[14px] px-[12px] py-[8px]"}>
                  <p className={"text-green2 font-medium text-[12px] leading-[18px]"}>
                    {translate("offer-floor-plan")}
                  </p>
                  <div className={"offer-plan relative"}>
                    <div className={`absolute inset-0 ${sold ? "grayscale opacity-40" : ""}`}>
                      <FloorPlanImage
                        src={img}
                        alt={`${translate("offer-floor-plan")} – ${translate("offer-apartment", { number: apartmentNumber })}`}
                      />
                    </div>
                    {sold && (
                      <div className={"absolute inset-0 flex items-center justify-center"}>
                        <span className={"bg-[#EE4C36] text-white font-semibold uppercase tracking-[2px] text-[22px] sm:text-[28px] leading-none px-[20px] py-[10px] -rotate-6 shadow-lg"}>
                          {translate("filter-sold")}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* na mobile je zvýhodnená cena v samostatnom riadku, aby zostala dostatočne veľká */}
                <dl className={`grid grid-cols-2 sm:grid-cols-[auto_auto_auto] text-white whitespace-nowrap mt-[10px] sm:mt-[14px] px-[14px] py-[10px] sm:py-[12px] ${sold ? "bg-[#8A8A8A]" : "bg-primary"}`}>
                  <div className={"sm:pr-[12px]"}>
                    <dt className={"font-medium text-[13px] leading-[20px]"}>{translate("offer-list-price")}</dt>
                    <dd className={"text-[18px] sm:text-[20px] leading-[28px] sm:leading-[36px]"}>
                      <del>{formatPrice(offer.originalPrice)}</del>
                    </dd>
                  </div>
                  <div className={"order-last sm:order-none col-span-2 sm:col-span-1 border-t sm:border-t-0 sm:border-x border-white/25 mt-[6px] pt-[6px] sm:mt-0 sm:pt-0 sm:px-[14px]"}>
                    <dt className={"font-medium text-[13px] leading-[20px]"}>{translate("offer-special-price")}</dt>
                    <dd className={"text-[#E0CFA2] font-semibold text-[28px] leading-[36px]"}>
                      {formatPrice(offer.discountedPrice)}
                    </dd>
                  </div>
                  <div className={"pl-[14px] border-l border-white/25 sm:border-l-0"}>
                    <dt className={"font-medium text-[13px] leading-[20px]"}>{translate("offer-savings")}</dt>
                    <dd className={"text-[#E0CFA2] font-semibold text-[20px] leading-[28px] sm:leading-[36px]"}>
                      {formatPrice(offer.originalPrice - offer.discountedPrice)}
                    </dd>
                  </div>
                </dl>

                <div className={"flex items-center justify-between gap-4 mt-auto pt-[10px] sm:pt-[14px]"}>
                  <p className={"font-medium text-[13px] sm:text-[15px] leading-[22px]"}>
                    {sold ? translate("offer-sold") : translate("offer-validity")}
                  </p>
                  <span aria-hidden className={"text-[22px] leading-[22px] transition-transform group-hover:translate-x-1"}>
                    →
                  </span>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default OfferSwiper;
