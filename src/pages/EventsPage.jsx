import { useState } from 'react';
import { Box, Heading, SimpleGrid, Button, Flex, Text } from '@chakra-ui/react';
import { gebruikEvents } from '../context/EventsContext';
import { EventKaart } from '../components/EventKaart';
import { ZoekEnFilter } from '../components/ZoekEnFilter';
import { SkeletonLader } from '../components/SkeletonLader';
import { EventFormulier } from '../components/EventFormulier';

export const EventsPage = () => {
    const { events, isAanHetLaden } = gebruikEvents();

    // tekst in zoekbalk
    const [zoekTekst, setZoekTekst] = useState('');

    const [geselecteerdeCategorieen, setGeselecteerdeCategorieen] = useState([]);

    const [modalIsOpen, setModalIsOpen] = useState(false);

    const openModal = () => setModalIsOpen(true);
    const sluitModal = () => setModalIsOpen(false);

    // filter events op basis van zoektekst en geselecteerde categorieen
    const gefilterdeEvents = events.filter((event) => {
        // check of de naam overeenkomt
        const naamKlopt = event.title.toLowerCase().includes(zoekTekst.toLowerCase());

        // check of het event in een van de geselecteerde categorieen zit
        const categorieKlopt =
            geselecteerdeCategorieen.length === 0 ||
            geselecteerdeCategorieen.some((catId) => event.categoryIds.includes(catId));

        return naamKlopt && categorieKlopt;
    });

    return (
        <Box p={6} bg="gray.50" minH="calc(100vh - 70px)">
            <Flex justify="space-between" align="center" mb={6}>
                <Heading size="xl">Alle Events</Heading>
                <Button bg="#D4AF37" color="white" onClick={openModal}>
                    + Event Toevoegen
                </Button>
            </Flex>

            {/* zoekbalk en categorie filter */}
            <ZoekEnFilter
                zoekTekst={zoekTekst}
                setZoekTekst={setZoekTekst}
                geselecteerdeCategorieen={geselecteerdeCategorieen}
                setGeselecteerdeCategorieen={setGeselecteerdeCategorieen}
            />

            {/* laat skeleton zien tijdens laden */}
            {isAanHetLaden ? (
                <SkeletonLader />
            ) : gefilterdeEvents.length === 0 ? (
                // bericht als er geen events gevonden zijn
                <Text color="gray.500" textAlign="center" mt={10} fontSize="lg">
                    Geen events gevonden. Probeer een andere zoekopdracht.
                </Text>
            ) : (
                //  alle event kaartjes
                <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={6}>
                    {gefilterdeEvents.map((event) => (
                        <EventKaart key={event.id} event={event} />
                    ))}
                </SimpleGrid>
            )}

            {/* nieuw event toe te voegen */}
            <EventFormulier
                isOpen={modalIsOpen}
                sluitModal={sluitModal}
                eventOmTeBewerken={null}
            />
        </Box>
    );
};
