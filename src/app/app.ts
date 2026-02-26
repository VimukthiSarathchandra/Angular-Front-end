import { Component } from '@angular/core';

interface StatCard {
  label: string;
  value: string;
  containerClass: string;
  valueClass: string;
}

interface BranchIncome {
  label: string;
  value: number;
  color: string;
}

interface BranchRow {
  name: string;
  balance: string;
  income: string;
  expense: string;
  profit: string;
  submitted: string;
  debt: string;
  profitability: string;
}

interface CurrencyRate {
  code: string;
  flag: string;
  rate: string;
  delta: string;
  positive: boolean;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly stats: StatCard[] = [
    {
      label: 'Количество заведений',
      value: '6',
      containerClass: 'border-orange-200 bg-orange-50',
      valueClass: 'text-orange-700'
    },
    {
      label: 'Все сотрудники',
      value: '477',
      containerClass: 'border-sky-200 bg-sky-50',
      valueClass: 'text-sky-700'
    },
    {
      label: 'Количество заведений',
      value: '6',
      containerClass: 'border-amber-200 bg-amber-50',
      valueClass: 'text-amber-700'
    },
    {
      label: 'Общий приход',
      value: '120 647 000 сум',
      containerClass: 'border-emerald-200 bg-emerald-50',
      valueClass: 'text-emerald-700'
    },
    {
      label: 'Общий расход',
      value: '12 407 000 сум',
      containerClass: 'border-rose-200 bg-rose-50',
      valueClass: 'text-rose-700'
    }
  ];

  protected readonly years = ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022'];

  protected readonly branchShareA: BranchIncome[] = [
    { label: 'Супермаркеты', value: 30, color: 'bg-lime-500' },
    { label: 'Заправки', value: 8, color: 'bg-amber-400' },
    { label: 'Fast food', value: 22, color: 'bg-violet-500' },
    { label: 'Магазины', value: 40, color: 'bg-sky-500' }
  ];

  protected readonly branchShareB: BranchIncome[] = [
    { label: 'Супермаркеты', value: 43, color: 'bg-lime-500' },
    { label: 'Заправки', value: 9, color: 'bg-amber-400' },
    { label: 'Fast food', value: 26, color: 'bg-violet-500' },
    { label: 'Магазины', value: 22, color: 'bg-sky-500' }
  ];

  protected readonly rows: BranchRow[] = [
    {
      name: 'Заправка Жондор',
      balance: '22 000 000 сум',
      income: '22 000 000 сум',
      expense: '11 400 385 сум',
      profit: '10 699 615 сум',
      submitted: '10 699 615 сум',
      debt: '10 699 615 сум',
      profitability: '0.2 %'
    },
    {
      name: 'Супермаркет Жондор',
      balance: '22 000 000 сум',
      income: '22 000 000 сум',
      expense: '11 400 385 сум',
      profit: '10 699 615 сум',
      submitted: '10 699 615 сум',
      debt: '10 699 615 сум',
      profitability: '5 %'
    },
    {
      name: 'Ресторан Шофиркон',
      balance: '22 000 000 сум',
      income: '22 000 000 сум',
      expense: '11 400 385 сум',
      profit: '10 699 615 сум',
      submitted: '10 699 615 сум',
      debt: '10 699 615 сум',
      profitability: '34 %'
    }
  ];

  protected readonly currencyRates: CurrencyRate[] = [
    { code: 'USD', flag: '🇺🇸', rate: '12 600.14', delta: '10.14', positive: true },
    { code: 'EUR', flag: '🇪🇺', rate: '13 642.17', delta: '-23.02', positive: false },
    { code: 'RUB', flag: '🇷🇺', rate: '135.92', delta: '-0.05', positive: false },
    { code: 'TRY', flag: '🇹🇷', rate: '390.94', delta: '-0.86', positive: false }
  ];

  protected readonly incomeBars = [26, 45, 22, 34, 56, 78, 62, 38];
  protected readonly expenseBars = [14, 29, 8, 16, 19, 50, 25, 14];
}
