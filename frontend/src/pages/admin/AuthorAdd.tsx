import {type SubmitEvent, useState} from "react";
import useNotification from "../../hooks/useNotification.ts";
import type {Variant} from "react-bootstrap/cjs/types";
import type Author from "../../data/Author.ts";
import Caller, {type Result} from "../../API/Caller.ts";
import AppForm from "../../forms/AppForm.tsx";
import InfoAlert from "../../components/InfoAlert.tsx";

export default function AuthorAdd()
{
    const [validated, setValidated] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [date, setDate] = useState<Date | null>(null);
    const {notificationVisible, showNotification, notificationText} = useNotification();
    const [notificationVariant, setNotificationVariant] = useState<Variant>("");

    const handleSubmit = (event: SubmitEvent<HTMLFormElement>): void =>
    {
        // validity logic
        const form = event.currentTarget;
        event.preventDefault();
        setValidated(true);
        if (!form.checkValidity())
        {
            return;
        }

        // try to add author
        setIsLoading(true);
        const data = new FormData(form);
        const author: Author =
            {
                id: null,
                name: String(data.get("authorName") ?? ""),
                surname: String(data.get("authorSurname") ?? ""),
                birthdate: date
            }
        void addAuthor();

        async function addAuthor(): Promise<void>
        {
            const result: Result = await Caller.addAuthor(author);
            if (result.ok)
            {
                setNotificationVariant("success");
                showNotification("Successfully added", 1500);
                setIsLoading(false);
                return;
            }

            setNotificationVariant("danger");
            showNotification("Could not add. " + result.error, 1500);
            setIsLoading(false);
        }
    }

    return <>
        <h4 className="mb-4">Author add</h4>
        <div style={{width: "50%", marginLeft: "auto", marginRight: "auto"}}>
            <AppForm onSubmit={handleSubmit}
                     validated={validated}
                     buttonLabel="Add author"
                     isLoading={isLoading}
                     hideDateRange={false}
                     onDateChange={(date: Date | null) =>
                     {
                         setDate(date)
                     }}>
                <AppForm.Check
                    label="Author name"
                    id="authorName"
                    feedback="Please enter the authors name."
                    required={true}
                    placeholder="John"/>
                <AppForm.Check label="Author surname"
                               id="authorSurname"
                               feedback={"Please enter the authors surname."}
                               required={true}
                               placeholder="Doe"/>
            </AppForm>
            <InfoAlert text={notificationText} visible={notificationVisible} variant={notificationVariant}/>
        </div>
    </>
}