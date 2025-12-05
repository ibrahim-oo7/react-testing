import img from './logo.png';
function header(){
    let text1 = {
       textAlign:"center",
       color:"blue"
    }
    let text2 = {
       textAlign:"center",
    }
    let divv = {
       display:"flex",
       gap:"30px",
       justifyContent:"center",
       margin:"-20px"
    }
    return(
        <div >
            <center><img src={img} alt="" /></center>
            <h2 style={text1}>Lorem ipsum dolor sit amet.</h2>
            <h4 style={text2}>Lorem ipsum dolor sit amet.</h4>
            <div style={divv}>
                <p>acceuil</p>
                <p>about</p>
                <p>service</p>
            </div>
        </div>
        
    )
}
export default header;