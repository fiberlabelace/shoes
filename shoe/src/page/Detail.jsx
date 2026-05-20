import React from 'react'

const Detail = ({shoe}) => {
  return (
    <div className="modal fade" id="exampleModal" tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered modal-xl">
        <div className="modal-content">
            <div className="modal-header">
            <h1 className="modal-title fs-5" id="exampleModalLabel">Thong so ky thuat</h1>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
            </div>
            <div className="modal-body">
                <div className="row">
                    <div className="col-6">
                    <img className="card-img-top" src={shoe.image} alt="Title" />
                    </div>
                    <div className="col-6">
                    <div className="table-responsive">
                        <table className="table table-primary">
                        <tbody>
                            <tr className>
                            <td scope="row">Ma SP</td>
                            <td scope="row">{shoe.id}</td>
                            <td></td>
                            </tr>
                            <tr className>
                            <td scope="row">Ten san pham</td>
                            <td scope="row">{shoe.name}</td>
                            <td></td>
                            </tr>
                            <tr className>
                            <td scope="row">Alias SP</td>
                            <td scope="row">{shoe.alias}</td>
                            <td></td>
                            </tr>
                            <tr className>
                            <td scope="row">Ten san pham</td>
                            <td scope="row">{shoe.price}</td>
                            <td></td>
                            </tr>
                            <tr className>
                            <td scope="row">Mo ta san pham</td>
                            <td scope="row">{shoe.description}</td>
                            <td></td>
                            </tr>
                            <tr className>
                            <td scope="row">Tac dung SP</td>
                            <td scope="row">{shoe.shortDescription}</td>
                            <td></td>
                            </tr>
                            <tr className>
                            <td scope="row">So luong SP</td>
                            <td scope="row">{shoe.quantity}</td>
                            <td></td>
                            </tr>
                        </tbody>
                        </table>
                    </div>   
                    </div>
                </div>
            </div>
            <div className="modal-footer">
            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
            </div>
        </div>
        </div>
    </div>
  )
}

export default Detail
