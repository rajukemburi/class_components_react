import { Component } from "react";



class Counter extends Component {

    constructor() {
        super();
        this.state = ({ count: 0 })
    }
    Range_increment() {
        if (this.state.count >= 0 && this.state.count <= 9) {
            this.setState({ count: this.state.count + 1 })
        }
    }

    Range_Decrement() {
        if (this.state.count >= 1 && this.state.count <= 10) {
            this.setState({ count: this.state.count - 1 })
        }
    }

    increment() {
        this.setState({ count: this.state.count + 1 })
    }
    Reset() {
        this.setState({ count: 0 })
    }
    decrement() {
        this.setState({ count: this.state.count - 1 })
    }




    render() {
        return (

            <div style={{marginTop:"170px",textAlign:"center"}}>
                <div>
                    <h2 style={{color:"violet",backgroundColor:"smokewhite",boxShadow:"0px 0px 5px black",height:"35px",width:"500px",marginLeft:"510px",borderRadius:"10px"}}>Counter App</h2>
                    <h3 style={{backgroundColor:"skyblue",height:"50px",width:"180px",marginLeft:"680px",marginTop:"50px",paddingTop:"15px",borderRadius:"10px",boxShadow:"0px 0px 10px black"}}>COUNT :   {this.state.count}</h3>
                </div>
                <div style={{display:"flex",gap:"20px",marginLeft:"420px",backgroundColor:"skyblue",height:"180px",width:"750px",paddingLeft:"0px",paddingRight:"0px",paddingTop:"50px",borderRadius:"20px",marginTop:"40px",boxShadow:"0px 0px 10px black"}}>
                <div style={{marginTop:"40px",marginLeft:"120px"}}>
                    <button style={{padding:"10px",borderRadius:"20px",backgroundColor:"greenyellow"}} onClick={() => this.Range_increment()}>Increment</button>
                    <button style={{padding:"10px",borderRadius:"20px",backgroundColor:"red"}} onClick={() => this.Range_Decrement()}>Decrement</button>
                </div>
                <div style={{marginTop:"40px"}}>
                    <button style={{padding:"10px",borderRadius:"20px",backgroundColor:"greenyellow"}}  onClick={() => this.increment()}>Range_Increment</button>
                    <button style={{padding:"10px",borderRadius:"20px"}}  onClick={() => this.Reset()}>Reset</button>
                    <button style={{padding:"10px",borderRadius:"20px",backgroundColor:"red"}}  onClick={() => this.decrement()}>Range_Decrement</button>
                </div>
                </div>

            </div>
        )



    }
}
export default Counter