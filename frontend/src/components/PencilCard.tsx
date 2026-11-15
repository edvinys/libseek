import "react"
import {useEffect, useState} from "react";
import Caller, {type Result} from "../API/Caller.ts";

export default function PencilCard()
{
    const [countBooks, setCountBooks] = useState<number>(0);

    useEffect(() =>
    {
        void Caller.getCountOfBooks().then((result: Result<number>) =>
        {
            if (result.ok)
            {
                setCountBooks(result.fetchResult);
            }
            else
                console.log("Error after fetching count of books");
        })
    }, [])

    // <i className="icon-pencil primary font-large-2 float-left"></i>
    return (
        <div className="row">
            <div className="col-xl-3 col-sm-6 col-12">
                <div className="card">
                    <div className="card-content">
                        <div className="card-body">
                            <div className="media d-flex">
                                <div className="align-self-center">
                                    <img src="src/assets/book_stack.png" alt="" className="float-left"
                                         style={{width: 50}}></img>
                                </div>
                                <div className="ms-auto text-end">
                                    <h3>{countBooks}</h3>
                                    <span>Total books</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>);
}