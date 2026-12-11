import { useTranslation } from "next-i18next";
import { formatPrice, SpecialOffer } from "../../../lib/specialOffer";

interface OfferPriceProps {
    offer: SpecialOffer;
    className?: string;
    /** predaný apartmán: cena zošednutá, bez platnosti ponuky */
    sold?: boolean;
}

const OfferPrice = ({ offer, className = "", sold = false }: OfferPriceProps) => {
    const { t: translate } = useTranslation("home");

    return (
        <div className={`flex flex-col gap-[4px] ${sold ? "opacity-50 grayscale" : ""} ${className}`}>
            <div className={"flex items-center gap-[8px] whitespace-nowrap"}>
                <span className={"sr-only"}>{translate("offer-original-price")}</span>
                <del className={"font-normal text-[14px] leading-[20px] text-black/60"}>
                    {formatPrice(offer.originalPrice)}
                </del>
                <span className={"bg-yellow text-[#0E3F3B] font-bold text-[12px] leading-[20px] px-[6px]"}>
                    −{offer.discountPercent}&nbsp;%
                </span>
            </div>
            <span className={"sr-only"}>{translate("offer-discounted-price")}</span>
            <strong className={"text-primary font-bold text-[22px] leading-[26px] whitespace-nowrap"}>
                {formatPrice(offer.discountedPrice)}
            </strong>
            {!sold && (
                <span className={"text-[#0E3F3B] font-medium text-[13px] leading-[18px] whitespace-nowrap"}>
                    {translate("offer-price-valid-until")}
                </span>
            )}
        </div>
    );
};

export default OfferPrice;
