import type {Product,Order} from '../types';
export const zones=['G1','F3','C4','H1'];
export const products:Product[]=[
{id:'AS-983',name:'Свежие апельсины',category:'Фрукты',zone:'G1',qty:15,min:25,price:1200,photo:'https://images.unsplash.com/photo-1547514701-42782101795e?w=500&auto=format&fit=crop'},
{id:'CF-518',name:'Кроссовки',category:'Обувь',zone:'F3',qty:21,min:30,price:25000,photo:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop'},
{id:'CI-268',name:'Солнцезащитные очки',category:'Аксессуары',zone:'C4',qty:30,min:40,price:8500,photo:'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&auto=format&fit=crop'},
...['Эргономичная подставка для стола','Литий-ионный аккумулятор 12В','Термобутылка из нержавеющей стали','Защитные перчатки','Крем для рук','Наушники','Кабель USB','Мыло','Лампа','Шампунь','Зарядное устройство','Маска','Чехол','Щётка','Фонарь','Салфетки','Адаптер','Термометр'].map((name,i)=>({id:`WH-${100+i}`,name,category:i%2?'Электроника':'Здоровье и красота',zone:zones[i%4],qty:10+i,min:40,price:5000+i*1000})),
...Array.from({length:4},(_,i)=>({id:`B-${i}`,name:['Бумага офисная','Контейнеры','Упаковочные коробки','Расходные материалы'][i],category:'Расходные материалы',zone:zones[i],qty:[3000,3000,3000,3173][i],min:100,price:500}))];
export const orders:Order[]=products.slice(3,7).map((p,i)=>({id:`WH-${98241+i}`,product:p.name,zone:p.zone,category:p.category,cost:[500000,300000,360000,140000][i],status:i===3?'Отгружен':i===1?'Ожидает':'Собран',qty:[300,400,278,20][i],date:new Date().toISOString()}));
