import Caller, {type Result} from "../API/Caller.ts";
import type Reservation from "../data/Reservation.ts";
import useAuth from "../auth/useAuth.ts";
import {useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";
import useNotification from "./useNotification.ts";

export default function useGetReservations()
{
    const {user} = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState<boolean>(true);
    const [reservations, setReservations] = useState<Reservation[]>([]);
    const {showNotification} = useNotification();

    useEffect(() =>
    {
        async function getReservations() : Promise<void>
        {
            if (user == null)
            {
                navigate("");
                return;
            }

            const result: Result<Reservation[]> = await Caller.getReservations(user);
            if (result.ok)
            {
                let reservations: Reservation[] = result.fetchResult;
                reservations.forEach((res) =>
                {
                    res.endDate = new Date(res.endDate);
                    res.startDate = new Date(res.startDate);
                })
                setLoading(false);
                setReservations(result.fetchResult);
            }
            else
            {
                showNotification(result.error, 1500);
            }
        }

        void getReservations();
    }, [user, navigate]);

    return {reservations, loading};
}