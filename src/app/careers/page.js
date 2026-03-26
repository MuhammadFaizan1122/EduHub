'use client'

import {
    Box,
    Heading,
    Container,
    Text,
    Stack,
    SimpleGrid,
    Button,
    Image,
    Badge,
} from '@chakra-ui/react';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';

export default function CareersPage() {
    return (
        <>
            <Navbar />
            <Box as="section" bg="gray.50" py={20}>
                <Container maxW={'6xl'}>
                    <Stack spacing={6} textAlign="center" mb={16}>
                        <Heading as="h1" fontSize={{ base: '3xl', md: '5xl' }} fontWeight={800}>
                            Change lives through learning
                        </Heading>
                        <Text fontSize="xl" color="gray.600" maxW="container.md" mx="auto">
                            We’re on a mission to improve lives through learning. Join us and help people around the world build the skills they need to succeed.
                        </Text>
                        <Button colorScheme="purple" size="lg" maxW="fit-content" mx="auto">
                            View Openings
                        </Button>
                    </Stack>
                    <Image src="/images/team.png" alt="EduFlow Team" borderRadius="2xl" boxShadow="2xl" />
                </Container>
            </Box>

            <Container maxW={'6xl'} py={16}>
                <Heading mb={10}>Why work at EduFlow?</Heading>
                <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
                    <Box>
                        <Heading size="md" mb={3}>Global Impact</Heading>
                        <Text color="gray.600">Your work will help millions of people around the world learn new skills and improve their lives.</Text>
                    </Box>
                    <Box>
                        <Heading size="md" mb={3}>Learning Culture</Heading>
                        <Text color="gray.600">We practice what we preach. Every employee gets a stipend for their own learning and development.</Text>
                    </Box>
                    <Box>
                        <Heading size="md" mb={3}>Remote Ready</Heading>
                        <Text color="gray.600">We have a flexible work policy that allows you to work from wherever you are most productive.</Text>
                    </Box>
                </SimpleGrid>
            </Container>
            <Footer />
        </>
    );
}
