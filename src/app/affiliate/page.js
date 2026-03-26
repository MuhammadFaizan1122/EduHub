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
    Icon
} from '@chakra-ui/react';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';

export default function AffiliatePage() {
    return (
        <>
            <Navbar />
            <Box as="section" bg="purple.50" py={20}>
                <Container maxW={'6xl'}>
                    <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10} align="center">
                        <Stack spacing={6}>
                            <Heading as="h1" fontSize={{ base: '3xl', md: '5xl' }} fontWeight={800}>
                                Share our courses and earn rewards
                            </Heading>
                            <Text fontSize="lg" color="gray.600">
                                Join the EduFlow Affiliate Program and earn commission on every new student you refer.
                            </Text>
                            <Button colorScheme="purple" size="lg" maxW="fit-content">
                                Join Now
                            </Button>
                        </Stack>
                        <Image src="/images/support.png" alt="Affiliate Hero" borderRadius="lg" />
                    </SimpleGrid>
                </Container>
            </Box>

            <Container maxW={'6xl'} py={16}>
                <Heading textAlign="center" mb={12}>Why partner with us?</Heading>
                <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
                    <Box textAlign="center">
                        <Heading size="md" mb={3}>Generous Commission</Heading>
                        <Text color="gray.600">Earn competitive commissions on every sale you generate through your affiliate links.</Text>
                    </Box>
                    <Box textAlign="center">
                        <Heading size="md" mb={3}>High Conversion</Heading>
                        <Text color="gray.600">Our courses are world-class and trusted by millions, making them easy to promote.</Text>
                    </Box>
                    <Box textAlign="center">
                        <Heading size="md" mb={3}>Real-time Tracking</Heading>
                        <Text color="gray.600">Access your personalized dashboard to track clicks, sales, and earnings in real-time.</Text>
                    </Box>
                </SimpleGrid>
            </Container>
            <Footer />
        </>
    );
}
