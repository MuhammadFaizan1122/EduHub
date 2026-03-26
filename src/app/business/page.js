'use client'

import {
    Box,
    Heading,
    Container,
    Text,
    Button,
    Stack,
    SimpleGrid,
    Image,
    Flex,
    useColorModeValue
} from '@chakra-ui/react';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';

export default function BusinessPage() {
    return (
        <>
            <Navbar />
            <Box as="section" bg="gray.900" color="white" py={20}>
                <Container maxW={'6xl'}>
                    <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10} align="center">
                        <Stack spacing={6}>
                            <Heading as="h1" fontSize={{ base: '3xl', md: '5xl' }} fontWeight={800}>
                                Upskill your team with EduFlow Business
                            </Heading>
                            <Text fontSize="lg" color="gray.300">
                                Give your employees access to 22,000+ top-rated courses anytime, anywhere.
                            </Text>
                            <Button colorScheme="purple" size="lg" maxW="fit-content">
                                Get a Demo
                            </Button>
                        </Stack>
                        <Image src="/images/business_hero.png" alt="Business Hero" borderRadius="lg" />
                    </SimpleGrid>
                </Container>
            </Box>

            <Container maxW={'6xl'} py={16}>
                <Heading textAlign="center" mb={12}>Trusted by over 15,000 companies around the world</Heading>
                <SimpleGrid columns={{ base: 2, md: 5 }} spacing={8} opacity={0.6} filter="grayscale(1)">
                    {/* Logos placeholder */}
                    <Text fontWeight="bold">SAMSUNG</Text>
                    <Text fontWeight="bold">CISCO</Text>
                    <Text fontWeight="bold">ERICSSON</Text>
                    <Text fontWeight="bold">HEWLETT PACKARD</Text>
                    <Text fontWeight="bold">VOLKSWAGEN</Text>
                </SimpleGrid>
            </Container>
            <Footer />
        </>
    );
}
