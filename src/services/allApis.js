import { commonApi } from "./commonApi"
import { serverUrl } from "./serverUrl"


//to add a book
export const addBookApi = async(reqBody)=>{
    return await commonApi('POST',`${serverUrl}/add-book`,reqBody)
}

//to get all books
export const getAllBooksApi = async (searchKey) =>{
    return await commonApi('GET',`${serverUrl}/get-books?search=${searchKey}`,)
}
//to get a books
export const getBookByIdApi = async (id) =>{
    return await commonApi('GET',`${serverUrl}/book/${id}`)
}

//to update a book
export const updateBookApi = async (id,reqBody) =>{
    return await commonApi('PUT',`${serverUrl}/update-book/${id}`,reqBody)
}

//to delete a books
export const deleteBookApi = async (id) =>{
    return await commonApi('DELETE',`${serverUrl}/delete-book/${id}`)
}
