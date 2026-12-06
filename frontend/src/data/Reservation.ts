import type Book from "./Book.ts";
import {ReservationStatus} from "../enums/ReservationStatus.ts";

export default class Reservation
{
    public book : Book;
    public from : Date;
    public to: Date;
    public status : ReservationStatus = ReservationStatus.ACTIVE;

    constructor(book: Book, from : Date, to: Date, status : ReservationStatus)
    {
        this.book = book;
        this.from = from;
        this.to = to;
        this.status = status;
    }
}
