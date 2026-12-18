import useAuth from "../../auth/useAuth.ts";
import Text from '@carefully-coded/react-text-gradient';
import SearchBarButton from "../../components/SearchBarButton.tsx";
import BookSVG from "../../components/BookSVG.tsx";
import {type JSX, useEffect, useState} from "react";
import clock from "..//..//assets/icons/clock.svg"
import useGetReservations from "../../hooks/useGetReservations.ts";

export default function UserDashboard()
{
    const {user} = useAuth();
    const {reservations, loading} = useGetReservations(); // gets reservations

    function handleSearch(text: string)
    {

    }
    function formatDate(date: Date): string
    {
        let month = date.toLocaleString('default', { month: 'long' });
        let day = date.getDay();
        let year = date.getFullYear();

        return `${month} ${day}, ${year}`;
    }
    function handleBookRow() : JSX.Element[]
    {
        if (loading)
        {
            return Array.from({ length: 3 }, (_, index) => (
                <div key={`skeleton-${index}`} className="book-card">
                    <div className="skeleton skeleton-book" />
                </div>
            ));
        }
        return reservations.slice(0, 3).map((reservation): JSX.Element =>
        {
            return (<div key={reservation.book.title + reservation.book.authorName} className="book-card"
                         style={{textAlign: "center", alignItems: "center", position: "relative"}}>
                <BookSVG bookText={reservation.book.title + " " + reservation.book.authorName}/>
                <img src={clock} alt="Deadline" width={20} height={20}/>
                <h4>Return until: {formatDate(reservation.endDate)}</h4>
            </div>);
        });
    }

    return <div style={{marginLeft: "15rem"}}>
        {/* Welcome, ... */}
        <div style={{display: "flex", alignItems: "center", flexWrap: "wrap"}}>
            <p style={{marginTop:"3rem", fontSize: "3rem", fontFamily: "Poppins-Bold"}}>
                Welcome, {" "}
                <Text gradient={{ from: '#0F4C45', to: '#2A8C7E' }}
                      animateTo={{ from: '#2A8C7E', to: '#D6501E' }}
                      animate animateDuration={4000}> {user ? user.name : ""}</Text>
            </p>
            <SearchBarButton onSearch={(text) => handleSearch(text)}
                             onBadInputs={() => {}}
                             placeholder={"Search for a book"}
                             style={{width: "40%", marginTop: "7rem"}}/>
        </div>

        {/* Reservation row */}
        <div style={{display: "flex", gap: "40px"}}>
            {handleBookRow()}
        </div>

        {/* Available books */}
        <h3 style={{marginTop:"3rem", fontSize: "2rem", fontFamily: "Poppins-Bold"}}>
            Available books
        </h3>
        <div className="available-books-shelf">
        </div>

    </div>
}