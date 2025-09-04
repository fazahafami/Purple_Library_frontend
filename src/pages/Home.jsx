import { faPen, faTrash } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect, useState } from 'react'
import { deleteBookApi, getAllBooksApi } from '../services/allApis'
import { Link } from 'react-router-dom'
import Modal from 'react-bootstrap/Modal';
import { Button } from 'bootstrap'
import { toast } from 'react-toastify'


function Home() {
  const [allBooks, setallBooks] = useState([])
  const [tempArray, settempArray] = useState([])
  const [searchkey, setsearchkey] = useState('')
  const [deleteStatus, setdeleteStatus] = useState({})
  const [selectedBook, setselectedBook] = useState({})

   const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);



  //console.log(searchkey);
  //console.log(allBooks);

  //to display all books
  const getAllBooks = async () => {
    const result = await getAllBooksApi(searchkey)
    //console.log(result);
    if (result.status == 200) {
      setallBooks(result.data)
      settempArray(result.data)
    }
    else {
      alert('Something went Wrong.')
    }

  }

  //to filter books
  const filter = (data) => {
    if (data == 'no-filter') {
      setallBooks(tempArray)
    }
    else {
      setallBooks(tempArray.filter((book) => data.toLowerCase() == book.genre.toLowerCase()))
    }
  }

  //to delete a book
  const deleteBook = async ()=>{
     
   const result = await deleteBookApi(selectedBook._id)
    if(result.status ==200){
      setdeleteStatus(result.data)
      handleClose()
      toast.success('Delete Successfull.')
    }
    else if (result.status ==401){
      toast.error(result.response.data)
    }
    else{
      alert('Something went wrong.')
    }
    
  }

  useEffect(() => {
    getAllBooks()
  }, [searchkey,deleteStatus])


  return (
    <div>
      <div className="container p-4">
        <div className=' w-25'>
          <div className='mb-4 d-flex'>
            <input type="text" className='form-control' placeholder='Search by title or author' value={searchkey} onChange={(e) => setsearchkey(e.target.value)} />
            <button className='btn btn-success'>Search</button>
          </div>
        </div>
        <div className="row mt-5">
          <div className="col-md-2">
            <h4 className='mb-3'>Filters</h4>
            <div className='mb-3'>
              <input type="radio" id='Fantasy' name='filter' onClick={() => filter('Fantasy')} />
              <label htmlFor="Fantasy" className='ms-3'>Fantasy</label>
            </div>
            <div className='mb-3'>
              <input type="radio" id='Autobiography/Biography' name='filter' onClick={() => filter('Autobiography/Biography')} />
              <label htmlFor="Autobiography/Biography" className='ms-3'>Auto/Biography</label>
            </div>
            <div className='mb-3'>
              <input type="radio" id='Poetry' name='filter' onClick={() => filter('Poetry')} />
              <label htmlFor="Poetry" className='ms-3'>Poetry</label>
            </div>
            <div className='mb-3'>
              <input type="radio" id='Thriller' name='filter' onClick={() => filter('Thriller')} />
              <label htmlFor="Thriller" className='ms-3'>Thriller</label>
            </div>
            <div className='mb-3'>
              <input type="radio" id='Romance' name='filter' onClick={() => filter('Romance')} />
              <label htmlFor="Romance" className='ms-3'>Romance</label>
            </div>
            <div className='mb-3'>
              <input type="radio" id='Self-Help' name='filter' onClick={() => filter('Self-Help')} />
              <label htmlFor="Self-Help" className='ms-3'>Self-Help</label>
            </div>
            <div className='mb-3'>
              <input type="radio" id='Mystery' name='filter' onClick={() => filter('Mystery')} />
              <label htmlFor="Mystery" className='ms-3'>Mystery</label>
            </div>
            <div className='mb-3'>
              <input type="radio" id='Study Guides' name='filter' onClick={() => filter('Study Guides')} />
              <label htmlFor="Study Guides" className='ms-3'>Study Guides</label>
            </div>

            <div className='mb-3'>
              <input type="radio" id='Science Fiction' name='filter' onClick={() => filter('Science Fiction')} />
              <label htmlFor="Science Fiction" className='ms-3'>Science Fiction</label>
            </div>
            <div className='mb-3'>
              <input type="radio" id='Other' name='filter' onClick={() => filter('')} />
              <label htmlFor="Other" className='ms-3'>Other</label>
            </div>
            <div className='mb-3'>
              <input type="radio" id='no-filter' name='filter' onClick={() => filter('no-filter')} />
              <label htmlFor="no-filter" className='ms-3'>no-filter</label>
            </div>
          </div>
          <div className="col-md-10">
            <table className='table table-primary table-striped table-bordered'>
              <thead className='table table-dark'>
                <tr>
                  <th>Sl.No</th>
                  <th>Book Id</th>
                  <th>Title</th>
                  <th>Author</th>
                  <th>ISBN</th>
                  <th>Published Year</th>
                  <th>Genre</th>
                  <th>Available Copies</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {
                  allBooks?.length > 0 ?
                    allBooks?.map((book, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{book.bookId}</td>
                        <td>{book.title}</td>
                        <td>{book.author}</td>
                        <td>{book.isbn}</td>
                        <td>{book.pbYear}</td>
                        <td>{book.genre}</td>
                        <td>{book.copies}</td>
                        <td className="align-middle text-center">
                          <div className="d-flex justify-content-center align-items-center gap-2 h-100">
                            <Link to={`/update-book/${book._id}`}> <button className="btn btn-warning btn-sm px-2">
                              <FontAwesomeIcon icon={faPen} />
                            </button></Link>
                            <button className="btn btn-danger btn-sm px-2" onClick={()=>{setselectedBook(book);handleShow()}}>
                              <FontAwesomeIcon icon={faTrash} />
                            </button>
                          </div>
                        </td>

                      </tr>
                    ))
                    :
                    <tr>
                      <td colSpan={9}> No Books Found ...</td>
                    </tr>

                }
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* modal  */}
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to Delete <strong>{selectedBook.title}</strong> by <strong>{selectedBook.author}</strong> </Modal.Body>
        <Modal.Footer>
          <button type='button' className='btn btn-primary' onClick={handleClose}>
            No
          </button>
          <button type='button' className='btn btn-danger' onClick={deleteBook}>
            Delete
          </button>
        </Modal.Footer>
      </Modal>
    </div>
  )
}

export default Home