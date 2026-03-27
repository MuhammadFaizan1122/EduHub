'use client'

import {
    Box,
    Heading,
    Container,
    Text,
    SimpleGrid,
    VStack,
    HStack,
    Button,
    Badge,
    Icon,
    Flex,
    Circle,
    Divider,
    Stack,
    Accordion,
    AccordionItem,
    AccordionButton,
    AccordionPanel,
    AccordionIcon,
} from '@chakra-ui/react';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import CTASection from '@/components/CTA/CTA';

const BenefitIcon = ({ name }) => {
    const icons = {
        remote: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064",
        health: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
        growth: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
    };
    return (
        <Circle size="50px" bg="purple.50" color="purple.500" mb={4}>
            <Icon viewBox="0 0 24 24" boxSize={6}>
                <path fill="none" stroke="currentColor" strokeWidth="2" d={icons[name]} strokeLinecap="round" strokeLinejoin="round" />
            </Icon>
        </Circle>
    );
};

const JobCard = ({ title, dept, location, type }) => (
    <Box
        p={6}
        bg="white"
        borderRadius="2xl"
        border="1px solid"
        borderColor="gray.100"
        transition="all 0.3s"
        _hover={{ shadow: 'xl', transform: 'translateY(-4px)', borderColor: 'purple.200' }}
    >
        <Flex justify="space-between" align="center" direction={{ base: 'column', md: 'row' }} gap={4}>
            <VStack align="start" spacing={1}>
                <Badge colorScheme="purple" variant="subtle" borderRadius="full" px={3}>{dept}</Badge>
                <Heading size="md" pt={2}>{title}</Heading>
                <HStack color="gray.500" fontSize="sm">
                    <Text>{location}</Text>
                    <Text>•</Text>
                    <Text>{type}</Text>
                </HStack>
            </VStack>
            <Button variant="outline" colorScheme="purple" borderRadius="full" px={8}>
                Apply Now
            </Button>
        </Flex>
    </Box>
);

export default function CareersPage() {
    return (
        <Box bg="white">
            <Navbar />

            <Box as="header" bg="gray.900" color="white" pt={32} pb={24} position="relative" overflow="hidden">
                <Box
                    position="absolute" top="0" left="0" w="full" h="full"
                    bgGradient="radial(circle at 20% 30%, purple.900 0%, transparent 70%)"
                    opacity={0.6}
                />
                <Container maxW="container.lg" textAlign="center" position="relative" zIndex={1}>
                    <Heading as="h1" fontSize={{ base: "4xl", md: "7xl" }} fontWeight="900" mb={6}>
                        Build the future of <br />
                        <Text as="span" bgGradient="linear(to-r, purple.400, blue.400)" bgClip="text">
                            Education
                        </Text>
                    </Heading>
                    <Text fontSize="xl" color="gray.400" maxW="2xl" mx="auto" mb={10}>
                        We’re looking for dreamers, builders, and lifelong learners to help us
                        scale knowledge to every corner of the globe.
                    </Text>
                    <Button size="lg" bg="purple.500" color="white" px={10} borderRadius="full" _hover={{ bg: 'purple.600' }}>
                        See Open Roles
                    </Button>
                </Container>
            </Box>

            {/* CULTURE GALLERY: Showing, not telling */}
            <Container maxW="container.xl" py={20}>
                <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
                    <Box h="400px" bg="gray.100" borderRadius="3xl" overflow="hidden" gridColumn={{ md: "span 2" }}>
                        <Box h="full" w="full" bgImage="url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200')" backgroundSize="cover" backgroundPosition="center" />
                    </Box>
                    <VStack spacing={6}>
                        <Box h="187px" w="full" bg="purple.500" borderRadius="3xl" p={8} color="white">
                            <Heading size="md" mb={2}>50% Remote</Heading>
                            <Text fontSize="sm">Work from anywhere in the world, or join us in our SF/London hubs.</Text>
                        </Box>
                        <Box h="187px" w="full" bg="gray.100" borderRadius="3xl" overflow="hidden">
                            <Box h="full" w="full" bgImage="url('https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=600')" backgroundSize="cover" />
                        </Box>
                    </VStack>
                </SimpleGrid>
            </Container>

            {/* BENEFITS SECTION */}
            <Box bg="gray.50" py={24}>
                <Container maxW="container.xl">
                    <VStack mb={16} textAlign="center">
                        <Heading size="xl">Why EduFlow?</Heading>
                        <Text color="gray.500">We take care of our people so they can take care of our learners.</Text>
                    </VStack>
                    <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
                        <Box>
                            <BenefitIcon name="remote" />
                            <Heading size="md" mb={2}>Work from Anywhere</Heading>
                            <Text color="gray.600">Digital nomad? Homebody? We support your lifestyle with a fully flexible work-from-anywhere policy.</Text>
                        </Box>
                        <Box>
                            <BenefitIcon name="health" />
                            <Heading size="md" mb={2}>Holistic Wellness</Heading>
                            <Text color="gray.600">Premium health coverage, mental health support, and an annual wellness stipend for your hobbies.</Text>
                        </Box>
                        <Box>
                            <BenefitIcon name="growth" />
                            <Heading size="md" mb={2}>Learning Stipend</Heading>
                            <Text color="gray.600">We practice what we preach. Every employee gets $2,500/year to spend on any learning platform.</Text>
                        </Box>
                    </SimpleGrid>
                </Container>
            </Box>

            {/* JOB LISTINGS SECTION */}
            <Container maxW="container.lg" py={24} id="roles">
                <VStack align="start" mb={12}>
                    <Heading size="2xl">Open Roles</Heading>
                    <Text color="gray.500">Find your place in our growing team.</Text>
                </VStack>

                <Stack spacing={4}>
                    <Text fontWeight="bold" color="purple.600" fontSize="sm" textTransform="uppercase" letterSpacing="widest">Engineering</Text>
                    <JobCard title="Senior Full-Stack Engineer" dept="Engineering" location="Remote / SF" type="Full-time" />
                    <JobCard title="Backend Developer (Node.js)" dept="Engineering" location="Remote" type="Full-time" />

                    <Box pt={8} />
                    <Text fontWeight="bold" color="purple.600" fontSize="sm" textTransform="uppercase" letterSpacing="widest">Design</Text>
                    <JobCard title="Product Designer (UI/UX)" dept="Design" location="Remote / London" type="Full-time" />

                    <Box pt={8} />
                    <Text fontWeight="bold" color="purple.600" fontSize="sm" textTransform="uppercase" letterSpacing="widest">Marketing</Text>
                    <JobCard title="Growth Marketing Manager" dept="Marketing" location="Remote" type="Full-time" />
                </Stack>

                <Box mt={16} p={10} bg="purple.50" borderRadius="3xl" textAlign="center">
                    <Heading size="md" mb={4}>Don't see a fit?</Heading>
                    <Text mb={6} color="gray.600">We're always looking for exceptional talent. Send us your resume anyway!</Text>
                    <Button colorScheme="purple" variant="link">Apply for General Interest →</Button>
                </Box>
            </Container>

            {/* FAQ / RECRUITMENT PROCESS */}
            <Box bg="white" pb={24}>
                <Container maxW="container.md">
                    <Heading size="lg" mb={8} textAlign="center">Our Hiring Process</Heading>
                    <Accordion allowToggle>
                        <AccordionItem border="none" mb={2} bg="gray.50" borderRadius="xl">
                            <AccordionButton h="60px">
                                <Box flex="1" textAlign="left" fontWeight="bold">1. Application Review</Box>
                                <AccordionIcon />
                            </AccordionButton>
                            <AccordionPanel pb={4} color="gray.600">
                                Our recruiters personally review every application within 48 hours.
                            </AccordionPanel>
                        </AccordionItem>
                        <AccordionItem border="none" mb={2} bg="gray.50" borderRadius="xl">
                            <AccordionButton h="60px">
                                <Box flex="1" textAlign="left" fontWeight="bold">2. Initial Screening</Box>
                                <AccordionIcon />
                            </AccordionButton>
                            <AccordionPanel pb={4} color="gray.600">
                                A 30-minute call to discuss your experience and what you're looking for in your next role.
                            </AccordionPanel>
                        </AccordionItem>
                        <AccordionItem border="none" mb={2} bg="gray.50" borderRadius="xl">
                            <AccordionButton h="60px">
                                <Box flex="1" textAlign="left" fontWeight="bold">3. Technical / Creative Challenge</Box>
                                <AccordionIcon />
                            </AccordionButton>
                            <AccordionPanel pb={4} color="gray.600">
                                A paid practical exercise that reflects real tasks you'll handle at EduFlow.
                            </AccordionPanel>
                        </AccordionItem>
                    </Accordion>
                </Container>
            </Box>
            <CTASection />
            <Footer />
        </Box>
    );
}