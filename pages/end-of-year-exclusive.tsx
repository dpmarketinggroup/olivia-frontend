import Head from "next/head";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "next-i18next";
import { MapFooter } from "@components/common";
import SpecialOffer from "@components/common/SpecialOffer";
import OfferSwiper from "@components/swiper/OfferSwiper";

const EndOfYearExclusive = () => {
  const { t: translate } = useTranslation("home");

  return (
    <>
      <Head>
        <title>{`${translate("offer-heading")} | Olivia Residence`}</title>
      </Head>
      <div className="mt-[115px]">
        <SpecialOffer />
        <OfferSwiper />
      </div>
      <MapFooter />
    </>
  );
};

interface StaticProps {
  locale: string;
}

export async function getStaticProps({ locale }: StaticProps) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["home"])),
    },
  };
}

export default EndOfYearExclusive;
