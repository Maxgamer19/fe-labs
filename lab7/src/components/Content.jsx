import React from 'react'
import Image from './Image'

// Варіант 2: елемент (2 mod 10) + 1 = 3 і наступний за ним (4)
class Content extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      el3Color: 0, // 0 - без кольору, 1 і 2 - кольори, що чергуються
      el4Color: 0,
      showImage: true,
      imageWidth: 600
    }
  }

  // клік по 3-му елементу
  handleEl3 = () => {
    this.setState({ el3Color: this.state.el3Color === 1 ? 2 : 1 })
  }

  // клік по 4-му елементу
  handleEl4 = () => {
    this.setState({ el4Color: this.state.el4Color === 1 ? 2 : 1 })
  }

  addImage = () => {
    if (this.state.showImage) {
      alert('Зображення вже є на сторінці')
      return
    }
    this.setState({ showImage: true, imageWidth: 600 })
  }

  biggerImage = () => {
    if (!this.state.showImage) {
      alert('Спочатку додайте зображення')
      return
    }
    this.setState({ imageWidth: this.state.imageWidth + 50 })
  }

  smallerImage = () => {
    if (!this.state.showImage) {
      alert('Спочатку додайте зображення')
      return
    }
    if (this.state.imageWidth - 50 >= 100) {
      this.setState({ imageWidth: this.state.imageWidth - 50 })
    }
  }

  deleteImage = () => {
    this.setState({ showImage: false })
  }

  render() {
    // кольори міняються в залежності від стану
    let el3Style = {}
    if (this.state.el3Color === 1) el3Style = { backgroundColor: 'blue', color: 'white' }
    if (this.state.el3Color === 2) el3Style = { backgroundColor: 'yellow', color: 'black' }

    let el4Style = {}
    if (this.state.el4Color === 1) el4Style = { backgroundColor: 'green', color: 'white' }
    if (this.state.el4Color === 2) el4Style = { backgroundColor: 'orange', color: 'black' }

    return (
      <main>
        <p>Дата та місце народження: 6 січня 2007 року, м. Харцизьк</p>

        <p className="clickable" style={el3Style} onClick={this.handleEl3}>
          Освіта: загальноосвітня школа №41, м. Харцизьк;<br />
          НТУУ "КПІ ім. Ігоря Сікорського", м. Київ (група ІА-42)
        </p>

        <p className="clickable" style={el4Style} onClick={this.handleEl4}>Мої хобі:</p>
        <ul>
          <li>Геймдев</li>
          <li>Настільний теніс</li>
          <li>Волейбол</li>
        </ul>

        <p>Улюблені фільми:</p>
        <ol>
          <li>"Інтерстеллар", 2014</li>
          <li>"Шоу Трумана", 1998</li>
          <li>"Втеча з Шоушенка", 1994</li>
        </ol>

        <p>
          Херсон - місто на півдні України, яке стоїть на правому березі Дніпра, недалеко від
          Чорного моря. Мені Херсон запам'ятався як дуже теплий і затишний: багато сонця, зелені
          вулиці, набережна біля Дніпра, де приємно гуляти ввечері. Взагалом багато хороших
          спогадів пов'язаних з цим містом.
        </p>

        {this.state.showImage && <Image width={this.state.imageWidth} />}

        <div className="buttons">
          <button className="btn-add" onClick={this.addImage}>Додати</button>
          <button className="btn-bigger" onClick={this.biggerImage}>Збільшити</button>
          <button className="btn-smaller" onClick={this.smallerImage}>Зменшити</button>
          <button className="btn-delete" onClick={this.deleteImage}>Видалити</button>
        </div>
      </main>
    )
  }
}

export default Content
