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
    Image,
    Flex,
    Avatar,
    Input,
    InputGroup,
    InputLeftElement,
    Tag,
    useColorModeValue,
} from '@chakra-ui/react';
import { SearchIcon } from '@chakra-ui/icons';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';

const BlogCard = ({ title, category, date, author, image, readTime }) => (
    <Box 
        as={motion.div}
        whileHover={{ y: -8 }}
        transition="all 0.3s"
        cursor="pointer"
        bg="white"
        borderRadius="2xl"
        overflow="hidden"
        border="1px solid"
        borderColor="gray.100"
        boxShadow="sm"
        _hover={{ shadow: 'xl', borderColor: 'purple.100' }}
    >
        <Box h="220px" overflow="hidden">
            <Image 
                src={image} 
                alt={title} 
                w="full" 
                h="full" 
                objectFit="cover" 
                transition="transform 0.5s"
                _hover={{ transform: 'scale(1.05)' }}
            />
        </Box>
        <VStack p={6} align="start" spacing={3}>
            <Badge colorScheme="purple" variant="subtle" px={3} py={1} borderRadius="full">
                {category}
            </Badge>
            <Heading size="md" lineHeight="base" noOfLines={2}>
                {title}
            </Heading>
            <HStack spacing={3} pt={2}>
                <Avatar size="xs" name={author} />
                <VStack align="start" spacing={0}>
                    <Text fontSize="xs" fontWeight="bold">{author}</Text>
                    <Text fontSize="xs" color="gray.500">{date} • {readTime}</Text>
                </VStack>
            </HStack>
        </VStack>
    </Box>
);

export default function BlogPage() {
    const categories = ["All", "Career", "Design", "Development", "AI", "Business"];

    return (
        <Box bg="gray.50" minH="100vh">
            <Navbar />

            {/* BLOG HERO: The Featured Post */}
            <Box pt={32} pb={16} bg="white">
                <Container maxW="container.xl">
                    <VStack align="start" mb={12}>
                        <Heading as="h1" size="2xl" mb={4} fontWeight="900">
                            The EduFlow <Text as="span" color="purple.500">Journal</Text>
                        </Heading>
                        <Text color="gray.600" fontSize="lg">Insights, tutorials, and success stories from the forefront of education.</Text>
                    </VStack>

                    {/* Featured Article Card */}
                    <Box 
                        display="flex" 
                        flexDirection={{ base: 'column', lg: 'row' }} 
                        bg="gray.900" 
                        borderRadius="3xl" 
                        overflow="hidden"
                        color="white"
                        boxShadow="2xl"
                    >
                        <Box flex="1.2" h={{ base: "300px", lg: "auto" }}>
                            <Image 
                                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200" 
                                alt="Featured" 
                                w="full" 
                                h="full" 
                                objectFit="cover" 
                            />
                        </Box>
                        <VStack flex="1" p={{ base: 8, md: 12 }} align="start" justify="center" spacing={6}>
                            <Badge colorScheme="purple" p={2} px={4} borderRadius="lg">Featured Article</Badge>
                            <Heading size="xl" lineHeight="1.2">The 2026 Tech Job Market: Why Skills Outperform Degrees</Heading>
                            <Text color="gray.400" fontSize="lg">
                                We analyzed 2 million job listings to understand how hiring managers are prioritizing certifications over traditional degrees this year.
                            </Text>
                            <Button size="lg" bg="purple.500" color="white" borderRadius="full" px={8} _hover={{ bg: 'purple.600' }}>
                                Read Article
                            </Button>
                        </VStack>
                    </Box>
                </Container>
            </Box>

            {/* FILTER & SEARCH BAR */}
            <Box py={10} position="sticky" top="0" zIndex="10" bg="rgba(255,255,255,0.8)" backdropFilter="blur(10px)" borderBottom="1px solid" borderColor="gray.100">
                <Container maxW="container.xl">
                    <Flex justify="space-between" align="center" direction={{ base: 'column', md: 'row' }} gap={6}>
                        <HStack spacing={2} overflowX="auto" w={{ base: "full", md: "auto" }} pb={{ base: 2, md: 0 }}>
                            {categories.map((cat) => (
                                <Tag 
                                    key={cat} 
                                    size="lg" 
                                    variant={cat === "All" ? "solid" : "ghost"} 
                                    colorScheme="purple" 
                                    cursor="pointer" 
                                    borderRadius="full"
                                    px={6}
                                >
                                    {cat}
                                </Tag>
                            ))}
                        </HStack>
                        <InputGroup maxW={{ base: "full", md: "300px" }}>
                            <InputLeftElement pointerEvents="none">
                                <SearchIcon color="gray.400" />
                            </InputLeftElement>
                            <Input placeholder="Search articles..." borderRadius="full" bg="white" border="none" boxShadow="sm" />
                        </InputGroup>
                    </Flex>
                </Container>
            </Box>

            {/* BLOG GRID */}
            <Container maxW="container.xl" py={16}>
                <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={10}>
                    <BlogCard 
                        title="Mastering Figma Auto Layout 5.0"
                        category="Design"
                        date="Mar 24, 2026"
                        author="Jessica Bloom"
                        readTime="8 min read"
                        image="https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&w=600"
                    />
                    <BlogCard 
                        title="React 20: The Future of Server Components"
                        category="Development"
                        date="Mar 22, 2026"
                        author="David Chen"
                        readTime="12 min read"
                        image="https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=600"
                    />
                    <BlogCard 
                        title="How AI is Personalizing Student Learning"
                        category="AI"
                        date="Mar 20, 2026"
                        author="Sarah Miller"
                        readTime="5 min read"
                        image="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600"
                    />
                    <BlogCard 
                        title="Building a Multi-Million Dollar SaaS in 2026"
                        category="Business"
                        date="Mar 18, 2026"
                        author="Marcus Volt"
                        readTime="15 min read"
                        image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600"
                    />
                    <BlogCard 
                        title="Soft Skills are the New Hard Skills"
                        category="Career"
                        date="Mar 15, 2026"
                        author="Elena Vance"
                        readTime="6 min read"
                        image="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600"
                    />
                    <BlogCard 
                        title="The Rise of the Solopreneur Engineer"
                        category="Career"
                        date="Mar 12, 2026"
                        author="Kevin Hartz"
                        readTime="10 min read"
                        image="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=600"
                    />
                </SimpleGrid>

                {/* PAGINATION */}
                <Flex justify="center" mt={20}>
                    <HStack spacing={4}>
                        <Button variant="outline" borderRadius="full">Previous</Button>
                        <Button variant="solid" bg="purple.500" color="white" borderRadius="full">1</Button>
                        <Button variant="ghost" borderRadius="full">2</Button>
                        <Button variant="ghost" borderRadius="full">3</Button>
                        <Button variant="outline" borderRadius="full">Next</Button>
                    </HStack>
                </Flex>
            </Container>

            {/* NEWSLETTER SUBSCRIPTION BOX */}
            <Container maxW="container.xl" pb={24}>
                <Box bg="purple.600" borderRadius="3xl" p={{ base: 10, md: 16 }} color="white" textAlign="center">
                    <VStack spacing={6}>
                        <Heading size="xl">Get the latest insights delivered</Heading>
                        <Text color="purple.100" maxW="lg">Join 50,000+ professionals who get our weekly newsletter on the future of tech and education.</Text>
                        <InputGroup maxW="400px" size="lg">
                            <Input 
                                placeholder="Enter your email" 
                                bg="white" 
                                color="black" 
                                borderRadius="full" 
                                border="none"
                            />
                            <Button 
                                position="absolute" 
                                right="2" 
                                top="2" 
                                h="calc(100% - 16px)" 
                                borderRadius="full" 
                                bg="purple.500" 
                                color="white"
                                px={8}
                                _hover={{ bg: 'purple.700' }}
                                zIndex="2"
                            >
                                Subscribe
                            </Button>
                        </InputGroup>
                    </VStack>
                </Box>
            </Container>

            <Footer />
        </Box>
    );
}