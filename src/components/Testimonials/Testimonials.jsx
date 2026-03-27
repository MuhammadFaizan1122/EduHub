import {
  Box,
  Container,
  Heading,
  Text,
  SimpleGrid,
  VStack,
  HStack,
  Avatar,
  Icon,
  Badge,
  useColorModeValue,
  Button,
} from '@chakra-ui/react';
import { motion } from 'framer-motion';

// Mock Data
const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Full-Stack Developer @ Vercel",
    content: "EduFlow didn't just teach me code; it taught me how to think like an engineer. Within 4 months, I landed my dream role.",
    outcome: "Salary +60%",
    avatar: "https://bit.ly/sage-adebayo",
    size: "large"
  },
  {
    name: "Marcus Chen",
    role: "UX Designer",
    content: "The industry-standard certifications actually mean something to recruiters. Highly recommend the Figma masterclass.",
    outcome: "Portfolio Ready",
    avatar: "https://bit.ly/dan-abramov",
    size: "small"
  },
  {
    name: "Elena Rodriguez",
    role: "Data Scientist",
    content: "The hands-on labs are a game changer. You aren't just watching videos; you're building real-world infrastructure.",
    outcome: "Hired in 3mo",
    avatar: "https://bit.ly/prosper-baba",
    size: "medium"
  },
  {
    name: "James Wilson",
    role: "Product Manager",
    content: "The community of 5 million learners is real. I found my co-founder in the EduFlow Discord channel!",
    outcome: "Co-founder Match",
    avatar: "https://bit.ly/kent-c-dodds",
    size: "small"
  }
];

const TestimonialCard = ({ testimonial }) => {
  const isLarge = testimonial.size === "large";
  
  return (
    <Box
      as={motion.div}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      p={6}
      bg="white"
      borderRadius="2xl"
      boxShadow="sm"
      border="1px solid"
      borderColor="gray.100"
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
      gridColumn={{ lg: isLarge ? "span 2" : "span 1" }}
    >
      <VStack align="start" spacing={4}>
        <HStack w="full" justify="space-between">
          <Badge 
            px={3} 
            py={1} 
            borderRadius="full" 
            bg="brand.50" 
            color="brand.600" 
            fontSize="xs" 
            fontWeight="bold"
          >
            {testimonial.outcome}
          </Badge>
          <HStack spacing={1}>
            {[1, 2, 3, 4, 5].map((i) => (
              <Box key={i} as="span" color="orange.400" fontSize="xs">★</Box>
            ))}
          </HStack>
        </HStack>
        
        <Text 
          fontSize={isLarge ? "xl" : "md"} 
          fontWeight="medium" 
          color="gray.700"
          lineHeight="tall"
        >
          "{testimonial.content}"
        </Text>
      </VStack>

      <HStack mt={8} spacing={3}>
        <Avatar src={testimonial.avatar} name={testimonial.name} size="sm" />
        <VStack align="start" spacing={0}>
          <Text fontWeight="bold" fontSize="sm">{testimonial.name}</Text>
          <Text fontSize="xs" color="gray.500">{testimonial.role}</Text>
        </VStack>
      </HStack>
    </Box>
  );
};

const TestimonialSection = () => {
  return (
    <Box as="section" py={24} bg="gray.50">
      <Container maxW="container.xl">
        {/* Section Header */}
        <VStack spacing={4} mb={16} textAlign="center">
          <Badge colorScheme="brand" variant="subtle" px={4} py={1} borderRadius="full">
            Success Stories
          </Badge>
          <Heading as="h2" fontSize={{ base: "3xl", md: "5xl" }} fontWeight="800">
            Real Results from <br />
            <Text as="span" color="brand.500">Real Learners</Text>
          </Heading>
          <Text color="gray.600" fontSize="lg" maxW="2xl">
            Don't just take our word for it. Join the thousands of professionals 
            who have transformed their careers through EduFlow's adaptive learning.
          </Text>
        </VStack>

        {/* The Masonry-ish Grid */}
        <SimpleGrid 
          columns={{ base: 1, md: 2, lg: 3 }} 
          spacing={6}
        >
          {testimonials.map((t, index) => (
            <TestimonialCard key={index} testimonial={t} />
          ))}
          
          {/* A CTA Card to join the others */}
          <Box
            bg="brand.500"
            borderRadius="2xl"
            p={8}
            color="white"
            display="flex"
            flexDirection="column"
            justifyContent="center"
            alignItems="center"
            textAlign="center"
            gridColumn={{ lg: "span 1" }}
          >
            <Heading size="md" mb={4}>Ready to be our next success story?</Heading>
            <Button
                variant="outline" 
                color="white" 
                _hover={{ bg: "white", color: "brand.500" }} 
                borderRadius="full"
                px={8}
            >
              Start Learning Now
            </Button>
          </Box>
        </SimpleGrid>
      </Container>
    </Box>
  );
};

export default TestimonialSection;