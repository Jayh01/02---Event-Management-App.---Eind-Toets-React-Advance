import { useState, useEffect } from 'react';
import {
    Dialog,
    Portal,
    Button,
    Input,
    Textarea,
    Stack,
    Box,
    Text,
    Flex,
    Checkbox,
} from '@chakra-ui/react';
import { gebruikEvents } from '../context/EventsContext';
import { toaster } from './ui/toaster';

export const EventFormulier = ({ isOpen, sluitModal, eventOmTeBewerken }) => {
    const { categorieen, haalEventsOp } = gebruikEvents();

    // alle velden van het formulier
    const [titel, setTitel] = useState('');
    const [beschrijving, setBeschrijving] = useState('');
    const [afbeelding, setAfbeelding] = useState('');
    const [locatie, setLocatie] = useState('');
    const [startTijd, setStartTijd] = useState('');
    const [eindTijd, setEindTijd] = useState('');
    const [geselecteerdeCategorieen, setGeselecteerdeCategorieen] = useState([]);

    const [isAanHetOpslaan, setIsAanHetOpslaan] = useState(false);

    // deze functie zet een tijd om naar het goede formaat
    const maakTijdOp = (tijdString) => {
        if (!tijdString) return '';
        return tijdString.slice(0, 16);
    };

  
    useEffect(() => {
        if (eventOmTeBewerken) {
            // bewerken van bestaand event, vul het formulier in
            setTitel(eventOmTeBewerken.title);
            setBeschrijving(eventOmTeBewerken.description);
            setAfbeelding(eventOmTeBewerken.image);
            setLocatie(eventOmTeBewerken.location || '');
            setStartTijd(maakTijdOp(eventOmTeBewerken.startTime));
            setEindTijd(maakTijdOp(eventOmTeBewerken.endTime));
            setGeselecteerdeCategorieen(eventOmTeBewerken.categoryIds);
        } else {
            // leeg formulier
            setTitel('');
            setBeschrijving('');
            setAfbeelding('');
            setLocatie('');
            setStartTijd('');
            setEindTijd('');
            setGeselecteerdeCategorieen([]);
        }
    }, [eventOmTeBewerken, isOpen]);

    const toggleCategorie = (catId) => {
        if (geselecteerdeCategorieen.includes(catId)) {
            setGeselecteerdeCategorieen(geselecteerdeCategorieen.filter((id) => id !== catId));
        } else {
            setGeselecteerdeCategorieen([...geselecteerdeCategorieen, catId]);
        }
    };

    // sla het event op in de server
    const slaEventOp = async (e) => {
        e.preventDefault();

        // check of alle velden zijn ingevuld
        if (!titel || !beschrijving || !afbeelding || !startTijd || !eindTijd || geselecteerdeCategorieen.length === 0) {
            toaster.create({
                title: 'Vul alle velden in!',
                description: 'Alle velden met een * zijn verplicht.',
                type: 'error',
            });
            return;
        }

        setIsAanHetOpslaan(true);

        // maak het object aan om naar de server te sturen
        const eventData = {
            title: titel,
            description: beschrijving,
            image: afbeelding,
            location: locatie,
            startTime: startTijd,
            endTime: eindTijd,
            categoryIds: geselecteerdeCategorieen,
        };

        try {
            if (eventOmTeBewerken) {
                // stuur een request om het event te bewerken
                const antwoord = await fetch(`http://localhost:3000/events/${eventOmTeBewerken.id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(eventData),
                });
                if (!antwoord.ok) throw new Error('Bewerken mislukt');

                toaster.create({
                    title: 'Event bijgewerkt!',
                    description: 'De wijzigingen zijn opgeslagen.',
                    type: 'success',
                });
            } else {
                // stuur een request om een nieuw event toe te voegen
                const antwoord = await fetch('http://localhost:3000/events', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(eventData),
                });
                if (!antwoord.ok) throw new Error('Toevoegen mislukt');

                toaster.create({
                    title: 'Event toegevoegd!',
                    description: 'Het nieuwe event staat nu in de lijst.',
                    type: 'success',
                });
            }

            await haalEventsOp();
            sluitModal();
        } catch (fout) {
            toaster.create({
                title: 'Er ging iets mis!',
                description: fout.message,
                type: 'error',
            });
        }

        setIsAanHetOpslaan(false);
    };

    return (
        <Dialog.Root
            open={isOpen}
            onOpenChange={(details) => {
                if (!details.open) sluitModal();
            }}
            size="lg"
        >
            <Portal>
                <Dialog.Backdrop />
                <Dialog.Positioner>
                    <Dialog.Content>
                        <Dialog.Header>
                            <Dialog.Title>
                                {/* laat titel zien afhankelijk van toevoegen of bewerken */}
                                {eventOmTeBewerken ? 'Event Bewerken' : 'Nieuw Event Toevoegen'}
                            </Dialog.Title>
                        </Dialog.Header>

                        <Dialog.Body>
                            {/* het formulier */}
                            <form id="event-formulier" onSubmit={slaEventOp}>
                                <Stack gap={4}>
                                    {/* titel veld */}
                                    <Box>
                                        <Text fontWeight="semibold" mb={1}>Titel *</Text>
                                        <Input
                                            value={titel}
                                            onChange={(e) => setTitel(e.target.value)}
                                            placeholder="Naam van het event"
                                            required
                                        />
                                    </Box>

                                    {/* beschrijving veld */}
                                    <Box>
                                        <Text fontWeight="semibold" mb={1}>Beschrijving *</Text>
                                        <Textarea
                                            value={beschrijving}
                                            onChange={(e) => setBeschrijving(e.target.value)}
                                            placeholder="Vertel iets over het event"
                                            required
                                        />
                                    </Box>

                                    <Box>
                                        <Text fontWeight="semibold" mb={1}>Afbeelding URL *</Text>
                                        <Input
                                            value={afbeelding}
                                            onChange={(e) => setAfbeelding(e.target.value)}
                                            placeholder="https://..."
                                            required
                                        />
                                    </Box>

                                    <Box>
                                        <Text fontWeight="semibold" mb={1}>Locatie</Text>
                                        <Input
                                            value={locatie}
                                            onChange={(e) => setLocatie(e.target.value)}
                                            placeholder="Waar is het event?"
                                        />
                                    </Box>

                                    <Box>
                                        <Text fontWeight="semibold" mb={1}>Start Tijd *</Text>
                                        <Input
                                            type="datetime-local"
                                            value={startTijd}
                                            onChange={(e) => setStartTijd(e.target.value)}
                                            required
                                        />
                                    </Box>

                                    <Box>
                                        <Text fontWeight="semibold" mb={1}>Eind Tijd *</Text>
                                        <Input
                                            type="datetime-local"
                                            value={eindTijd}
                                            onChange={(e) => setEindTijd(e.target.value)}
                                            required
                                        />
                                    </Box>

                                    {/* categorieen kiezen */}
                                    <Box>
                                        <Text fontWeight="semibold" mb={2}>Categorieen *</Text>
                                        <Stack gap={2}>
                                            {categorieen.map((cat) => (
                                                <Checkbox.Root
                                                    key={cat.id}
                                                    checked={geselecteerdeCategorieen.includes(Number(cat.id))}
                                                    onCheckedChange={() => toggleCategorie(Number(cat.id))}
                                                >
                                                    <Checkbox.HiddenInput />
                                                    <Checkbox.Control>
                                                        <Checkbox.Indicator />
                                                    </Checkbox.Control>
                                                    <Checkbox.Label>{cat.name}</Checkbox.Label>
                                                </Checkbox.Root>
                                            ))}
                                        </Stack>
                                    </Box>
                                </Stack>
                            </form>
                        </Dialog.Body>

                        <Dialog.Footer>
                            <Flex gap={3}>
                                <Button variant="outline" onClick={sluitModal}>
                                    Annuleren
                                </Button>
                                <Button
                                    colorPalette="blue"
                                    type="submit"
                                    form="event-formulier"
                                    loading={isAanHetOpslaan}
                                >
                                    {eventOmTeBewerken ? 'Opslaan' : 'Toevoegen'}
                                </Button>
                            </Flex>
                        </Dialog.Footer>
                    </Dialog.Content>
                </Dialog.Positioner>
            </Portal>
        </Dialog.Root>
    );
};
