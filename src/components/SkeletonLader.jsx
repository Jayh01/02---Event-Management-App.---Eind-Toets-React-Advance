import { SimpleGrid, Box, Skeleton, SkeletonText } from '@chakra-ui/react';

// dit component laat grijze blokjes zien terwijl de events laden
export const SkeletonLader = () => {
    const nepKaartjes = [1, 2, 3, 4, 5, 6];

    return (
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={6}>
            {nepKaartjes.map((nummer) => (
                <Box key={nummer} borderWidth="1px" borderRadius="lg" overflow="hidden">
                    {/* skeleton afbeelding */}
                    <Skeleton height="200px" />
                    <Box p={4}>
                        <SkeletonText noOfLines={4} gap="3" />
                    </Box>
                </Box>
            ))}
        </SimpleGrid>
    );
};
