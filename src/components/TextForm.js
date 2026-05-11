import React, { useState } from 'react'

export default function TextForm(props) {
    const [text, setText] = useState("enter here");
    // setText("enter the new text here"); //correct way to change the state

    const handleUpClick = () => {
        console.log("uppercase was clicked");
        let newText = text.toUpperCase();
        setText(newText);
    }
    const handleOnChange = (event) => {
        console.log("onChange");
        setText(event.target.value);
    }
    const handleLowClick = () => {
        console.log("lowercase was clicked");
        let lowText = text.toLowerCase();
        setText(lowText);
    }
    const EditOnClick = () => {
        console.log("submitted");
        alert("response submitted");
        

    }
    const clearText = () => {
        console.log("the text is cleared");
        let cText = '';
        setText(cText);
    }
    const [mStyle, setMStyle] = useState(

        {
            color: 'black',
            backgroundColor: 'white',
        })
    const [btnchange, setBtnChange] = useState("Enable Dark mode")

    const dFunction = () => {
        console.log("clicked on dark mode");
        if (mStyle.color === 'black') {
            setMStyle({
                color: 'white',
                backgroundColor: 'black',

            })
            setBtnChange("Enable Light Mode");
        }
        else {
            setMStyle({
                color: 'black',
                backgroundColor: 'white',

            })
            setBtnChange("Enable Dark Mode")
        }
    }

    return (
        <>
            <div className="container">
                <h1>{props.heading} </h1>
                <div className="mb-3">

                    <textarea className="form-control" value={text} style={mStyle} onChange={handleOnChange} id="myBox" rows="8"></textarea>
                </div>
                <div className="d-flex gap-3" >
                    <button className="btn btn-primary" onClick={handleUpClick}> convert to uppercase </button>
                    <button className="btn btn-primary" onClick={handleLowClick}> convert to lowercase </button>
                    <button className="btn btn-primary" onClick={EditOnClick}> submit</button>
                    <button className="btn btn-primary" onClick={clearText}> Clear</button>
                    <button onClick={dFunction} type="button" className="btn btn-primary">{btnchange}</button>

                </div>
            </div>


            <div className="container" >
                <h1>Words and character counter</h1>
                <p>{text.split(" ").length} words and {text.length} characters</p>
            </div>
        </>
    )
}
