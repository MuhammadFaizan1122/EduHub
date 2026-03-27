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
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  useToast,
  Divider,
} from '@chakra-ui/react';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import CourseCard from '@/components/CourseCard/CourseCard';
import { api } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import HeroSection from '@/components/HeroSection/HeroSection';
import TestimonialSection from '@/components/Testimonials/Testimonials';
import CTASection from '@/components/CTA/CTA';

export default function Home() {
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
        setCourses(data.slice(0, 8));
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
    <Box minH="100vh">
      <Navbar />
      <HeroSection />
      <Container maxW={'container.xl'} py={16}>
        <Flex justify="space-between" align="center" mb={8}>
          <Box>
            <Heading as="h2" fontSize="2xl" mb={4} fontWeight={800}>
              A broad selection of courses
            </Heading>
            <Text color={'gray.500'}>
              Choose from over 210,000 online video courses with new additions published every month
            </Text>
          </Box>
          <Button colorScheme="purple" variant="outline" onClick={() => router.push('/courses')}>
            View All
          </Button>
        </Flex>

        {loading ? (
          <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing={6}>
            {[1, 2, 3, 4].map(i => (
              <Box key={i} h="300px" bg="gray.100" borderRadius="md" />
            ))}
          </SimpleGrid>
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
      <TestimonialSection />
      <CTASection />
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
