import { Flex, Box, Heading, Link as ChakraLink } from '@chakra-ui/react';
import { Link } from 'react-router-dom';

export const Navigation = () => {
    return (
        // de navigatie balk bovenaan de pagina
        <Box bg="#D4AF37" px={6} py={4}>
            <Flex justify="space-between" align="center">
                <Heading size="md" color="white">
                    EventApp
                </Heading>

                <Flex gap={6} align="center">
                    <ChakraLink asChild color="white" fontWeight="bold">
                        <Link to="/">Events</Link>
                    </ChakraLink>
                    <ChakraLink asChild color="white" fontWeight="bold">
                        <Link to="/over-ons">Over Ons</Link>
                    </ChakraLink>
                </Flex>
            </Flex>
        </Box>
    );
};
