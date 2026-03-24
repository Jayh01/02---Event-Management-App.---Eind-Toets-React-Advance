import { Box, Heading, Text, Stack } from '@chakra-ui/react';

export const OverOnsPage = () => {
    return (
        <Box p={6} maxW="600px" mx="auto" mt={10}>
            <Heading size="xl" mb={6}>Over Ons</Heading>
            <Stack gap={4}>
                {/* melding dat de pagina nog in aanbouw is */}
                <Text fontSize="lg">
                     Deze pagina is nog in onderhoud
                </Text>
                <Text color="gray.600">
                   
                    Kom later nog eens terug!
                </Text>
            </Stack>
        </Box>
    );
};
