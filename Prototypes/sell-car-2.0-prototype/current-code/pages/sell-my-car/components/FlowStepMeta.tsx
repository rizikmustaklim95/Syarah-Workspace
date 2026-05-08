import {Icon} from "@syarahtech/ui";
import ProgressBar from "@componentsShared/ProgressBar";
import StepTag from "@/pages/sell-my-car/components/StepTag";
import { useScreenNavigation } from "@/common/Contexts/ScreenNavigationContext";
import {SCREENS_HAVE_TAGS, SELL_CAR_SCREENS} from "@/pages/sell-my-car/constants/screens";
import {useSellCarData} from "@/common/Contexts/SellCarDataContext";
import {If} from "@componentsShared/Conditional/If";
import {useEffect, useRef} from "react";
import {useLang} from "@/common/Contexts/LanguageContext";
import {useTranslation} from "@i18n";

interface FlowStepMetaProps {
    title: string;
    icon: string;
    progress: number;
    breadcrumbs: string[];
}

const FlowStepMeta = ({ title, icon, progress, breadcrumbs }: FlowStepMetaProps) => {
    const { actions: navActions, state: screenState } = useScreenNavigation();
    const { state, actions: dataActions } = useSellCarData();
    const selection = state?.selection;
    const tagsRef = useRef<HTMLDivElement>(null);
    const lang = useLang();
    const {tShort} = useTranslation();

    useEffect(() => {
        if (tagsRef?.current) {
            const container = tagsRef.current;
            const overflow = container.scrollWidth - container.clientWidth;
            if (overflow) {
                tagsRef.current.scrollLeft = lang == 'ar'? -overflow : overflow;
            }

        }
    }, [selection, lang]);

    const handleBreadcrumbClick = (screenName: string) => {
        // Clear data after this screen
        switch (screenName) {
            case SELL_CAR_SCREENS.CAR_MAKE:
                dataActions.clearFromMake();
                break;
            case SELL_CAR_SCREENS.CAR_MODEL:
                dataActions.clearFromModel();
                break;
            case SELL_CAR_SCREENS.CAR_EXTENSION:
                dataActions.clearFromExtension();
                break;
            case SELL_CAR_SCREENS.CAR_YEAR:
                dataActions.clearFromYear();
                break;
            case SELL_CAR_SCREENS.CAR_ODOMETER:
                dataActions.clearFromOdometer();
                break;
            case SELL_CAR_SCREENS.CAR_OWNERSHIP:
                dataActions.clearFromOwnership();
                break;
        }

        // Navigate and clear forward history (disable forward button)
        navActions.navigateToPreviousScreen(screenName, true);
    };

    return (
        <>
            <div id="sell-car-flow-step-meta" className="flex flex-col w-full px-4 gap-4 pb-4 md:max-w-[916px] mx-auto">
                <div id="sell-car-flow-step-header" className="flex items-center gap-3">
                    <div id="sell-car-flow-step-icon" className="p-2 flex items-center justify-center bg-blue-lavender rounded-lg shadow-[0px_0px_0.800000011920929px_0px_rgba(13,13,181,1.00)]">
                        <Icon icon={icon}
                              width={6}
                              height={6}
                              className="text-primary-new"
                        />
                    </div>
                    <div>
                        <h3 id="sell-car-flow-step-title" className="text-base text-black-primary font-bold">
                            {title}
                        </h3>
                    </div>
                </div>
                <ProgressBar progress={progress}
                             color="primary"
                             showLabel={false}
                             height="h-1"
                             background="bg-[#bbbbc9]"
                />
                <div id="sell-car-flow-step-tags" className="flex overflow-x-auto overflow-y-hidden items-center gap-2 scrollbar-hide" ref={tagsRef}>
                    <If condition={(SCREENS_HAVE_TAGS.includes(screenState?.currentScreen) && !state?.draftOrder?.requestId && !state?.isOtpVisible)}>
                        <If condition={!!selection?.make}>
                            <StepTag
                                id="sell-car-step-tag-make"
                                key={selection?.make?.name}
                                text={lang == 'ar' ? selection?.make?.name: selection?.make?.seo_url}
                                onClick={() => {
                                    const url = new URL(window.location.href);
                                    url.searchParams.delete('make_id');
                                    window.history.replaceState({}, '', url.toString());
                                    handleBreadcrumbClick(SELL_CAR_SCREENS.CAR_MAKE)
                                }}
                            />
                        </If>
                        <If condition={!!selection?.model}>
                            <StepTag
                                id="sell-car-step-tag-model"
                                key={selection?.model?.name}
                                text={lang == 'ar' ? selection?.model?.name: selection?.model?.seo_name}
                                onClick={() => handleBreadcrumbClick(SELL_CAR_SCREENS.CAR_MODEL)}
                            />
                        </If>
                        <If condition={!!selection?.extension}>
                            <StepTag
                                id="sell-car-step-tag-trim"
                                key={selection?.extension?.name}
                                text={selection?.extension?.name}
                                onClick={() => handleBreadcrumbClick(SELL_CAR_SCREENS.CAR_EXTENSION)}
                            />
                        </If>
                        <If condition={!!selection?.year}>
                            <StepTag
                                id="sell-car-step-tag-year"
                                key={selection?.year}
                                text={selection?.year}
                                onClick={() => handleBreadcrumbClick(SELL_CAR_SCREENS.CAR_YEAR)}
                            />
                        </If>
                        <If condition={!!selection?.odometerRange}>
                            <StepTag
                                id="sell-car-step-tag-odometer"
                                key={selection?.odometerRange?.range_ar}
                                text={lang == 'ar' ? selection?.odometerRange?.range_ar : selection?.odometerRange?.range}
                                onClick={() => handleBreadcrumbClick(SELL_CAR_SCREENS.CAR_ODOMETER)}
                            />
                        </If>
                        <If condition={!!selection?.ownership}>
                            <StepTag
                                id="sell-car-step-tag-ownership"
                                key={selection?.ownership}
                                text={
                                        selection?.ownership === 'Owned'?
                                            tShort("sell_trade_v2/ownership_owned", {ns: "web_sell_trade"}) :
                                            tShort("sell_trade_v2/ownership_not_owned", {ns: "web_sell_trade"})
                                    }
                                onClick={() => handleBreadcrumbClick(SELL_CAR_SCREENS.CAR_OWNERSHIP)}
                            />
                        </If>
                    </If>
                </div>
            </div>
        </>
    )
}
export default FlowStepMeta;