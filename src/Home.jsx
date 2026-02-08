
import { useState } from "react";
import MapItems from "./MapItems";
function Home(){  
    const [name,setName] = useState({title: '', note:'' });
    const [item , setItem] = useState([]);
    const [error,setError] = useState('');
   

 function logChange(e){

 const {value,name} =e.target;
 setName(
    prev=>{
     return{
        ...prev,[name]:value
     }
    }
 )
}
function addItem() {
    if(name.title.trim() === '' || name.note.trim() === ''){
        setError('You must fill all the fields before you continue');

        return;
       
    }
     setError('');

  
    const newItem = {
        title:name.title,
        note:name.note,
        time: new Date().toLocaleTimeString()
    }
        setItem(
        prev=>{
            return [...prev,newItem]
      }
      
    );


    setName({
        title:'',
        note: ''
    });
    
  
    }
    function deleteNote(id) {
        setItem(
           ( prev)=>{
                   return (prev.filter((listItems,index)=>{
                        return(index !==id)}
                )
            )
        }
    )
 }

    
    return(
        <>
            <div className="container">
                <div className="container2">
                    <input type="text" className="input" placeholder="Title"  onChange={logChange} name="title" value={name.title}/>
                    
                    <textarea name="note" id="" cols="44" rows="10" placeholder="Take a Note here" onChange={logChange}  value={name.note}></textarea>
                    {error && <p className="error">{error}</p>}
                    <button onClick={addItem}>Add</button>
               </div>
               
             </div>
             <div>
             {item.map((Items,index) =>{
                    return [
                        <MapItems
                            delete ={deleteNote}
                            key ={index}
                            id = {index}
                            title ={Items.title}
                            note = {Items.note}
                            Time ={Items.time}
                        />
                     
                    ]
                }
             )}
               
             </div>
        </>
    )
}
export default Home;