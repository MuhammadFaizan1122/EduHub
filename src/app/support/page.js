'use client'

import {
    Box,
    Heading,
    Container,
    Text,
    Input,
    InputGroup,
    InputLeftElement,
    SimpleGrid,
    Icon,
    Stack,
    Button,
} from '@chakra-ui/react';
import { SearchIcon } from '@chakra-ui/icons';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';

export default function SupportPage() {
    return (
        <>
            <Navbar />
            <Box as="header" bg="gray.50" py={20}>
                <Container maxW="container.md" textAlign="center">
                    <Heading as="h1" mb={6}>How can we help?</Heading>
                    <InputGroup size="lg">
                        <InputLeftElement pointerEvents="none">
                            <SearchIcon color="gray.300" />
                        </InputLeftElement>
                        <Input placeholder="Search for help..." bg="white" borderRadius="full" />
                    </InputGroup>
                </Container>
            </Box>

            <Container maxW={'6xl'} py={16}>
                <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10} mb={20}>
                    <Box p={8} border="1px solid" borderColor="gray.200" borderRadius="xl" textAlign="center">
                        <Heading size="md" mb={3}>Account / Profile</Heading>
                        <Text color="gray.600">Manage your settings, password, and profile picture.</Text>
                    </Box>
                    <Box p={8} border="1px solid" borderColor="gray.200" borderRadius="xl" textAlign="center">
                        <Heading size="md" mb={3}>Billing & Payments</Heading>
                        <Text color="gray.600">Payment methods, refunds, and subscription management.</Text>
                    </Box>
                    <Box p={8} border="1px solid" borderColor="gray.200" borderRadius="xl" textAlign="center">
                        <Heading size="md" mb={3}>Course Taking</Heading>
                        <Text color="gray.600">Video player issues, quizzes, and certificates.</Text>
                    </Box>
                </SimpleGrid>

                <Box maxW="container.md" mx="auto">
                    <Heading size="lg" mb={8} textAlign="center">Frequently Asked Questions</Heading>
                    <Stack spacing={6}>
                        <Box>
                            <Heading size="sm" mb={2}>How do I download my certificate?</Heading>
                            <Text color="gray.600">Once you complete all lessons and pass the final quiz, a "Download PDF" button will appear in your profile page under 'My Certificates'.</Text>
                        </Box>
                        <Box>
                            <Heading size="sm" mb={2}>Can I get a refund?</Heading>
                            <Text color="gray.600">Yes, we offer a 30-day money-back guarantee on all courses if you haven't completed more than 50% of the content.</Text>
                        </Box>
                    </Stack>
                </Box>

                <Box mt={20} p={12} bg="brand.500" color="white" borderRadius="3xl" textAlign="center">
                    <Heading size="lg" mb={4}>Still need help?</Heading>
                    <Text mb={8}>Our support team is available 24/7 to assist you.</Text>
                    <Button colorScheme="whiteAlpha" variant="solid" bg="white" color="brand.500">Contact Us</Button>
                </Box>
            </Container>
            <Footer />
        </>
    );
}
