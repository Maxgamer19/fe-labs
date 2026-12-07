import React from 'react'

// картка товару, всі дані приходять через props
function GoodsCard(props) {
  return (
    <div className="card">
      <img src={props.img} alt={props.name} />
      <h4>{props.name}</h4>
      <p className="price">{props.price.toLocaleString('uk-UA')} грн</p>
    </div>
  )
}

export default GoodsCard
