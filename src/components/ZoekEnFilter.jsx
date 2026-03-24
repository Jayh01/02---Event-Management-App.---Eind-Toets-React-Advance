import { Box, Input, Flex, Text, Checkbox } from '@chakra-ui/react';
import { gebruikEvents } from '../context/EventsContext';

export const ZoekEnFilter = ({ zoekTekst, setZoekTekst, geselecteerdeCategorieen, setGeselecteerdeCategorieen }) => {
    const { categorieen } = gebruikEvents();

    // voeg een categorie toe aan de filter of verwijder
    const toggleCategorie = (catId) => {
        if (geselecteerdeCategorieen.includes(catId)) {
            setGeselecteerdeCategorieen(geselecteerdeCategorieen.filter((id) => id !== catId));
        } else {
            setGeselecteerdeCategorieen([...geselecteerdeCategorieen, catId]);
        }
    };

    return (
        <Box mb={6}>
            {/* zoekbalk */}
            <Input
                placeholder="Zoek een event op naam..."
                value={zoekTekst}
                onChange={(e) => setZoekTekst(e.target.value)}
                mb={4}
                size="lg"
                bg="white"
                color="black"
            />

            {/* categorie filter */}
            <Flex gap={4} flexWrap="wrap" align="center">
                <Text fontWeight="bold">Filter op categorie:</Text>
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
            </Flex>
        </Box>
    );
};
