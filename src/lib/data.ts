import { Balances, P2PListing, MyPublication, InvestmentProduct, ActiveInvestment, User } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const user: User = {
    name: 'UsuarioDemo',
    avatarUrl: PlaceHolderImages.find(img => img.id === 'avatar-3')?.imageUrl || 'https://picsum.photos/seed/3/40/40'
};

export const mainBalances: Balances[] = [
    {
        id: '1',
        type: 'fiat',
        name: 'Saldo en USD',
        asset: 'USD',
        amountCrypto: null,
        amountFiat: 450.00,
    },
    {
        id: '2',
        type: 'crypto',
        name: 'Bitcoin',
        asset: 'BTC',
        amountCrypto: 0.15,
        amountFiat: 9000.00,
    },
    {
        id: '3',
        type: 'crypto',
        name: 'Ethereum',
        asset: 'ETH',
        amountCrypto: 0.5,
        amountFiat: 1000.00,
    },
];

export const p2pListings: P2PListing[] = [
    {
        id: '1',
        type: 'sell',
        user: {
            name: 'CriptoProVzla',
            avatarUrl: PlaceHolderImages.find(img => img.id === 'avatar-1')?.imageUrl || '',
            reputation: 4.9,
            completedOrders: 250
        },
        asset: 'BTC',
        price: 59800.00,
        limits: { min: 50, max: 1000 },
        paymentMethods: ['Transferencia Bancaria', 'PagoMóvil']
    },
    {
        id: '2',
        type: 'sell',
        user: {
            name: 'IntercambioRápido',
            avatarUrl: PlaceHolderImages.find(img => img.id === 'avatar-2')?.imageUrl || '',
            reputation: 4.5,
            completedOrders: 89
        },
        asset: 'USDT',
        price: 0.99,
        limits: { min: 100, max: 500 },
        paymentMethods: ['Efectivo (Entrega personal)']
    },
    {
        id: '3',
        type: 'buy',
        user: {
            name: 'TraderARG',
            avatarUrl: PlaceHolderImages.find(img => img.id === 'avatar-4')?.imageUrl || '',
            reputation: 4.8,
            completedOrders: 150
        },
        asset: 'ETH',
        price: 2050.00,
        limits: { min: 200, max: 2000 },
        paymentMethods: ['MercadoPago']
    },
    {
        id: '4',
        type: 'sell',
        user: {
            name: 'EUSecure',
            avatarUrl: PlaceHolderImages.find(img => img.id === 'avatar-5')?.imageUrl || '',
            reputation: 5.0,
            completedOrders: 500
        },
        asset: 'USDT',
        price: 1.01,
        limits: { min: 1000, max: 10000 },
        paymentMethods: ['SEPA Transfer']
    }
];

export const myPublications: MyPublication[] = [
    {
        id: '1',
        type: 'Venta',
        asset: 'USDT',
        price: 1.01,
        limits: '$100 - $1,000',
        status: 'Activa'
    },
    {
        id: '2',
        type: 'Compra',
        asset: 'BTC',
        price: 59500.00,
        limits: '$500 - $2,000',
        status: 'Pausada'
    }
];


export const investmentProducts: InvestmentProduct[] = [
    {
        id: '1',
        title: 'Ahorro Fijo Bitcoin (BTC)',
        asset: 'BTC',
        apr: 3.5,
        term: '30 Días',
        minInvestment: 0.001
    },
    {
        id: '2',
        title: 'Staking Flexible USDT',
        asset: 'USDT',
        apr: 6.0,
        term: 'Flexible (Retira cuando quieras)',
        minInvestment: 100
    }
];

export const activeInvestments: ActiveInvestment[] = [
    {
        id: '1',
        product: 'Ahorro Fijo BTC (30 Días)',
        asset: 'BTC',
        amountInvested: 0.1,
        interestGenerated: 0.00029,
        expiryDate: '15/12/2025',
        status: 'Activa'
    },
    {
        id: '2',
        product: 'Staking Flexible USDT',
        asset: 'USDT',
        amountInvested: 500,
        interestGenerated: 1.25,
        expiryDate: 'N/A',
        status: 'Activa'
    }
];
