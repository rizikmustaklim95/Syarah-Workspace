import {useScreenNavigation} from "@/common/Contexts/ScreenNavigationContext";
import {OdometerRange, useSellCarData} from "@/common/Contexts/SellCarDataContext";
import {useTranslation} from "@i18n";
import FlowStepTitle from "@/pages/sell-my-car/components/FlowStepTitle";
import FlowOption from "@/pages/sell-my-car/components/FlowOption";
import FlowOptionBody from "@/pages/sell-my-car/components/FlowOptionBody";
import {SELL_CAR_SCREENS} from "@/pages/sell-my-car/constants/screens";
import {useLang} from "@/common/Contexts/LanguageContext";
import {trackEvents} from "@/common/events/events";
import {getPlatformInfo} from "@/utils/GlobalJavascriptFunction";
import useBoolean from "@hooks/useBoolean";
import {useEffect} from "react";
import {Conditional} from "@componentsShared/Conditional/Conditional";
import {Then} from "@componentsShared/Conditional/Then";
import {Else} from "@componentsShared/Conditional/Else";
import FlowOptionLoading from "@/pages/sell-my-car/components/FlowOptionLoading";
import FlowScreenBodySpacing from "@/pages/sell-my-car/components/FlowScreenBodySpacing";


const CarOdometerScreen = () => {
    const {actions: navActions} = useScreenNavigation();
    const {state, actions} = useSellCarData();
    const {tShort} = useTranslation();
    const lang = useLang();
    const loading = useBoolean(true);

    useEffect(() => {
        setTimeout(() => {
            loading.setFalse()
        }, 300)
    }, []);
    const handleOdometerSelect = (range: OdometerRange) => {
        actions.selectOdometer(range);
        navActions.navigateToScreen(SELL_CAR_SCREENS.CAR_OWNERSHIP);
    }

    return (
        <>
            <div id="sell-car-odometer-screen" className="p-4 flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                    <FlowStepTitle>
                        {tShort("sell_trade_v2/choose_odometer", {ns: "web_sell_trade"})}
                    </FlowStepTitle>
                </div>
                    <Conditional condition={state?.isLoading || loading.value}>
                        <Then>
                            <FlowOptionLoading className={"md:h-[58px]"} length={6} gridClassName={"md:grid-cols-3"} />
                        </Then>
                        <Else>
                            <div id="sell-car-odometer-list" className="flex flex-col gap-3 md:grid md:grid-cols-3 md:gap-8">

                                {state?.odometerRanges?.map((range, index) => (
                                    <FlowOption
                                        key={range.name}
                                        id={`sell-car-odometer-option-${index}`}
                                        onClick={() => handleOdometerSelect(range)}
                                    >
                                        <FlowOptionBody name={lang == 'ar' ? range.range_ar : range.range}/>
                                    </FlowOption>
                                ))}
                            </div>

                        </Else>
                    </Conditional>
            </div>
        </>
    )
}

export default CarOdometerScreen;
