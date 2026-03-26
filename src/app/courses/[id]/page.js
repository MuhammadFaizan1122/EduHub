'use client'

import {
    Box,
    Heading,
    Container,
    Text,
    Stack,
    Flex,
    Image,
    Button,
    IconButton,
    Divider,
    Icon,
    useDisclosure,
    Collapse,
} from '@chakra-ui/react';
import { useState, useEffect, useRef } from 'react';
import { useParams } from 'next/navigation';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import Quiz from '@/components/Quiz/Quiz';
import { api } from '@/lib/api';
import { ChevronRightIcon, ChevronLeftIcon, InfoIcon, AttachmentIcon, QuestionIcon } from '@chakra-ui/icons';

export default function CoursePlayerPage() {
    const { id } = useParams();
    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [activeItem, setActiveItem] = useState(0);
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const videoRef = useRef(null);

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const courses = await api.get('/courses/get_all_courses');
                const found = courses.find(c => c.id === id);
                if (!found) throw new Error("Course not found");
                setCourse(found);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchCourse();
    }, [id]);

    if (loading) return (
        <Flex h="100vh" align="center" justify="center" direction="column">
            <Text fontSize="lg" fontWeight="bold">Loading your learning experience…</Text>
        </Flex>
    );

    if (error) return (
        <Flex h="100vh" align="center" justify="center" direction="column" gap={4}>
            <InfoIcon w={10} h={10} color="red.500" />
            <Text fontSize="lg">{error}</Text>
        </Flex>
    );

    const videoUrl = course.videoPath
        ? `http://localhost:3000/${course.videoPath.replace(/\\/g, '/')}`
        : null;

    const curriculum = [
        { type: 'video', label: 'Introduction to the course', icon: <ChevronRightIcon /> },
        ...(course.attachments || []).map((file, i) => ({
            type: 'attachment',
            label: `Attachment ${i + 1}`,
            icon: <AttachmentIcon />,
            href: `http://localhost:3000/${file.replace(/\\/g, '/')}`,
        })),
        { type: 'quiz', label: 'Final Quiz', icon: <QuestionIcon /> },
    ];

    const isQuiz = curriculum[activeItem]?.type === 'quiz';

    const mockQuestions = [
        {
            question: "What is the primary benefit of the technology shown in this course?",
            options: ["Cost reduction", "Speed increase", "Security enhancement", "All of the above"]
        },
        {
            question: "Which component is most critical for the initial setup?",
            options: ["Auth Module", "Database Layer", "UI Components", "None"]
        }
    ];

    return (
        <Box minH="100vh" display="flex" flexDirection="column">
            <Navbar />

            <Flex flex="1" overflow="hidden" direction={{ base: 'column', lg: 'row' }}>
                {/* Main Content Area */}
                <Box flex="1" bg="gray.950" position="relative" overflowY="auto">
                    <Box w="full" maxW="1200px" mx="auto">
                        <Box position="relative" pt="56.25%" bg="black">
                            {isQuiz ? (
                                <Box position="absolute" top="0" left="0" w="full" h="full" bg="white" color="black" p={10}>
                                    <Quiz courseId={id} questions={mockQuestions} />
                                </Box>
                            ) : videoUrl ? (
                                <Box as="video"
                                    position="absolute"
                                    top="0"
                                    left="0"
                                    w="full"
                                    h="full"
                                    ref={videoRef}
                                    src={videoUrl}
                                    controls
                                />
                            ) : (
                                <Flex position="absolute" top="0" left="0" w="full" h="full" align="center" justify="center" direction="column" color="white">
                                    <Text mb={4}>No video available for this content.</Text>
                                    <InfoIcon w={8} h={8} />
                                </Flex>
                            )}
                        </Box>

                        <Container maxW="container.xl" py={8} bg="white" color="black">
                            <Stack spacing={4}>
                                <Flex align="center" gap={2}>
                                    <Badge colorScheme="purple">COURSE</Badge>
                                    <Text color="gray.500" fontSize="sm">{curriculum.length} lessons</Text>
                                </Flex>
                                <Heading size="lg">{course.title}</Heading>
                                <Text color="gray.600">{course.description}</Text>
                            </Stack>
                        </Container>
                    </Box>
                </Box>

                {/* Sidebar */}
                <Box
                    w={{ base: 'full', lg: sidebarOpen ? '400px' : '0' }}
                    transition="width 0.3s ease"
                    bg="white"
                    borderLeft="1px solid"
                    borderColor="gray.200"
                    display={{ base: 'none', lg: 'block' }}
                    position="relative"
                >
                    <Box overflow="hidden" w="400px">
                        <Box p={4} borderBottom="1px solid" borderColor="gray.100" bg="gray.50">
                            <Heading size="sm">Course Content</Heading>
                        </Box>
                        <Stack spacing={0} overflowY="auto" maxH="calc(100vh - 144px)">
                            {curriculum.map((item, i) => (
                                <Flex
                                    key={i}
                                    p={4}
                                    align="center"
                                    gap={4}
                                    cursor="pointer"
                                    bg={activeItem === i ? 'purple.50' : 'transparent'}
                                    borderLeft="4px solid"
                                    borderLeftColor={activeItem === i ? 'brand.500' : 'transparent'}
                                    _hover={{ bg: activeItem === i ? 'purple.50' : 'gray.50' }}
                                    onClick={() => {
                                        setActiveItem(i);
                                        if (item.href) window.open(item.href, '_blank');
                                    }}
                                >
                                    <Flex w="24px" h="24px" align="center" justify="center" borderRadius="full" border="1px solid" borderColor="gray.300" fontSize="xs">
                                        {activeItem === i ? <Icon as={ChevronRightIcon} color="brand.500" /> : i + 1}
                                    </Flex>
                                    <Box flex="1">
                                        <Text fontSize="sm" fontWeight={activeItem === i ? 'bold' : 'normal'}>{item.label}</Text>
                                        <Text fontSize="xs" color="gray.500" textTransform="capitalize">{item.type}</Text>
                                    </Box>
                                    {item.type === 'attachment' && <AttachmentIcon boxSize={3} color="gray.400" />}
                                </Flex>
                            ))}
                        </Stack>
                    </Box>
                </Box>
            </Flex>

            <Footer />
        </Box>
    );
}

import { Badge } from '@chakra-ui/react';