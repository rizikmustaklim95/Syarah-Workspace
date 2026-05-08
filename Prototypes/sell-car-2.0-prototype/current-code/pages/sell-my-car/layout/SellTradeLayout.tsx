import {ReactNode} from "react";
import useIsMobile from "@hooks/useIsMobile";
import {Conditional} from "@componentsShared/Conditional/Conditional";
import {Then} from "@componentsShared/Conditional/Then";
import {Else} from "@componentsShared/Conditional/Else";
import Layout from "@/_LayoutsRelated/layout/Layout";

type SellTradeLayoutProps = {
    children: ReactNode;
}
const SellTradeLayout = ({
    children,
}: SellTradeLayoutProps) => {
    const isMobile = useIsMobile();
    return (
        <>
            <Conditional condition={!!isMobile}>
                <Then>
                    <div id="sell-trade-layout-mobile" className="bg-blue-alice overflow-hidden overscroll-none ">
                        {children}
                    </div>
                </Then>
                <Else>
                    <style>
                        {/** styles for scrollbar in the body **/}
                        {`
                            .my-scroll::-webkit-scrollbar { width: 4px; }
                            .my-scroll::-webkit-scrollbar-track { background: #E6E6E6; }
                            .my-scroll::-webkit-scrollbar-thumb { background-color: #0D0DB5; border-radius: 100px; }
                       `}
                    </style>
                    <Layout hideDownloadBanner={true}>
                        <div id="sell-trade-layout-desktop" className="">
                            {children}
                        </div>
                    </Layout>
                </Else>
            </Conditional>
        </>
    )
}
export default SellTradeLayout;
