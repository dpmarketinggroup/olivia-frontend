import { useTranslation } from "next-i18next";

interface OfferIntroProps {
  titleAs?: "h1" | "h2";
}

const OfferIntro = ({ titleAs: Title = "h2" }: OfferIntroProps) => {
  const { t: translate } = useTranslation("home");

  return (
    <div>
      <p className={"text-[#E0CFA2] font-medium text-[20px] leading-[28px] xl:text-[24px] xl:leading-[32px] mb-[12px]"}>
        {translate("offer-heading")}
      </p>
      <Title className={"text-white text-[32px] leading-[40px] xl:text-[56px] xl:leading-[64px] tracking-[-1px]"}>
        <span className={"block"}>{translate("offer-title-1")}</span>
        <span className={"block"}>{translate("offer-title-2")}</span>
      </Title>
      <p className={"text-[#E0CFA2] font-bold text-[18px] leading-7 xl:text-[20px] mt-[24px]"}>
        {translate("offer-valid-until")}
      </p>
      <p className={"text-white text-[16px] leading-[24px] mt-[8px] max-w-[720px]"}>
        {translate("offer-condition")}
      </p>
    </div>
  );
};

export default OfferIntro;
