import React,{useState} from 'react'
import data from './data.json'
import ListShoes from './ListShoes'
import Detail from './Detail'

const index = () => {
  const [selectedShoe, setSelectedShoe] = useState(data[0])
  return (
    <div>
      <h1 className='text-center fw-light'>Shoes shop</h1>

      <ListShoes listShoes={data} setSelectedShoe={setSelectedShoe}/>
      <Detail shoe={selectedShoe}/>
    </div>
  )
}

export default index
