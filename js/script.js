const menu = document.querySelector('#menu');

const lists = [
  {
    name: '椅子',
    img: '椅子.jpg',
    price: 5000,
  },
  {
    name: 'テーブル',
    img: 'table.jpg',
    price: 8000,
  },
  {
    name: 'ソファ',
    img: 'sofa.jpg',
    price: 25000,
  },
  {
    name: 'ベッド',
    img: 'bed.jpg',
    price: 50000,
  },
  {
    name: '棚',
    img: 'tana.jpg',
    price: 25000,
  },
  {
    name: '照明',
    img: 'glowing.jpg',
    price: 5000,
  },
  {
    name: 'クッション',
    img: 'cushion.jpg',
    price: 2500,
  },
  {
    name: 'カーペット',
    img: 'carpet.jpg',
    price: 35000,
  },
];

for(let i = 0; i < lists.length; i++){
  const {name, img, price} = lists[i];
  const content = `<div class="menu-card"><img src="img/${img}" alt="メニュー"><h2>${name}</h2><p>${price}円</p></div>`;
  menu.insertAdjacentHTML('beforeend', content);
};

