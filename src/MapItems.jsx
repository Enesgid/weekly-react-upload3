function MapItems(props) {
    return(
        <div className="box">
        <div className="box2">
            <h1>{props.title.toUpperCase()}</h1>
              <p>{props.note}</p>
              <small onClick={()=>{props.delete(props.id)}} id="delete" >Delete</small>
              <small>{props.Time}</small>
        </div>
              
        </div>
    )
}
export default MapItems;