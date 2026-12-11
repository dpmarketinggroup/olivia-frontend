import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "next-i18next";
import OfferPrice from "@components/ui/OfferPrice";
import type { SpecialOffer } from "../../../lib/specialOffer";

export interface TableRowProps {
    id: number;
    apartmentNumber: string;
    floor: number;
    numberOfRooms: number;
    totalArea: number;
    availability: 'voľný' | 'rezervovaný' | 'predaný'
    price: string;
    additionalRoom: number,
    img: string;
    offer?: SpecialOffer;
}

const TableRow = ({ apartmentNumber, numberOfRooms, availability, price, totalArea, floor, additionalRoom, id, img, offer }: TableRowProps) => {
    function getColor() {
        switch (availability) {
            case "voľný":
                return 'bg-primary';
            case "predaný":
                return 'bg-[#EE4C36]';
            case "rezervovaný":
                return 'bg-[#E4B80B]'
        }
    }

    const { t: translate } = useTranslation('home');
    const sold = availability === 'predaný';

    function getRowStyle() {
        if (!offer) return 'w-full hover:bg-[#0E3F3B33]';
        const offerRow = 'flex-wrap xl:flex-nowrap -mx-4 pl-3 pr-4 mb-[4px] border-l-4';
        // predaný akciový apartmán: sivý riadok, aby bolo hneď vidieť, že už nie je v ponuke
        return sold
            ? `${offerRow} border-[#9A9A9A] bg-[#E6E6E6] hover:bg-[#DADADA] text-[#0E3F3B]/60`
            : `${offerRow} border-yellow bg-[#FFEFD1] hover:bg-[#FFE2AD]`;
    }
    const translateAvailability = (availability: string) => {
        if (availability === 'voľný')
            return translate("filter-available")
        else if (availability === 'rezervovaný')
            return translate("filter-reserved")
        return translate("filter-sold")
    }

    return (
        <Link href={`/apartman/${id}`}>
            <div className={`group cursor-pointer flex items-center justify-between py-[20px] xl:relative ${getRowStyle()}`}>
                <div className={'xl:w-[130px] font-bold text-[18px] leading-[28px]'}>
                    {apartmentNumber}
                </div>
                <div className={'xl:w-[130px]'}>
                    {floor}
                </div>
                <div className={'xl:w-[130px] xl:text-[32px] xl:leading-[38px] font-bold'}>
                    {numberOfRooms}
                </div>
                <div className={'xl:w-[130px] hidden xl:flex'}>
                    {totalArea}
                </div>
                <div className={'xl:w-[130px] hidden xl:flex'}>
                    {additionalRoom > 0 ? additionalRoom : (
                        <>
                            <span aria-hidden>–</span>
                            <span className={'sr-only'}>{translate("no-balcony-terrace")}</span>
                        </>
                    )}
                </div>
                <div className={'xl:w-[130px] hidden xl:flex'}>
                    {/* {price ? `${price} €` : '-'} */}
                    {offer ? <OfferPrice offer={offer} sold={sold} /> : price}
                </div>
                <div className={'xl:w-[130px]'}>
                    <div className={`${getColor()} w-min px-[10px] h-[30px] flex items-center justify-center font-medium text-white text-[14px] leading-[20px] ml-auto`}>
                        {translateAvailability(availability)}
                    </div>
                </div>
                {offer && <OfferPrice offer={offer} sold={sold} className={'w-full mt-[12px] xl:hidden'} />}
                <div className={`absolute w-[200px] h-[180px] hidden group-hover:flex items-center flex-col z-[3] top-[90%] left-[39%]`}>
                    <div style={{
                        width: 0,
                        height: 0,
                        borderStyle: 'solid',
                        borderWidth: '0 20px 15px 20px',
                        borderColor: 'transparent transparent #fff transparent'
                    }}></div>
                    <div className={'relative bg-white w-full max-w-[150px] h-[120px]'}>
                        <Image alt={apartmentNumber} fill className={'object-contain p-[6px]'} src={img} />
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default TableRow;
