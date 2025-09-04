import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getBookByIdApi, updateBookApi } from '../services/allApis'
import { toast } from 'react-toastify'

function Edit() {
  const {id} = useParams()
 const navigate =  useNavigate()
    const [bookDetails, setbookDetails] = useState(
          { bookId: "", title: "", author: "", isbn: "", pbYear: "", genre: "", copies: "" }
      )
   const [initialbookDetails, setinitialbookDetails] = useState(
          { bookId: "", title: "", author: "", isbn: "", pbYear: "", genre: "", copies: "" }
      )
  
      const handleReset = () => {
          setbookDetails(initialbookDetails)
      }  
      console.log(bookDetails);
      //console.log(id);
      

      //to get book details
      const getBookById = async()=>{
        const result = await getBookByIdApi(id)
        //console.log(result);
        if(result.status == 200){
          setbookDetails(result.data)
          setinitialbookDetails(result.data)
        }
        else{
          alert('Something went wrong!');
          
        }

        
      }
  
      const handleUpdate = async () => {
          const result = await updateBookApi(id,bookDetails)
          console.log(result);
          if (result.status == 200) {
              toast.success('Book Updated Successfully.')
             await getBookById()
             setTimeout(() => {
                  navigate('/')
                }, 2500);
          }
          else if (result.status == 401) {
              toast.warning(result.response.data)
          }
          else {
              alert('Something went wrong.')
          }
  
      }

      useEffect(()=>{
            getBookById()
          },[])
  return (
     <div>
            <div className="container d-flex justify-content-center p-5 w-100">
                <div className="bg-success-subtle shadow text-center p-5 rounded w-50">
                    <h4 className='fs-4 mb-4'>Update Book Form</h4>

                    <div className="mb-4">
                        <input type="text" placeholder='Book Id' value={bookDetails.bookId} onChange={(e) => { setbookDetails({ ...bookDetails, bookId: e.target.value }) }} className='form-control' />
                    </div>
                    <div className="mb-4">
                        <input type="text" placeholder='Title' value={bookDetails.title} onChange={(e) => { setbookDetails({ ...bookDetails, title: e.target.value }) }} className='form-control' />
                    </div>
                    <div className="mb-4">
                        <input type="text" placeholder='Author' value={bookDetails.author} onChange={(e) => { setbookDetails({ ...bookDetails, author: e.target.value }) }} className='form-control' />
                    </div>
                    <div className="mb-4">
                        <input type="text" placeholder='ISBN' value={bookDetails.isbn} onChange={(e) => { setbookDetails({ ...bookDetails, isbn: e.target.value }) }} className='form-control' />
                    </div>
                    <div className="mb-4">
                        <input type="number" placeholder='Published Year' value={bookDetails.pbYear} onChange={(e) => { setbookDetails({ ...bookDetails, pbYear: e.target.value }) }} className='form-control' />
                    </div>
                    <div className="mb-4">
                        <select className='form-select' value={bookDetails.genre} onChange={(e) => { setbookDetails({ ...bookDetails, genre: e.target.value }) }}>
                            <option value="">Choose the Genre</option>
                            <option value="Fantasy">Fantasy</option>
                            <option value="Autobiography/Biography">Autobiography/Biography</option>
                            <option value="Poetry">Poetry</option>
                            <option value="Thriller">Thriller</option>
                            <option value="Romance">Romance</option>
                            <option value="Self-Help">Self-Help</option>
                            <option value="Mystery">Mystery</option>
                            <option value="Study Guides">Study Guides</option>
                            <option value="Science Fiction">Science Fiction</option>


                        </select>
                    </div>
                    <div className="mb-4">
                        <input type="number" placeholder='Available Copies' value={bookDetails.copies} onChange={(e) => { setbookDetails({ ...bookDetails, copies: e.target.value }) }} className='form-control' />
                    </div>

                    <div className='d-flex'>
                        <button type='button' onClick={handleReset} className='btn btn-warning w-50 me-4'>Reset</button>
                        <button type='button' onClick={handleUpdate} className='btn btn-success w-50 me-4'>Update</button>
                    </div>
                </div>
            </div>
        </div>
  )
}

export default Edit