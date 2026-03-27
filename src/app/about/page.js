'use client'

import {
    Box,
    Heading,
    Container,
    Text,
    SimpleGrid,
    Icon,
    Badge,
    Image,
    VStack,
    HStack,
    Circle,
} from '@chakra-ui/react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import AnimatedStats from './Counter';
import CTASection from '@/components/CTA/CTA';

const ValueIcon = ({ name }) => {
    const icons = {
        learner: "M12 14l9-5-9-5-9 5 9 5z M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z",
        learning: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
        global: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
    };
    return (
        <Icon viewBox="0 0 24 24" boxSize={8} mb={4} color="purple.500">
            <path fill="none" stroke="currentColor" strokeWidth="2" d={icons[name]} strokeLinecap="round" strokeLinejoin="round" />
        </Icon>
    );
};

export default function AboutPage() {
    return (
        <Box bg="white">
            <Navbar />
            <Box
                as="header"
                bgGradient="linear(to-r, purple.700, brand.600)"
                color="white"
                pt={32}
                pb={24}
                position="relative"
                overflow="hidden"
                 bg="gray.900"
            >
                <Box
                    position="absolute" top="0" left="0" w="full" h="full"
                    bgGradient="radial(circle at 20% 30%, purple.900 0%, transparent 70%)"
                    opacity={0.6}
                />
                <Circle size="500px" bg="whiteAlpha.100" position="absolute" top="-10%" right="-5%" filter="blur(80px)" />
                <Container maxW="container.lg" textAlign="center" position="relative" zIndex={1}>
                    <Badge colorScheme="purple" variant="solid" px={4} py={1} borderRadius="full" mb={2}>
                        Est. 2018
                    </Badge>
                    <Heading as="h1" fontSize={{ base: "4xl", md: "6xl" }} fontWeight="900" mb={6} letterSpacing="tight">
                        We’re on a mission to <br />
                        <Text as="span" bgGradient="linear(to-r, purple.300, blue.400)" bgClip="text">
                            democratize knowledge
                        </Text>
                    </Heading>
                    <Text fontSize="xl" color="purple.500" maxW="2xl" mx="auto">
                        Education is the most powerful tool for change. We build the bridge between where you are and where you want to be.
                    </Text>
                </Container>
            </Box>
            <AnimatedStats />

            <Container maxW="container.xl" py={24}>
                <SimpleGrid columns={{ base: 1, md: 2 }} spacing={20} alignItems="center">
                    <Box>
                        <Heading size="2xl" mb={6} fontWeight="800">Our Story</Heading>
                        <Text fontSize="lg" color="gray.600" mb={6}>
                            What started as a small project in a San Francisco garage has evolved into a global movement. We noticed a massive gap between traditional academia and the rapidly evolving tech industry.
                        </Text>
                        <Text fontSize="lg" color="gray.600">
                            Today, EduFlow isn't just a platform—it's an ecosystem where 5 million people find their purpose, switch careers, and build the future of the internet.
                        </Text>
                    </Box>
                    <Box position="relative">
                        <Box
                            bg="gray.200"
                            h="400px"
                            borderRadius="3xl"
                            backgroundImage="url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800')"
                            backgroundSize="cover"
                            backgroundPosition="center"
                            boxShadow="2xl"
                        />
                        <Box
                            position="absolute"
                            bottom="-20px"
                            right="-20px"
                            bg="brand.500"
                            p={8}
                            borderRadius="2xl"
                            color="white"
                            display={{ base: 'none', md: 'block' }}
                        >
                            <Text fontWeight="bold" fontSize="2xl">"Changing lives <br /> since day one."</Text>
                        </Box>
                    </Box>
                </SimpleGrid>
            </Container>

            {/* VALUES SECTION (Refined) */}
            <Box bg="gray.50" py={24}>
                <Container maxW="1400px">
                    <VStack mb={16} textAlign="center">
                        <Heading size="xl">Our Core Values</Heading>
                        <Text color="gray.500">The principles that guide our every decision.</Text>
                    </VStack>
                    <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
                        <Box p={8} bg="white" borderRadius="2xl" boxShadow="sm" border="1px solid" borderColor="gray.100">
                            <ValueIcon name="learner" />
                            <Heading size="md" mb={3}>Learner First</Heading>
                            <Text color="gray.600">We obsess over the student experience. If it doesn't help you learn faster and better, we don't build it.</Text>
                        </Box>
                        <Box p={8} bg="white" borderRadius="2xl" boxShadow="sm" border="1px solid" borderColor="gray.100">
                            <ValueIcon name="learning" />
                            <Heading size="md" mb={3}>Always Evolving</Heading>
                            <Text color="gray.600">The world changes every week. Our curriculum and our team evolve just as fast to keep you ahead.</Text>
                        </Box>
                        <Box p={8} bg="white" borderRadius="2xl" boxShadow="sm" border="1px solid" borderColor="gray.100">
                            <ValueIcon name="global" />
                            <Heading size="md" mb={3}>Radical Inclusion</Heading>
                            <Text color="gray.600">Quality education shouldn't be a privilege. We strive to keep EduFlow accessible to everyone, everywhere.</Text>
                        </Box>
                    </SimpleGrid>
                </Container>
            </Box>
            <CTASection />
            <Footer />
        </Box>
    );
}