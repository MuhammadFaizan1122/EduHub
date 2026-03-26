'use client'

import {
    Box,
    Heading,
    Container,
    SimpleGrid,
    Text,
    Stack,
    Button,
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalFooter,
    ModalBody,
    ModalCloseButton,
    useDisclosure,
    useToast,
    Image,
    Divider,
    Flex,
} from '@chakra-ui/react';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import CourseCard from '@/components/CourseCard/CourseCard';
import { api } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

export default function CoursesPage() {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [purchasing, setPurchasing] = useState(false);
    const { isOpen, onOpen, onClose } = useDisclosure();
    const { token } = useAuth();
    const router = useRouter();
    const toast = useToast();

    useEffect(() => {
        api.get('/courses/get_all_courses')
            .then(data => {
                setCourses(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const handleCourseClick = (course) => {
        setSelectedCourse(course);
        onOpen();
    };

    const handlePurchase = async () => {
        if (!token) {
            toast({
                title: "Authentication Required",
                description: "Please log in to purchase this course.",
                status: "warning",
                duration: 3000,
                isClosable: true,
            });
            router.push('/login');
            return;
        }

        setPurchasing(true);
        try {
            await api.post('/subscriptions/buy', { courseId: selectedCourse.id }, token);
            toast({
                title: "Purchase Successful!",
                description: `You have successfully enrolled in ${selectedCourse.title}.`,
                status: "success",
                duration: 5000,
                isClosable: true,
            });
            onClose();
            router.push('/dashboard');
        } catch (err) {
            toast({
                title: "Purchase Failed",
                description: err.message || "An error occurred during purchase.",
                status: "error",
                duration: 5000,
                isClosable: true,
            });
        } finally {
            setPurchasing(false);
        }
    };

    return (
        <Box minH="100vh" display="flex" flexDirection="column">
            <Navbar />
            <Container maxW="container.xl" py={12} flex="1">
                <Stack spacing={4} mb={10}>
                    <Heading as="h1" fontSize="3xl" fontWeight={800}>
                        All Courses
                    </Heading>
                    <Text color="gray.600">
                        Broaden your horizons with our expert-led courses.
                    </Text>
                </Stack>

                {loading ? (
                    <Text>Loading courses...</Text>
                ) : (
                    <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing={6}>
                        {courses.length > 0 ? (
                            courses.map(course => (
                                <CourseCard
                                    key={course.id}
                                    course={course}
                                    onClick={handleCourseClick}
                                />
                            ))
                        ) : (
                            <Text>No courses found.</Text>
                        )}
                    </SimpleGrid>
                )}
            </Container>

            {/* Purchase Modal */}
            <Modal isOpen={isOpen} onClose={onClose} size="lg" isCentered>
                <ModalOverlay backdropFilter="blur(5px)" />
                <ModalContent borderRadius="xl">
                    <ModalHeader borderBottomWidth="1px">Complete Your Purchase</ModalHeader>
                    <ModalCloseButton />
                    <ModalBody py={6}>
                        {selectedCourse && (
                            <Stack spacing={6}>
                                <Flex gap={6} align="center">
                                    <Image
                                        src={selectedCourse.thumbnail || 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80'}
                                        alt={selectedCourse.title}
                                        w="140px"
                                        h="100px"
                                        borderRadius="md"
                                        objectFit="cover"
                                    />
                                    <Box flex="1">
                                        <Heading size="md" mb={2}>{selectedCourse.title}</Heading>
                                        <Text fontSize="sm" color="gray.500">By EduFlow Instructor</Text>
                                    </Box>
                                </Flex>

                                <Divider />

                                <Box>
                                    <Text fontWeight="bold" mb={2}>Course Summary</Text>
                                    <Text fontSize="sm" color="gray.600">
                                        This course includes lifetime access, a certificate of completion, and over 40 hours of on-demand video content.
                                    </Text>
                                </Box>

                                <Flex justify="space-between" align="center" p={4} bg="gray.50" borderRadius="lg">
                                    <Box>
                                        <Text fontSize="sm" color="gray.500">Total Price</Text>
                                        <Text fontSize="2xl" fontWeight="800" color="brand.500">${selectedCourse.price}</Text>
                                    </Box>
                                    <Box textAlign="right">
                                        <Text fontSize="xs" color="green.500" fontWeight="bold">30-Day Money-Back Guarantee</Text>
                                        <Text fontSize="xs" color="gray.400">All taxes included where applicable</Text>
                                    </Box>
                                </Flex>
                            </Stack>
                        )}
                    </ModalBody>
                    <ModalFooter borderTopWidth="1px" gap={3}>
                        <Button variant="ghost" onClick={onClose} isDisabled={purchasing}>Cancel</Button>
                        <Button
                            colorScheme="purple"
                            size="lg"
                            px={8}
                            onClick={handlePurchase}
                            isLoading={purchasing}
                            loadingText="Processing..."
                        >
                            Confirm Purchase
                        </Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>

            <Footer />
        </Box>
    );
}