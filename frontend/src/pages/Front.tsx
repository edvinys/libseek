import Login from "../components/Login.tsx";
import Typewriter from 'typewriter-effect';

export default function Front()
{
    return (
        <>
            <h1
                className="font-family-poppins-bold darker-green-color"
                style={{textAlign: 'center', marginTop: '100px', fontSize: '100px'}}>
                <Typewriter
                    options={{
                        strings: 'Reserve your <span class="bright-orange-color">book.</span>',
                        delay: 120,
                        cursor: '',
                        autoStart: true
                    }}/>
            </h1>
            {/*<h1 className="font-family-poppins-bold darker-green-color"*/}
            {/*    style={{*/}
            {/*        textAlign: "center",*/}
            {/*        marginTop: "100px",*/}
            {/*        fontSize: "100px"*/}
            {/*    }}>Reserve your <span className="bright-orange-color">book.</span></h1>*/}
            <div className={"shadow main-form"} style={{marginTop: "50px", marginLeft:"auto", marginRight:"auto"}}>
                <Login/>
            </div>
        </>)
}