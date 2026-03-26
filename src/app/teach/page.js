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
    Flex
} from '@chakra-ui/react';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';

export default function TeachPage() {
    return (
        <>
            <Navbar />
            <Box as="section" py={20}>
                <Container maxW={'6xl'}>
                    <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10} align="center">
                        <Image src="/images/instructor.png" alt="Instructor" borderRadius="lg" />
                        <Stack spacing={6}>
                            <Heading as="h1" fontSize={{ base: '3xl', md: '5xl' }} fontWeight={800}>
                                Come teach with us
                            </Heading>
                            <Text fontSize="lg" color="gray.600">
                                Become an instructor and change lives — including your own. Share your expertise with the world's largest online learning community.
                            </Text>
                            <Button colorScheme="purple" size="lg" maxW="fit-content">
                                Get Started
                            </Button>
                        </Stack>
                    </SimpleGrid>
                </Container>
            </Box>
            <Footer />
        </>
    );
}
