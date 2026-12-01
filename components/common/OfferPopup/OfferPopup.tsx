import { useEffect, useState } from "react";
import { getImageProps } from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { Modal } from "@mantine/core";
import CloseIcon from "@components/icons/Close";
import { isOfferActive } from "../../../lib/specialOffer";

const OFFER_URL = "/end-of-year-exclusive";
const SEEN_KEY = "end-of-year-popup-seen";
const DELAY_MS = 5000;

/** Zámerne bez stránky ponuky, detailu apartmánu a stránok s formulárom, kde by popup rušil. */
const PAGES = ["/", "/ponuka-apartmanov", "/lokalita", "/o-projekte"];

/** Text je súčasťou obrázkov, preto musí byť celý aj v alternatívnom texte. */
const ALT =
  "End of Year Exclusive. 10 vybraných apartmánov. 10 % zvýhodnenie. Apartmány od 225 700 €, " +
  "cenové zvýhodnenie až 45 000 €. Kompletný štandard bývania, vrátane kuchynskej linky so " +
  "vstavanými spotrebičmi v cene. Prejsť ku koncoročnej ponuke. Platnosť ponuky do 31.12.2026. " +
  "Ponuka je podmienená podpisom rezervačnej zmluvy a úhradou rezervačného poplatku najneskôr do 31.12.2026.";

const OfferPopup = () => {
  const { pathname, locale } = useRouter();
  const [opened, setOpened] = useState(false);

  // obrázky sú len v slovenčine
  const allowed = locale === "sk" && PAGES.includes(pathname);

  useEffect(() => {
    if (!allowed || !isOfferActive() || sessionStorage.getItem(SEEN_KEY)) return;

    const timer = setTimeout(() => {
      sessionStorage.setItem(SEEN_KEY, "true");
      setOpened(true);
    }, DELAY_MS);

    return () => clearTimeout(timer);
  }, [allowed]);

  const close = () => setOpened(false);

  const { props: desktop } = getImageProps({
    src: "/img/popup-end-of-year-desktop.png",
    alt: ALT,
    width: 1280,
    height: 760,
    sizes: "(min-width: 1200px) 1100px, 92vw",
    quality: 90,
  });
  const { props: mobile } = getImageProps({
    src: "/img/popup-end-of-year-mobile.png",
    alt: ALT,
    width: 900,
    height: 1150,
    sizes: "92vw",
    quality: 90,
    loading: "eager",
  });

  return (
    <Modal
      opened={opened && allowed}
      onClose={close}
      centered
      size="auto"
      padding={0}
      zIndex={1000}
      overlayColor="#000"
      overlayOpacity={0.6}
      withCloseButton={false}
      styles={{ modal: { backgroundColor: "transparent" } }}
    >
      <div className="relative">
        <button
          type="button"
          onClick={close}
          aria-label="Zavrieť"
          className="absolute top-[8px] right-[8px] z-[1] w-[44px] h-[44px] flex items-center justify-center bg-[#0E3F3B] hover:bg-primary"
        >
          <CloseIcon />
        </button>
        <Link href={OFFER_URL} onClick={close} className="block">
          <picture>
            <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes={desktop.sizes} />
            <img
              {...mobile}
              alt={ALT}
              className="block h-auto aspect-[900/1150] w-[min(92vw,calc(85vh*0.7826))] md:aspect-[1280/760] md:w-[min(92vw,1100px,calc(85vh*1.6842))]"
            />
          </picture>
        </Link>
      </div>
    </Modal>
  );
};

export default OfferPopup;
