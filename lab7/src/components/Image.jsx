import React from 'react'

// розмір картинки приходить через props з компонента Content
function Image(props) {
  return (
    <a href="https://khersonline.net/" target="_blank">
      <img src="img/kherson.jpg" alt="Фото міста Херсон" width={props.width} />
    </a>
  )
}

export default Image
