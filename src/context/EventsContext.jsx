import { createContext, useContext, useState, useEffect } from 'react';

// maak de context aan
const EventsContext = createContext();

export const EventsProvider = ({ children }) => {
    // hier bewaar ik alle events
    const [events, setEvents] = useState([]);

    // hier bewaar ik alle categorieen
    const [categorieen, setCategorieen] = useState([]);

    const [isAanHetLaden, setIsAanHetLaden] = useState(true);

    // functie haalt alle events op van server
    const haalEventsOp = async () => {
        setIsAanHetLaden(true);
        try {
            const antwoord = await fetch('http://localhost:3000/events');
            const data = await antwoord.json();
            setEvents(data);
        } catch (fout) {
            console.error('Kon events niet ophalen:', fout);
        }
        setIsAanHetLaden(false);
    };

    // functie haalt alle categorieen op van server
    const haalCategorieenOp = async () => {
        try {
            const antwoord = await fetch('http://localhost:3000/categories');
            const data = await antwoord.json();
            setCategorieen(data);
        } catch (fout) {
            console.error('Kon categorieen niet ophalen:', fout);
        }
    };

    useEffect(() => {
        haalEventsOp();
        haalCategorieenOp();
    }, []);

    return (
        <EventsContext.Provider value={{ events, categorieen, isAanHetLaden, haalEventsOp }}>
            {children}
        </EventsContext.Provider>
    );
};

export const gebruikEvents = () => useContext(EventsContext);
