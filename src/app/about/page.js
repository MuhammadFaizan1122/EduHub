'use client'

import {
    Box,
    Heading,
    Container,
    Text,
    Stack,
    SimpleGrid,
    Divider,
} from '@chakra-ui/react';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';

export default function AboutPage() {
    return (
        <>
            <Navbar />
            <Box as="header" bg="brand.500" color="white" py={20}>
                <Container maxW="container.md" textAlign="center">
                    <Heading as="h1" fontSize="4xl" mb={4}>We share knowledge with the world</Heading>
                    <Text fontSize="lg">Whether you want to learn or to share what you know, you’ve come to the right place.</Text>
                </Container>
            </Box>

            <Container maxW="container.xl" py={16}>
                <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10}>
                    <Box>
                        <Heading size="lg" mb={4}>Our mission</Heading>
                        <Text fontSize="lg" color="gray.600">
                            To improve lives through learning. We believe that everyone should have access to high-quality education, regardless of their background or location.
                        </Text>
                    </Box>
                    <SimpleGrid columns={3} spacing={4} textAlign="center">
                        <Box>
                            <Heading color="brand.500">62M+</Heading>
                            <Text fontSize="sm">Learners</Text>
                        </Box>
                        <Box>
                            <Heading color="brand.500">70K+</Heading>
                            <Text fontSize="sm">Instructors</Text>
                        </Box>
                        <Box>
                            <Heading color="brand.500">210K+</Heading>
                            <Text fontSize="sm">Courses</Text>
                        </Box>
                    </SimpleGrid>
                </SimpleGrid>

                <Divider my={16} />

                <Heading textAlign="center" mb={12}>Our Values</Heading>
                <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
                    <Box p={6} bg="gray.50" borderRadius="xl">
                        <Heading size="md" mb={3}>Learner First</Heading>
                        <Text>We are dedicated to helping our students achieve their goals and reach their full potential.</Text>
                    </Box>
                    <Box p={6} bg="gray.50" borderRadius="xl">
                        <Heading size="md" mb={3}>Always Learning</Heading>
                        <Text>We believe in the power of continuous improvement and the importance of lifelong education.</Text>
                    </Box>
                    <Box p={6} bg="gray.50" borderRadius="xl">
                        <Heading size="md" mb={3}>Global Perspective</Heading>
                        <Text>We embrace diversity and strive to make a positive impact on a global scale.</Text>
                    </Box>
                </SimpleGrid>
            </Container>
            <Footer />
        </>
    );
}
