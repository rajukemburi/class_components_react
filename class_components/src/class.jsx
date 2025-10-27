import { Component } from "react";



// Assignment_3

export class ClassComponent extends Component {
    constructor() {
        super();
        this.state = { message1: "Hello...!!!", message2: "Welcome" };
        this.question=this.askQuestion.bind(this)
        this.Answer=this.getAnswer.bind(this)
    }

    askQuestion() {
        console.log("clicked")
        this.setState({ message1: "Hi what are you doing...?" })
        console.log(this.state.message1)
    }

    getAnswer() {
        console.log("again clicked")
        this.setState({ message2: "I am writing some React code" })
        console.log(this.state.message2)
    }
    render() {
        return <div style={{ display:"flex",gap:"50px",marginLeft:"25px",marginTop:"70px",backgroundColor:"smokewhite",boxShadow:"0px 0px 5px black",paddingLeft:"520px",height:"170px",marginRight:"20px",borderRadius:"10px"}}>
            <div>
                <p>Question...?</p>
                <h2>{this.state.message1}</h2>
                {/* <button  onClick={() => this.askQuestion()}>Question</button> */}
                <button style={{padding:"3px",borderRadius:"10px"}} onClick={this.question}>Question</button>
            </div>
            <div>
                <p>Answer:</p>
                <h2>{this.state.message2}</h2>
                {/* <button   onClick={() => this.getAnswer()}>Answer</button> */}
                <button style={{padding:"3px",borderRadius:"10px"}} onClick={this.Answer}>Answer</button>
            </div>

        </div>
    }
}





