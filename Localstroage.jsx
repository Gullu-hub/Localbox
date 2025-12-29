import React, { useEffect, useState } from 'react'

export default function Localstroage(){
    const[state,setState]=useState({
        name:"",
        email:""
    })                     

    const[data,setData]=useState(()=>{
        var saveData=JSON.parse(localStorage.getItem("data"))
        return saveData||[]
    })

    const[editIndex,setEditIndex]=useState(null)

    useEffect(()=>{
        localStorage.setItem("data",JSON.stringify(data))
    },[data])

    function SubmitForm(e){
        e.preventDefault()

        if(editIndex !== null){
            const updatedData = [...data]
            updatedData[editIndex] = state
            setData(updatedData)
            setEditIndex(null)
        } else {
            setData([...data,state])
        }

        setState({ name:"", email:"" })
    }

    function DeleteItem(index){
        const filteredData = data.filter((_,i)=>i!==index)
        setData(filteredData)
    }

    function EditItem(index){
        setState(data[index])
        setEditIndex(index)
    }

  return(
    <div>
      <h1>LocalStorage</h1>

      <form onSubmit={SubmitForm}>
        <label>first name:</label>
        <input
          type="text"
          onChange={(e)=>setState({
            ...state,
            name:e.target.value
          })}
          value={state.name}
        />
        <br />

        <label>Email:</label>
        <input
          type="text"
          onChange={(e)=>setState({
            ...state,
            email:e.target.value
          })}
          value={state.email}
        />
        <br />

        <button type="submit">
          {editIndex !== null ? "Update" : "Submit"}
        </button>
      </form>

      {
        data.map((el,index)=>{
            return(
              <div key={index}>
                <li>{el.name}</li>
                <li>{el.email}</li>

                <button onClick={()=>EditItem(index)}>Edit</button>
                <button onClick={()=>DeleteItem(index)}>Delete</button>
                <hr />
              </div>
            )
        })
      }
    </div>
  )
}
