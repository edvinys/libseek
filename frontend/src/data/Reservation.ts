import type Book from "./Book.ts";
import {ReservationStatus} from "../enums/ReservationStatus.ts";

export default class Reservation
{
    public book : Book;
    public startDate : Date;
    public endDate: Date;
    public status : ReservationStatus = ReservationStatus.ACTIVE;

    constructor(book: Book, from : Date, to: Date, status : ReservationStatus)
    {
        this.book = book;
        this.startDate = from;
        this.endDate = to;
        this.status = status;
    }
}
