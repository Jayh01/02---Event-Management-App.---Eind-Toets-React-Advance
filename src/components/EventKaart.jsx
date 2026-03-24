import { Box, Image, Heading, Text, Badge, Flex, Stack } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { gebruikEvents } from '../context/EventsContext';

export const EventKaart = ({ event }) => {
    const navigeer = useNavigate();
    const { categorieen } = gebruikEvents();

    // hier zoek ik de namen van de categorieen die bij dit event horen
    const eventCategorieen = categorieen.filter((cat) =>
        event.categoryIds.includes(Number(cat.id))
    );

    const startDatum = new Date(event.startTime).toLocaleString('nl-NL');
    const eindDatum = new Date(event.endTime).toLocaleString('nl-NL');

    // als je op de kaart klikt ga je naar de detail pagina
    const klikOpKaart = () => {
        navigeer(`/event/${event.id}`);
    };

    return (
        <Box
            borderWidth="1px"
            borderRadius="lg"
            overflow="hidden"
            cursor="pointer"
            onClick={klikOpKaart}
            _hover={{ shadow: 'lg', transform: 'translateY(-2px)' }}
            transition="all 0.2s"
            bg="white"
        >
            <Image
                src={event.image}
                alt={event.title}
                height="200px"
                width="100%"
                objectFit="cover"
            />

            <Box p={4}>
                <Heading size="md" mb={2}>{event.title}</Heading>

                <Text color="gray.600" mb={3} lineClamp={2}>
                    {event.description}
                </Text>

                <Stack gap={1} mb={3}>
                    <Text fontSize="sm" color="gray.500">
                         Start: {startDatum}
                    </Text>
                    <Text fontSize="sm" color="gray.500">
                         Einde: {eindDatum}
                    </Text>
                </Stack>

                <Flex gap={2} flexWrap="wrap">
                    {eventCategorieen.map((cat) => (
                        <Badge key={cat.id} colorPalette="blue">
                            {cat.name}
                        </Badge>
                    ))}
                </Flex>
            </Box>
        </Box>
    );
};
