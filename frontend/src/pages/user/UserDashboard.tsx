import {Button, Card} from "react-bootstrap";
import useAuth from "../../auth/useAuth.ts";
import Text from '@carefully-coded/react-text-gradient';
import SearchBarButton from "../../components/SearchBarButton.tsx";
import BookSVG from "../../components/BookSVG.tsx";
import {JSX, useEffect, useState} from "react";
import Caller, {type Result} from "../../API/Caller.ts";
import {useNavigate} from "react-router-dom";
import type Reservation from "../../data/Reservation.ts";
import useNotification from "../../hooks/useNotification.ts";

export default function UserDashboard()
{
    const {user} = useAuth();
    const navigate = useNavigate();
    let {showNotification} = useNotification()
    const [reservations, setReservations] = useState<Reservation[]>([]);

    // on load
    useEffect(() =>
    {
        if (user == null || user == undefined)
            navigate("");

        async function getReservations() : Promise<void>
        {
            const result: Result<Reservation[]> = await Caller.getReservations(user);
            if (result.ok)
                setReservations(result.fetchResult);
            else
            {
                showNotification(result.error, 1500);
            }
        }
        void getReservations();
    }, []);

    console.log(reservations);

    function handleSearch(text: string)
    {

    }
    return <>
        <div style={{display: "flex", alignItems: "center", flexWrap: "wrap"}}>
            <h1 style={{marginLeft: "20rem", marginTop:"3rem", fontSize: "3rem", fontFamily: "Poppins-Bold"}}>
                Welcome, {" "}
                <Text gradient={{ from: '#0F4C45', to: '#2A8C7E' }}
                      animateTo={{ from: '#2A8C7E', to: '#D6501E' }}
                      animate animateDuration={4000}> {user ? user.name : ""}</Text>
            </h1>
            <SearchBarButton onSearch={(text) => handleSearch(text)}
                             onBadInputs={() => {}}
                             placeholder={"Search for a book"}
                             style={{width: "40%", marginTop: "7rem"}}/>
        </div>
        <div style={{
            display: "flex", gap: "40px"
        }}>
        {
            reservations.slice(0, 3).map((reservation): JSX.Element =>
            {
                return (<div className="main-form" style={{textAlign: "center", marginLeft:"5rem", position: "relative"}}>
                    <BookSVG bookText={reservation.book.title}/>
                    <h4>Return until: {reservation.endDate}</h4>
                </div>)
            })
        }
        </div>
    </>
}