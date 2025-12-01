import React from 'react'
import { Spinner } from "reactstrap";

const Loader = () => {
  return (
    <div className='row'
     style={{
      width: "20%",
      margin: "auto",
      display: "flex",
      justifyContent: "center",
      paddingTop: "1rem",
    }}
  >
    <Spinner color="dark"></Spinner>
  </div>
  )
}

export default Loader