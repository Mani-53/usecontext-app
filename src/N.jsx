import React from "react";
import Variable from "./MyContext";

function N() {
    var m = React.useContext(Variable)
    return (
        <div className="box">
            <h1>N component:{m}</h1>
        </div>
    )
}
export default N