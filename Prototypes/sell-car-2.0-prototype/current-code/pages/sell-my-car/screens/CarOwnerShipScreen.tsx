import FlowStepTitle from "@/pages/sell-my-car/components/FlowStepTitle";
import FlowOption from "@/pages/sell-my-car/components/FlowOption";
import FlowOptionBody from "@/pages/sell-my-car/components/FlowOptionBody";
import {useTranslation} from "@i18n";
import {useScreenNavigation} from "@/common/Contexts/ScreenNavigationContext";
import {useSellCarData} from "@/common/Contexts/SellCarDataContext";
import {CDN_LINK} from "@globalConfig";
import {trackEvents} from "@/common/events/events";
import {getPlatformInfo} from "@/utils/GlobalJavascriptFunction";
import {SELL_CAR_SCREENS} from "@/pages/sell-my-car/constants/screens";
import useBoolean from "@hooks/useBoolean";
import {useEffect} from "react";
import {Conditional} from "@componentsShared/Conditional/Conditional";
import {Then} from "@componentsShared/Conditional/Then";
import {Else} from "@componentsShared/Conditional/Else";
import FlowOptionLoading from "@/pages/sell-my-car/components/FlowOptionLoading";


const CarOwnerShipScreen = () => {
    const { actions: navActions } = useScreenNavigation();
    const { state, actions } = useSellCarData();
    const {tShort} = useTranslation();

    const loading = useBoolean(true);

    useEffect(() => {
        setTimeout(() => {
            loading.setFalse()
        }, 300)
    }, [])

    const handleOwnerShipSelect = (ownership: string) => {
        navActions.navigateToScreen(SELL_CAR_SCREENS.CONTACT_INFO);
        trackEvents("sell_car_details_submit", {
            car_make: state?.selection?.make?.name,
            car_model: state?.selection?.model?.name,
            car_trim: state?.selection?.extension?.name,
            car_year: state?.selection?.year,
            car_odometer_range: state?.selection?.odometerRange?.range_ar,
            ownership_type: ownership,
            platform: getPlatformInfo(),
            version: "3"
        });
        actions.selectOwnership(ownership);
    }
    return (
        <div id="sell-car-ownership-screen" className="p-4 flex flex-col gap-4">
            <div className="flex flex-col gap-2">
                <FlowStepTitle>
                    {tShort("sell_trade_v2/choose_ownership", {ns: "web_sell_trade"})}
                </FlowStepTitle>
            </div>
                <Conditional condition={state?.isLoading || loading.value}>
                    <Then>
                        <FlowOptionLoading className={"md:h-[106px]"} length={2} gridClassName={"md:grid-cols-3"} />
                    </Then>
                    <Else>
                        <div id="sell-car-ownership-list" className="flex flex-col gap-3 md:grid md:grid-cols-3 md:gap-8">
                            <FlowOption
                                key={"owned"}
                                id="sell-car-ownership-option-owned"
                                onClick={() => handleOwnerShipSelect("Owned")}
                            >
                                <FlowOptionBody name={tShort("sell_trade_v2/owned", {ns: "web_sell_trade"})}
                                                imgUrl={CDN_LINK + "/assets/images/car-owned.svg"}/>
                            </FlowOption>
                            <FlowOption
                                key={"Not Owned"}
                                id="sell-car-ownership-option-not-owned"
                                onClick={() => handleOwnerShipSelect("Not Owned")}
                            >
                                <FlowOptionBody name={tShort("sell_trade_v2/not_owned", {ns: "web_sell_trade"})}
                                                imgUrl={CDN_LINK + "/assets/images/car-not-owned.svg"}/>
                            </FlowOption>
                        </div>
                    </Else>
                </Conditional>
        </div>
    )
}
export default CarOwnerShipScreen;
