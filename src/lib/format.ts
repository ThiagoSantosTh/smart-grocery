const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export const brl = (value: number) => money.format(value).replace(/\u00a0/g, ' ');

export const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

export const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ');
