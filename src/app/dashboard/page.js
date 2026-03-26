'use client'

import {
    Box,
    Heading,
    Container,
    SimpleGrid,
    Text,
    Stack,
} from '@chakra-ui/react';
import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import CourseCard from '@/components/CourseCard/CourseCard';
import { api } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

import { Spinner, Center } from '@chakra-ui/react';

export default function DashboardPage() {
    const { user, token, loading: authLoading } = useAuth();
    const [myCourses, setMyCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!token) return;
        api.get('/subscriptions/my-library', token)
            .then(data => {
                setMyCourses(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [token]);

    if (authLoading) return (
        <Box minH="100vh" display="flex" flexDirection="column">
            <Navbar />
            <Center flex="1">
                <Spinner color="purple.500" size="xl" />
            </Center>
            <Footer />
        </Box>
    );

    if (!user) return <Container py={20}><Text>Please log in.</Text></Container>;

    return (
        <Box minH="100vh" display="flex" flexDirection="column">
            <Navbar />
            <Container maxW="container.xl" py={12} flex="1">
                <Stack spacing={4} mb={10}>
                    <Heading as="h1" fontSize="3xl" fontWeight={800}>
                        Welcome back, {user.email}
                    </Heading>
                    <Text color="gray.600">
                        Continue learning where you left off.
                    </Text>
                </Stack>

                <Heading as="h2" fontSize="xl" mb={6}>My Learning</Heading>

                {loading ? (
                    <Text>Loading your courses...</Text>
                ) : (
                    <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing={6}>
                        {myCourses.length > 0 ? (
                            myCourses.map(sub => (
                                <CourseCard
                                    key={sub.courseId}
                                    course={{ id: sub.courseId, title: sub.courseTitle, price: 0 }}
                                />
                            ))
                        ) : (
                            <Box p={10} textAlign="center" bg="gray.50" borderRadius="md" w="full">
                                <Text>You haven&apos;t enrolled in any courses yet.</Text>
                            </Box>
                        )}
                    </SimpleGrid>
                )}
            </Container>
            <Footer />
        </Box>
    );
}
