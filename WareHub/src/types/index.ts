export type Product={id:string;name:string;category:string;zone:string;qty:number;min:number;price:number;photo?:string};
export type Status='Собран'|'Ожидает'|'Отгружен';
export type Order={id:string;product:string;zone:string;category:string;cost:number;status:Status;qty:number;date:string};
export type Purchase={id:string;product:string;qty:number;date:string;received:boolean};
