'use client'

import {
    Box,
    Heading,
    Container,
    Text,
    SimpleGrid,
    Image,
    Stack,
    Link as ChakraLink,
} from '@chakra-ui/react';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';

export default function BlogPage() {
    return (
        <>
            <Navbar />
            <Box as="section" py={20} borderBottom="1px solid" borderColor="gray.200">
                <Container maxW={'6xl'}>
                    <Heading as="h1" fontSize="4xl" mb={10}>The EduFlow Blog</Heading>
                    <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10}>
                        <Box>
                            <Image src="/images/support.png" alt="Featured Post" borderRadius="xl" mb={6} />
                            <Stack spacing={4}>
                                <Text color="brand.500" fontWeight="bold" fontSize="sm">PRODUCT NEWS</Text>
                                <Heading size="lg">Introducing AI-Powered Learning Paths</Heading>
                                <Text color="gray.600">We're excited to announce a new way to learn on EduFlow, powered by the latest in artificial intelligence...</Text>
                            </Stack>
                        </Box>
                        <Stack spacing={8}>
                            {[1, 2, 3].map(i => (
                                <SimpleGrid key={i} columns={2} spacing={4} align="center">
                                    <Image src="/images/business_hero.png" borderRadius="md" h="100px" objectFit="cover" />
                                    <Stack spacing={1}>
                                        <Text fontSize="xs" color="gray.500">MARCH 26, 2026</Text>
                                        <Heading size="sm">How to maintain motivation while learning online</Heading>
                                    </Stack>
                                </SimpleGrid>
                            ))}
                        </Stack>
                    </SimpleGrid>
                </Container>
            </Box>
            <Footer />
        </>
    );
}
