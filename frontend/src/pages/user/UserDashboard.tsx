import {Button, Card} from "react-bootstrap";
import useAuth from "../../auth/useAuth.ts";
import Text from '@carefully-coded/react-text-gradient';
import SearchBarButton from "../../components/SearchBarButton.tsx";
import BookSVG from "../../components/BookSVG.tsx";

export default function UserDashboard()
{
    const {user} = useAuth();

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

        <div className="main-form" style={{textAlign: "center"}}>
            <BookSVG bookText={"test"}/>
            Some quick example text to build on the card title and make up the
            bulk of the card's content.
        </div>
    </>
}