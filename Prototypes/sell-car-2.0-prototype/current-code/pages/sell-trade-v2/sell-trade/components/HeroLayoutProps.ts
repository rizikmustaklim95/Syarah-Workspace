import { SellCarHeroData, SellTradeItem } from "./Types";

export interface HeroLayoutProps {
  data: SellCarHeroData;
  isLoading: boolean;
  sellTradeItems: SellTradeItem[];
  autoPlay: boolean;
  autoPlayInterval: number;
  onBookAppointment?: (index: number) => void;
  onSlideChange: (currentSlide: number) => void;
  onRefetch?: () => void;
}
