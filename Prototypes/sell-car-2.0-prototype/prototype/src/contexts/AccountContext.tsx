import { createContext, useContext, useState, useCallback, useMemo, useRef, type ReactNode } from 'react';
import { MOCK_CARS_CATALOG, INSPECTION_LOCATIONS } from '../data/mockData';
import type { WizardData } from './WizardContext';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface TradeInOrder {
  id: string;
  status: 'pending_inspection' | 'inspection_scheduled' | 'inspected' | 'offer_made' | 'offer_accepted' | 'completed' | 'rejected';
  // Car being sold
  carBrand: string;
  carBrandEn: string;
  carModel: string;
  carModelEn: string;
  carYear: number;
  carTrim: string;
  // Offer
  estimatedMin: number;
  estimatedMax: number;
  finalOffer: number | null;
  // Inspection
  inspectionLocation: string;
  inspectionLocationEn: string;
  inspectionDate: string;
  inspectionTime: string;
  inspectionAtHome: boolean;
  homeAddress: string;
  // Trade-in preferences
  tradeInIntent: boolean;
  tradeInCondition: 'new' | 'used' | 'both' | null;
  tradeInBudgetMin: number;
  tradeInBudgetMax: number;
  tradeInPreferredMake: string;
  // Target car (if came from car detail page)
  targetCarId: number | null;
  // New car selected for trade
  selectedNewCarId: number | null;
  createdAt: string;
}

interface WalletTransaction {
  id: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  descriptionEn: string;
  date: string;
}

export interface WalletState {
  balance: number;
  transactions: WalletTransaction[];
}

interface AccountContextType {
  orders: TradeInOrder[];
  wallet: WalletState;
  hasActiveOrder: boolean;
  activeOrder: TradeInOrder | null;
  // Actions
  createOrder: (wizardData: WizardData) => void;
  acceptOffer: (orderId: string) => void;
  rejectOffer: (orderId: string) => void;
  selectNewCarForTrade: (orderId: string, carId: number) => void;
  // Wallet actions
  requestPayout: () => void;
  payDifference: (method: 'tamara' | 'saddad' | 'card') => void;
}

// ─── Mock Data ───────────────────────────────────────────────────────────────

const MOCK_ORDER: TradeInOrder = {
  id: 'ORD-2024-001',
  status: 'offer_made',
  carBrand: 'هوندا',
  carBrandEn: 'Honda',
  carModel: 'أكورد',
  carModelEn: 'Accord',
  carYear: 2024,
  carTrim: 'LX',
  estimatedMin: 45000,
  estimatedMax: 55000,
  finalOffer: 52000,
  inspectionLocation: 'فرع الرياض - حي العليا',
  inspectionLocationEn: 'Riyadh Branch - Olaya District',
  inspectionDate: '2026-04-11',
  inspectionTime: '09:00 ص',
  inspectionAtHome: false,
  homeAddress: '',
  tradeInIntent: true,
  tradeInCondition: 'both',
  tradeInBudgetMin: 50000,
  tradeInBudgetMax: 150000,
  tradeInPreferredMake: 'تويوتا',
  targetCarId: null,
  selectedNewCarId: null,
  createdAt: '2026-04-09',
};

const MOCK_WALLET: WalletState = {
  balance: 0,
  transactions: [],
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

function generateOrderId(): string {
  const num = String(Math.floor(Math.random() * 9000) + 1000);
  return `ORD-2026-${num}`;
}

function generateTransactionId(): string {
  return `TXN-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

function todayISO(): string {
  return new Date().toISOString().split('T')[0];
}

function isActiveStatus(status: TradeInOrder['status']): boolean {
  return status !== 'completed' && status !== 'rejected';
}

// ─── Context ─────────────────────────────────────────────────────────────────

const AccountContext = createContext<AccountContextType | null>(null);

export function AccountProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<TradeInOrder[]>([MOCK_ORDER]);
  const [wallet, setWallet] = useState<WalletState>(MOCK_WALLET);
  const processingRef = useRef<Set<string>>(new Set());

  // ── Derived state ──

  const hasActiveOrder = useMemo(
    () => orders.some(o => isActiveStatus(o.status)),
    [orders],
  );

  const activeOrder = useMemo(
    () => [...orders].reverse().find(o => isActiveStatus(o.status)) ?? null,
    [orders],
  );

  // ── Order actions ──

  const createOrder = useCallback((wizardData: WizardData) => {
    const location = INSPECTION_LOCATIONS.find(l => l.id === wizardData.inspectionLocationId);

    const newOrder: TradeInOrder = {
      id: generateOrderId(),
      status: 'pending_inspection',
      carBrand: wizardData.brand?.name ?? '',
      carBrandEn: wizardData.brand?.name_en ?? '',
      carModel: wizardData.model?.name ?? '',
      carModelEn: wizardData.model?.name_en ?? '',
      carYear: wizardData.year?.year ?? 0,
      carTrim: wizardData.trim?.name ?? '',
      estimatedMin: wizardData.estimatedMin,
      estimatedMax: wizardData.estimatedMax,
      finalOffer: null,
      inspectionLocation: location?.name ?? '',
      inspectionLocationEn: location?.name_en ?? '',
      inspectionDate: wizardData.inspectionDate,
      inspectionTime: wizardData.inspectionTime,
      inspectionAtHome: wizardData.inspectionAtHome,
      homeAddress: wizardData.homeAddress,
      tradeInIntent: wizardData.tradeInIntent ?? false,
      tradeInCondition: wizardData.tradeInCondition,
      tradeInBudgetMin: wizardData.tradeInBudgetMin,
      tradeInBudgetMax: wizardData.tradeInBudgetMax,
      tradeInPreferredMake: wizardData.tradeInPreferredMake,
      targetCarId: wizardData.targetCarId,
      selectedNewCarId: null,
      createdAt: todayISO(),
    };

    setOrders(prev => [...prev, newOrder]);
  }, []);

  const acceptOffer = useCallback((orderId: string) => {
    if (processingRef.current.has(`accept-${orderId}`)) return;
    processingRef.current.add(`accept-${orderId}`);

    // Read current order before any state updates
    const order = orders.find(o => o.id === orderId);
    if (!order || order.status !== 'offer_made' || !order.finalOffer) return;

    const amount = order.finalOffer;

    setOrders(prev =>
      prev.map(o => (o.id === orderId ? { ...o, status: 'offer_accepted' as const } : o))
    );

    setWallet(prevWallet => ({
      balance: prevWallet.balance + amount,
      transactions: [
        ...prevWallet.transactions,
        {
          id: generateTransactionId(),
          type: 'credit' as const,
          amount,
          description: `قيمة بيع ${order.carBrand} ${order.carModel} ${order.carYear}`,
          descriptionEn: `Sale value of ${order.carBrandEn} ${order.carModelEn} ${order.carYear}`,
          date: todayISO(),
        },
      ],
    }));
  }, [orders]);

  const rejectOffer = useCallback((orderId: string) => {
    setOrders(prev =>
      prev.map(o => (o.id === orderId ? { ...o, status: 'rejected' as const } : o)),
    );
  }, []);

  const selectNewCarForTrade = useCallback((orderId: string, carId: number) => {
    const car = MOCK_CARS_CATALOG.find(c => c.id === carId);
    if (!car) return;

    setOrders(prev =>
      prev.map(o =>
        o.id === orderId
          ? { ...o, selectedNewCarId: carId, status: 'completed' as const }
          : o,
      ),
    );

    setWallet(prev => ({
      balance: prev.balance - car.price,
      transactions: [
        ...prev.transactions,
        {
          id: generateTransactionId(),
          type: 'debit' as const,
          amount: car.price,
          description: `شراء ${car.name}`,
          descriptionEn: `Purchase of ${car.name_en}`,
          date: todayISO(),
        },
      ],
    }));
  }, []);

  // ── Wallet actions ──

  const requestPayout = useCallback(() => {
    // eslint-disable-next-line no-alert
    alert('تم طلب السحب بنجاح! سيتم التحويل خلال 3-5 أيام عمل.\n\nPayout requested successfully! Transfer will arrive in 3-5 business days.');
  }, []);

  const payDifference = useCallback((method: 'tamara' | 'saddad' | 'card') => {
    const labels: Record<string, string> = {
      tamara: 'Tamara (تمارا)',
      saddad: 'SADAD (سداد)',
      card: 'Credit Card (بطاقة ائتمان)',
    };
    // eslint-disable-next-line no-alert
    alert(`تمت عملية الدفع عبر ${labels[method]} بنجاح!\n\nPayment via ${labels[method]} completed successfully!`);
  }, []);

  return (
    <AccountContext.Provider value={{
      orders,
      wallet,
      hasActiveOrder,
      activeOrder,
      createOrder,
      acceptOffer,
      rejectOffer,
      selectNewCarForTrade,
      requestPayout,
      payDifference,
    }}>
      {children}
    </AccountContext.Provider>
  );
}

export function useAccount() {
  const ctx = useContext(AccountContext);
  if (!ctx) throw new Error('useAccount must be used within AccountProvider');
  return ctx;
}
