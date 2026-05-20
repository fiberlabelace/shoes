import React from 'react'
import Shoe from './Shoe'
const ListShoes = ({listShoes, setSelectedShoe}) => {
  const renderList = () => {
    return listShoes.map((shoe) =>{
      return <Shoe key={shoe.id} shoe={shoe} setSelectedShoe={setSelectedShoe}/>
    })
  }
  return (
    <div className='row'>
      {renderList()}
    </div>
  )
}

export default ListShoes
