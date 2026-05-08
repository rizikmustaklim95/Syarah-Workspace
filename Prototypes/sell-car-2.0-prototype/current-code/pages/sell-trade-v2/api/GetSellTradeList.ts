import erpFetcher from "@/common/fetchErpnextServices";
import fetcher from "@/common/axiosInstance";
import {IndRequestListResponse} from "@/pages/sell-trade-v2/sell-trade/components/Types";

export const GetSellTradeList = async (page: number = 1): Promise<any> => {
  const res = await fetcher().get("sell-trade/list", {
    params: { page }
  });
  return res?.data as IndRequestListResponse || null;
};

interface CancelOrderParams {
  request_id: string;
  cancellation_reason_id: number;
  note: string;
}

export const cancelOrder = async (params: CancelOrderParams): Promise<any> => {
    return await fetcher().post("sell-trade/cancel", params);
};
