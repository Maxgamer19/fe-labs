import React from 'react'
import Header from './components/Header'
import Content from './components/Content'
import GoodsCard from './components/GoodsCard'

// товари для галереї (завдання 2)
const goods = [
  { id: 1, name: 'Навушники AirPods Max', price: 22499, img: 'goods/airpods-max.webp' },
  { id: 2, name: 'Навушники AirPods', price: 5299, img: 'goods/airpods.webp' },
  { id: 3, name: 'Навушники Beats Flex', price: 1999, img: 'goods/beats-flex.webp' },
  { id: 4, name: 'Ноутбук MacBook Pro 14"', price: 81999, img: 'goods/macbook.webp' },
  { id: 5, name: 'Ноутбук Asus Zenbook Pro', price: 73999, img: 'goods/zenbook.webp' },
  { id: 6, name: 'Годинник Apple Watch 4', price: 14299, img: 'goods/apple-watch.webp' }
]

function App() {
  return (
    <div className="app">
      {/* Завдання 1 - лаба 4 на React */}
      <Header />
      <Content />

      <hr />

      {/* Завдання 2 - галерея товарів */}
      <h2>Галерея товарів</h2>
      <div className="gallery">
        {goods.map((item) => (
          <GoodsCard key={item.id} name={item.name} price={item.price} img={item.img} />
        ))}
      </div>
    </div>
  )
}

export default App
