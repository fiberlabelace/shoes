import React from 'react'

const Shoe = ({shoe, setSelectedShoe}) => {
  return (
    <div className="col-4">
        <div className="card">
            <img className="card-img-top"
            src = {shoe.image}
            alt = "image"/>
            <div className='card-body'>
                <h4 className="card-title">{shoe.name}</h4>
                <p>{shoe.price}$</p>
            </div>
            <button className="btn btn-dark fw-bold"
            data-bs-toggle="modal"  data-bs-target="#exampleModal"
             onClick={()=>{setSelectedShoe(shoe)}}>
              Xem chi tiet
            </button>
        </div>
    </div>
  )
}

export default Shoe
