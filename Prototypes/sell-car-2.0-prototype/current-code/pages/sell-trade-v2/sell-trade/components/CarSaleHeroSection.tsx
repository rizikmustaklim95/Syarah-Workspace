import React, { useEffect, useState, useRef, useCallback } from "react";
import SellCarHero from "./SellCarHero";
import { useSession } from "@/_MiniApps/auth/AuthContext";
import { GetSellTradeList } from "@/pages/sell-trade-v2/api/GetSellTradeList";
import { SellCarHeroData, SellTradeItem, MetaData } from "./Types";
import { HeroLayoutProps } from "./HeroLayoutProps";
import MobileHeroLayout from "./MobileHeroLayout";
import DesktopHeroLayout from "./DesktopHeroLayout";

interface CarSaleHeroSectionProps {
  autoPlay?: boolean;
  autoPlayInterval?: number;
  onBookAppointment?: (index: number) => void;
  data: SellCarHeroData;
}

const CarSaleHeroSection: React.FC<CarSaleHeroSectionProps> = ({
  autoPlay = false,
  autoPlayInterval = 5000,
  onBookAppointment,
  data,
}) => {
  const [sellTradeItems, setSellTradeItems] = useState<SellTradeItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [metadata, setMetadata] = useState<MetaData | null>(null);
  const [loadedPages, setLoadedPages] = useState<Set<number>>(new Set());
  const [hasAttemptedFetch, setHasAttemptedFetch] = useState(false);
  const isFetchingRef = useRef(false);

  // Fetch a specific page
  const fetchPage = useCallback(async (page: number, isInitialFetch = false) => {
    if (isFetchingRef.current || loadedPages.has(page)) {
      return; // Early return - don't update loading state
    }

    isFetchingRef.current = true;

    try {
      const response = await GetSellTradeList(page);

      if (response?.success && Array.isArray(response?.data)) {
        setSellTradeItems(prevItems => {
          // Create a map of existing items by request_id
          const itemsMap = new Map(
            prevItems.map(item => [item.request_id || item.id, item])
          );

          // Add new items
          response.data.forEach((item: SellTradeItem) => {
            itemsMap.set(item.request_id || item.id, item);
          });

          // Convert back to array and sort by request_date (newest first)
          return Array.from(itemsMap.values()).sort((a, b) => {
            const dateA = new Date(a.request_date || 0).getTime();
            const dateB = new Date(b.request_date || 0).getTime();
            return dateB - dateA;
          });
        });

        setMetadata(response.metaData);
        setLoadedPages(prev => new Set([...prev, page]));
      }

      // Only update loading state when fetch actually completed (not when skipped)
      if (isInitialFetch) {
        setIsLoading(false);
        setHasAttemptedFetch(true);
      }
    } catch (error) {
      if (isInitialFetch) {
        setIsLoading(false);
        setHasAttemptedFetch(true);
      }
    } finally {
      isFetchingRef.current = false;
    }
  }, [loadedPages]);

  // Initial fetch
  useEffect(() => {
    fetchPage(1, true);
  }, []);

  // Handle carousel slide change - fetch next page if near end
  const handleSlideChange = useCallback((currentSlide: number) => {
    if (!metadata) return;

    const totalItems = sellTradeItems.length;
    const threshold = 3; // Fetch next page when user is 3 items away from end

    // Check if we're near the end and if there are more pages
    if (currentSlide >= totalItems - threshold && metadata.current_page < metadata.total_pages) {
      const nextPage = metadata.current_page + 1;
      if (!loadedPages.has(nextPage)) {
        fetchPage(nextPage);
      }
    }
  }, [metadata, sellTradeItems.length, loadedPages]);

  // Refetch data - used after cancellation
  const handleRefetch = useCallback(async () => {
    setSellTradeItems([]);
    setLoadedPages(new Set());
    setMetadata(null);
    setIsLoading(true);
    isFetchingRef.current = false;

    try {
      const response = await GetSellTradeList(1);

      if (response?.success && Array.isArray(response?.data)) {
        setSellTradeItems(response.data.sort((a: SellTradeItem, b: SellTradeItem) => {
          const dateA = new Date(a.request_date || 0).getTime();
          const dateB = new Date(b.request_date || 0).getTime();
          return dateB - dateA;
        }));
        setMetadata(response.metaData);
        setLoadedPages(new Set([1]));
      }
    } catch (error) {
      // Handle error silently
    } finally {
      setIsLoading(false);
      setHasAttemptedFetch(true);
      isFetchingRef.current = false;
    }
  }, []);

  // Show SellCarHero only when:
  // 1. Not currently loading (fetch has completed)
  // 2. Fetch has been attempted
  // 3. No items exist
  if (!isLoading && hasAttemptedFetch && sellTradeItems.length === 0) {
    return <SellCarHero data={data} />;
  }

  const layoutProps: HeroLayoutProps = {
    data,
    isLoading,
    sellTradeItems,
    autoPlay,
    autoPlayInterval,
    onBookAppointment,
    onSlideChange: handleSlideChange,
    onRefetch: handleRefetch,
  };

  return (
    <div id="car-sale-hero-section" className="relative w-full">
      <MobileHeroLayout {...layoutProps} />
      <DesktopHeroLayout {...layoutProps} />
    </div>
  );
};

export default CarSaleHeroSection;
