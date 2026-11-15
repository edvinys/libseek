import PencilCard from "../../components/PencilCard.tsx";
import AppTable from "../../components/AppTable.tsx";
import {type JSX, useEffect, useState} from "react";
import type Book from "../../data/Book.ts";
import Caller, {type Result} from "../../API/Caller.ts";
import BookTable from "../../components/admin/BookTable.tsx";

export default function Dashboard()
{
    const [books, setBooks] = useState<Book[]>([]);

    useEffect(() =>
    {
        Caller.getBooks().then((result: Result<Book[]>) =>
        {
            if (result.ok)
                setBooks(result.fetchResult);
        })
    }, [])

    return (
        <>
            <h4 className="mb-4">Dashboard</h4>
            <PencilCard/>
            <BookTable books={books}/>
        </>
    )
}
