import {FC, useEffect} from "react";
import Layout from "@/_LayoutsRelated/layout/Layout";
import stl from "@/pages/landingPages/LandingPageRoot.module.css";
import SellTradeLanding from "@/pages/sell-trade-v2/sell-trade/SellTradeLanding";
import { useTranslation } from "@i18n";
import useIsWebView from "@hooks/useIsWebview";
import useWebView from "@hooks/useWebview";
import useHelpers from "@hooks/useHelpers";

const SellTradePage: FC = () => {
    const { t } = useTranslation();
    const isWebView = useIsWebView();
    const webview = useWebView();
    const {navigateTo} = useHelpers();

    const backClicked = () => {
        webview.closeScreen().catch(() => {
            navigateTo("/")
        });
    };

    const mobileHeader = () => {
        if(isWebView && __IS_SSR__) return null;
        return (
            <>
                <div className="flex items-center bg-white py-2 px-4" style={{borderBottom:"1px solid #E9E9E9"}}>
                    <div onClick={backClicked} className="cursor-pointer mx-4">
                        <img src="/assets/images/logoN.svg" className={"object-fit w-16 h-12"} alt="logo" />
                    </div>
                    <div className="flex-1 mx-14 text-black font-bold text-base">
                        {t("بيعنا سيارتك", {ns: "web_common"})}
                    </div>
                </div>
            </>
        );
    };

    return (
        <Layout
            headHideLinks
            hasNavBar
            authenticationMsg
            linksForSearch
            hideOrangeHeadBtn
            disableLoader
            hideAppBanner
            loading
            mainClass={stl.mainFinancingClass}
            hideHeaderOnmobile={true}
            mobileHasTitle={t("بيعنا سيارتك", {ns: "web_common"})}
            custommobileHeader={mobileHeader()}
        >
            <SellTradeLanding/>
        </Layout>
    );
};

export default SellTradePage;
