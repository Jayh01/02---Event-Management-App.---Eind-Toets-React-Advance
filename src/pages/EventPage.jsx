import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Box,
    Heading,
    Text,
    Image,
    Badge,
    Flex,
    Button,
    Stack,
    Dialog,
    Portal,
} from '@chakra-ui/react';
import { gebruikEvents } from '../context/EventsContext';
import { EventFormulier } from '../components/EventFormulier';
import { toaster } from '../components/ui/toaster';

export const EventPage = () => {
    const { eventId } = useParams();
    const navigeer = useNavigate();
    const { events, categorieen, haalEventsOp } = gebruikEvents();

    const [bewerkModalIsOpen, setBewerkModalIsOpen] = useState(false);

    const [verwijderDialogIsOpen, setVerwijderDialogIsOpen] = useState(false);

    const [isAanHetVerwijderen, setIsAanHetVerwijderen] = useState(false);

    // zoek het event op via het id uit de url
    const event = events.find((e) => String(e.id) === String(eventId));

    // laat een foutmelding zien
    if (!event) {
        return (
            <Box p={6}>
                <Text fontSize="lg">Event niet gevonden.</Text>
                <Button mt={4} onClick={() => navigeer('/')}>
                    ← Terug naar events
                </Button>
            </Box>
        );
    }

    // zoek de categorie namen van event
    const eventCategorieen = categorieen.filter((cat) =>
        event.categoryIds.includes(Number(cat.id))
    );

    const startDatum = new Date(event.startTime).toLocaleString('nl-NL');
    const eindDatum = new Date(event.endTime).toLocaleString('nl-NL');

    // verwijder het event van de server
    const verwijderEvent = async () => {
        setIsAanHetVerwijderen(true);
        try {
            const antwoord = await fetch(`http://localhost:3000/events/${event.id}`, {
                method: 'DELETE',
            });

            if (!antwoord.ok) throw new Error('Verwijderen mislukt');

            toaster.create({
                title: 'Event verwijderd!',
                description: 'Het event is succesvol verwijderd.',
                type: 'success',
            });

            // herlaad events en ga terug naar de lijst
            await haalEventsOp();
            navigeer('/');
        } catch (fout) {
            toaster.create({
                title: 'Er ging iets mis!',
                description: fout.message,
                type: 'error',
            });
            setIsAanHetVerwijderen(false);
        }
    };

    return (
        <Box p={6} maxW="800px" mx="auto">
            {/* terug knop */}
            <Button variant="outline" onClick={() => navigeer('/')} mb={6}>
                ← Terug naar events
            </Button>

            {/* grote afbeelding van event */}
            <Image
                src={event.image}
                alt={event.title}
                width="100%"
                height="400px"
                objectFit="cover"
                borderRadius="lg"
                mb={6}
            />

            {/* titel van het event */}
            <Heading size="xl" mb={4}>{event.title}</Heading>

            {/* beschrijving */}
            <Text fontSize="lg" color="gray.700" mb={6}>
                {event.description}
            </Text>

            {/* start en eind tijden */}
            <Stack gap={2} mb={6}>
                <Text>
                    <strong> Start:</strong> {startDatum}
                </Text>
                <Text>
                    <strong> Einde:</strong> {eindDatum}
                </Text>
            </Stack>

            {/* categorie */}
            <Flex gap={2} mb={8} flexWrap="wrap">
                {eventCategorieen.map((cat) => (
                    <Badge key={cat.id} colorPalette="blue" size="lg">
                        {cat.name}
                    </Badge>
                ))}
            </Flex>

            {/* knoppen voor bewerken en verwijderen */}
            <Flex gap={4}>
                <Button colorPalette="blue" onClick={() => setBewerkModalIsOpen(true)}>
                     Bewerken
                </Button>
                <Button colorPalette="red" onClick={() => setVerwijderDialogIsOpen(true)}>
                     Verwijderen
                </Button>
            </Flex>

            {/* voor het bewerken van het event */}
            <EventFormulier
                isOpen={bewerkModalIsOpen}
                sluitModal={() => setBewerkModalIsOpen(false)}
                eventOmTeBewerken={event}
            />

            <Dialog.Root
                open={verwijderDialogIsOpen}
                onOpenChange={(details) => setVerwijderDialogIsOpen(details.open)}
            >
                <Portal>
                    <Dialog.Backdrop />
                    <Dialog.Positioner>
                        <Dialog.Content>
                            <Dialog.Header>
                                <Dialog.Title>Event verwijderen?</Dialog.Title>
                            </Dialog.Header>
                            <Dialog.Body>
                                <Text>
                                    Weet je zeker dat je <strong>{event.title}</strong> wilt verwijderen?
                                    Dit kan niet meer ongedaan worden gemaakt.
                                </Text>
                            </Dialog.Body>
                            <Dialog.Footer>
                                <Flex gap={3}>
                                    <Button
                                        variant="outline"
                                        onClick={() => setVerwijderDialogIsOpen(false)}
                                    >
                                        Nee, annuleren
                                    </Button>
                                    {/* ja knop verwijdert event */}
                                    <Button
                                        colorPalette="red"
                                        onClick={verwijderEvent}
                                        loading={isAanHetVerwijderen}
                                    >
                                        Ja, verwijderen
                                    </Button>
                                </Flex>
                            </Dialog.Footer>
                        </Dialog.Content>
                    </Dialog.Positioner>
                </Portal>
            </Dialog.Root>
        </Box>
    );
};
