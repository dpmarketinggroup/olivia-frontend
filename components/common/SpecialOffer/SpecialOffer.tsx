import Link from "next/link";
import { useTranslation } from "next-i18next";
import { Table } from "@components/table";
import OverButtonBigIcon from "@components/icons/OverButtonBig";
import { useSpecialOffers } from "../../../lib/hooks/useSpecialOffers";

const SpecialOffer = () => {
  const { t: translate } = useTranslation("home");
  const { active, apartments, error, isLoading } = useSpecialOffers();

  const price: string = translate("top-apartments-premium-properties-6");
  const rows = apartments.map((apartment) => ({ ...apartment, price }));

  const columns = [
    { label: translate("filter-apartment-num") },
    { label: translate("filter-floor") },
    { label: translate("filter-num-of-rooms") },
    { label: translate("filter-size"), desktopOnly: true },
    { label: translate("filter-balcony-terrace"), desktopOnly: true },
    { label: translate("filter-price"), desktopOnly: true },
    { label: translate("filter-availability"), className: "text-right" },
  ];

  return (
    <div>
      <div className={"bg-primary relative overflow-hidden"}>
        <div className={"hidden md:block absolute top-0 right-0"}>
          <OverButtonBigIcon height="259" width="259" />
        </div>
        <div className={"relative w-full max-w-[1200px] mx-auto px-4 xl:px-0 py-[50px] xl:py-[70px]"}>
          {active ? (
            <>
              <p className={"text-[#E0CFA2] font-medium text-[20px] leading-[28px] xl:text-[24px] xl:leading-[32px] mb-[12px]"}>
                {translate("offer-heading")}
              </p>
              <h1 className={"text-white text-[32px] leading-[40px] xl:text-[56px] xl:leading-[64px] tracking-[-1px]"}>
                <span className={"block"}>{translate("offer-title-1")}</span>
                <span className={"block"}>{translate("offer-title-2")}</span>
              </h1>
              <p className={"text-[#E0CFA2] font-bold text-[18px] leading-7 xl:text-[20px] mt-[24px]"}>
                {translate("offer-valid-until")}
              </p>
              <p className={"text-white text-[16px] leading-[24px] mt-[8px] max-w-[720px]"}>
                {translate("offer-condition")}
              </p>
            </>
          ) : (
            <>
              <h1 className={"text-white text-[36px] leading-[42px] xl:text-[56px] xl:leading-[64px] tracking-[-1px]"}>
                {translate("offer-heading")}
              </h1>
              <p className={"text-white text-[18px] leading-7 mt-[16px] max-w-[640px]"}>
                {translate("offer-ended")}
              </p>
            </>
          )}
          {!active && (
            <Link href={"/ponuka-apartmanov"} className={"inline-block mt-[24px] text-white underline underline-offset-4"}>
              {translate("filter-heading")}
            </Link>
          )}
        </div>
      </div>

      {active && (
        // spodný odstup necháva miesto pre náhľad pôdorysu pri poslednom riadku
        <div className={"bg-[#F5F5F5] px-4 xl:px-0 pt-[40px] xl:pt-[70px] pb-[60px] xl:pb-[180px]"}>
          {rows.length > 0 ? (<>
          <div className={"w-full max-w-[1200px] mx-auto flex justify-between gap-2 xl:gap-0 text-black/60 font-medium mb-[16px]"}>
            {columns.map(({ label, desktopOnly, className = "" }) => (
              <h2
                key={label}
                className={`text-[14px] leading-[20px] xl:text-[16px] xl:w-[130px] ${className} ${desktopOnly ? "hidden xl:block" : ""}`}
              >
                {label}
              </h2>
            ))}
          </div>
          <Table rows={rows} />
          </>) : (
            <p className={"w-full max-w-[1200px] mx-auto text-[18px] leading-7"}>
              {translate(error ? "offer-error" : isLoading ? "offer-loading" : "offer-empty")}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default SpecialOffer;
