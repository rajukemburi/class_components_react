import { Component } from "react";


export class Random  extends Component{

    constructor(){
        super();
        this.state=({number:0})
        this.num=this.num.bind(this)
    }

    num(){
        const random_num=Math.floor(Math.random()*100)
        this.setState({number:random_num})
   }

    render(){
        return(
            <div style={{textAlign:"center",marginTop:"180px",marginLeft:"480px",backgroundColor:"brown",height:"250px",width:"600px",lineHeight:"60px",paddingBottom:"20px",borderRadius:"20px",boxShadow:"0px 0px 10px black"}}>
                <h1 style={{paddingTop:"30px"}}>Random Number :</h1>
                <div style={{backgroundColor:"white",width:"180px",marginLeft:"200px",borderRadius:"10px"}}>
                    <h1>{this.state.number}</h1>
                </div>
                <button  style={{marginRight:"20px",padding:"7px 10px 7px 10px",borderRadius:"10px"}}onClick={this.num}>Click</button>
            </div>
        )
    }
}