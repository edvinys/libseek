import {type CSSProperties, useState} from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "@coreui/coreui/dist/css/coreui.min.css";
import {Button} from "react-bootstrap";

type SearchBarProps = {
    onSearch: (value: string) => void;
    onBadInputs: () => void;
    placeholder?: string;
    style?: CSSProperties
}

export default function SearchBarButton({onSearch, onBadInputs, placeholder = "Search...", style}: SearchBarProps)
{
    const [text, setText] = useState("");
    const [badInputMessage, setBadInputMessage] = useState("");

    function onBadInput(): void
    {
        onBadInputs();
        setBadInputMessage("Please enter something.");
        return;
    }

    return (
        <div className="container" style={style}>
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="search-container">
                        <input type="text"
                               className="form-control search-input"
                               placeholder={placeholder}
                               onChange={e => setText(e.target.value)}
                               onKeyDown={e =>
                               {
                                   if (e.key == "Enter")
                                   {
                                       if (text == "")
                                           onBadInput();
                                       else
                                       {
                                           onSearch(text);
                                           setBadInputMessage("");
                                       }
                                   }
                               }}/>
                        <Button type="button" variant={"outline-success"}
                                className="register-button mb-3 d-block mx-auto rounded-pill"
                                style={{marginTop: "10px", display: "flex", marginLeft: "auto", marginRight: "auto"}}
                                onClick={(e) =>
                                {
                                    if (text == "")
                                        onBadInput();
                                    else
                                    {
                                        onSearch(text);
                                        setBadInputMessage("");
                                    }
                                }}>
                            Search</Button>
                        <p id="badInputMessage" style={{textAlign: "center", color: "darkred"}}>{badInputMessage}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}