import { useEffect, useRef } from 'react';
import { useInView, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Box, Container, SimpleGrid, VStack, Heading, Text } from '@chakra-ui/react';

const Counter = ({ value, suffix = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  // The actual numeric value to animate
  const count = useMotionValue(0);
  
  // Smooth spring physics for the "premium" feel
  const rounded = useSpring(count, {
    stiffness: 50,
    damping: 20,
    restDelta: 0.001
  });

  // Transform the numeric value into a string with the suffix (M+, K+, etc.)
  const displayValue = useTransform(rounded, (latest) => 
    Math.floor(latest).toLocaleString() + suffix
  );

  useEffect(() => {
    if (isInView) {
      // Extract the number from strings like "62" from "62M+"
      const numericValue = parseInt(value);
      count.set(numericValue);
    }
  }, [isInView, count, value]);

  return (
    <VStack ref={ref}>
      <Heading 
        as={motion.h2} 
        fontSize={{ base: "4xl", md: "5xl" }} 
        color="brand.600"
        fontWeight="800"
      >
        <motion.span>{displayValue}</motion.span>
      </Heading>
    </VStack>
  );
};

const AnimatedStats = () => {
  return (
    <Box py={24} borderBottom="1px solid" borderColor="gray.100" bg="white">
      <Container maxW="container.xl">
        <SimpleGrid columns={{ base: 2, md: 4 }} spacing={10} textAlign="center">
          <VStack spacing={3}>
            <Counter value="62" suffix="M+" />
            <Text fontWeight="bold" color="gray.500" textTransform="uppercase" fontSize="xs" letterSpacing="widest">
              Global Learners
            </Text>
          </VStack>
          
          <VStack spacing={3}>
            <Counter value="70" suffix="K+" />
            <Text fontWeight="bold" color="gray.500" textTransform="uppercase" fontSize="xs" letterSpacing="widest">
              Expert Mentors
            </Text>
          </VStack>

          <VStack spacing={3}>
            <Counter value="180" suffix="+" />
            <Text fontWeight="bold" color="gray.500" textTransform="uppercase" fontSize="xs" letterSpacing="widest">
              Countries Served
            </Text>
          </VStack>

          <VStack spacing={3}>
            <Counter value="210" suffix="K+" />
            <Text fontWeight="bold" color="gray.500" textTransform="uppercase" fontSize="xs" letterSpacing="widest">
              Course Library
            </Text>
          </VStack>
        </SimpleGrid>
      </Container>
    </Box>
  );
};

export default AnimatedStats;