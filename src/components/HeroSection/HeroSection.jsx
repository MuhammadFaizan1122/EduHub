import {
    Box,
    Container,
    Heading,
    Text,
    InputGroup,
    Input,
    InputRightElement,
    Button,
    HStack,
    Avatar,
    VStack,
    Badge,
    Circle,
} from '@chakra-ui/react';
import { SearchIcon, StarIcon } from '@chakra-ui/icons';
import { motion } from 'framer-motion';

const FloatingCard = ({ icon, title, label, delay = 0, ...props }) => (
    <Box
        as={motion.div}
        initial={{ y: 0 }}
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity, delay }}
        position="absolute"
        bg="rgba(255, 255, 255, 0.8)"
        backdropFilter="blur(12px)"
        p={4}
        borderRadius="2xl"
        boxShadow="xl"
        border="1px solid rgba(255, 255, 255, 0.3)"
        zIndex={3}
        {...props}
    >
        <HStack spacing={3}>
            <Circle size="40px" bg="brand.50" color="brand.500">
                {icon}
            </Circle>
            <VStack align="start" spacing={0}>
                <Text fontWeight="bold" fontSize="sm">{title}</Text>
                <Text fontSize="xs" color="gray.500">{label}</Text>
            </VStack>
        </HStack>
    </Box>
);

const heroSection = () => {
    return (
        <Box as="section" bg="gray.50" py={{ base: 20, md: 40 }} position="relative" overflow="hidden">

            {/* Background Decorative Blurs */}
            <Circle size="600px" position="absolute" top="-10%" right="-5%" bg="purple.50" filter="blur(80px)" opacity={0.6} />
            <Circle size="400px" position="absolute" bottom="-10%" left="-5%" bg="blue.50" filter="blur(80px)" opacity={0.6} />

            <Container maxW="container.xl">
                <Box display="grid" gridTemplateColumns={{ base: "1fr", lg: "1.2fr 1fr" }} gap={20} alignItems="center">

                    {/* LEFT CONTENT */}
                    <Box zIndex={2}>
                        <Badge colorScheme="purple" px={3} py={1} borderRadius="full" mb={6} variant="surface">
                            ✨ New: Generative AI Certifications
                        </Badge>
                        <Heading as="h1" fontSize={{ base: "5xl", md: "7xl" }} fontWeight={800} lineHeight="1.1" mb={6}>
                            Unlock Your <br />
                            <Text as="span" bgGradient="linear(to-r, brand.500, blue.400)" bgClip="text">
                                Potential
                            </Text>
                        </Heading>
                        <Text fontSize="xl" color="gray.600" mb={10} maxW="500px">
                            Master the skills of the future with EduFlow. Real-world projects,
                            expert mentors, and a community of 5M+ achievers.
                        </Text>

                        <InputGroup size="lg" maxW="500px" boxShadow="2xl" borderRadius="full">
                            <Input
                                h="70px"
                                pl={8}
                                fontSize="md"
                                placeholder="What do you want to learn today?"
                                bg="white"
                                border="none"
                                borderRadius="full"
                                _focus={{ ring: '2px', ringColor: 'brand.500' }}
                            />
                            <InputRightElement w="120px" h="70px" pr={2}>
                                <Button h="54px" w="full" bg="brand.500" color="white" borderRadius="full" _hover={{ bg: 'brand.600' }}>
                                    Search
                                </Button>
                            </InputRightElement>
                        </InputGroup>
                    </Box>

                    {/* RIGHT VISUAL SIDE (The "Creative" Part) */}
                    <Box position="relative" h="500px" display={{ base: 'none', lg: 'block' }}>

                        {/* Central Focal Point: The Glowy "e" */}
                        <Circle
                            size="200px"
                            bg="white"
                            boxShadow="0 20px 50px rgba(0,0,0,0.1)"
                            position="absolute"
                            top="50%"
                            left="50%"
                            transform="translate(-50%, -50%)"
                            zIndex={2}
                        >
                            <Text fontSize="7xl" fontWeight="900" color="brand.500" letterSpacing="-5px">eF.</Text>
                        </Circle>

                        {/* Orbiting Elements */}
                        <FloatingCard
                            top="10%"
                            right="0"
                            delay={0}
                            title="UX Design Masterclass"
                            label="4.9 ★ (12k reviews)"
                            icon={<StarIcon />}
                        />

                        <FloatingCard
                            bottom="15%"
                            right="5%"
                            delay={1}
                            title="Python for Data"
                            label="New Course"
                            icon={<Box w={4} h={4} bg="blue.400" borderRadius="sm" />}
                        />

                        <FloatingCard
                            top="40%"
                            left="-10%"
                            delay={2}
                            title="Career Coaching"
                            label="1-on-1 Sessions"
                            icon={<Avatar size="xs" src="https://bit.ly/prosper-baba" />}
                        />

                        {/* Decorative Abstract "Flow" Lines - CSS Only */}
                        <Box
                            position="absolute"
                            top="50%"
                            left="50%"
                            transform="translate(-50%, -50%)"
                            w="450px"
                            h="450px"
                            border="1px dashed"
                            borderColor="gray.200"
                            borderRadius="full"
                            zIndex={1}
                        />
                        <Box
                            position="absolute"
                            top="50%"
                            left="50%"
                            transform="translate(-50%, -50%)"
                            w="320px"
                            h="320px"
                            border="1px solid"
                            borderColor="gray.100"
                            borderRadius="full"
                            zIndex={1}
                        />

                        {/* Mini Stats Tag */}
                        <Box
                            position="absolute"
                            bottom="0"
                            left="30%"
                            bg="brand.500"
                            color="white"
                            px={4}
                            py={2}
                            borderRadius="lg"
                            boxShadow="lg"
                            fontSize="sm"
                            fontWeight="bold"
                            zIndex={4}
                        >
                            +150% Salary Increase
                        </Box>

                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default heroSection;