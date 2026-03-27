import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  VStack,
  HStack,
  Stack,
  Icon,
  AvatarGroup,
  Avatar,
  Circle,
} from '@chakra-ui/react';
import { motion } from 'framer-motion';

const CheckIcon = () => (
  <Icon viewBox="0 0 20 20" fill="currentColor" w={5} h={5} color="green.300">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
  </Icon>
);

const CTASection = () => {
  return (
    <Box as="section" py={20} >
      <Container maxW="container.xl">
        <Box
          position="relative"
          // We use a hardcoded gradient to ensure the background is ALWAYS dark enough for white text
          bgGradient="linear(to-br, purple.600, brand.700, blue.800)" 
          borderRadius={{ base: "2xl", md: "3xl" }}
          p={{ base: 10, md: 16 }}
          overflow="hidden"
          boxShadow="2xl"
        >
          {/* Visual "Glow" Blobs to add depth without washing out text */}
          <Circle
            size="300px"
            bg="purple.400"
            position="absolute"
            top="-150px"
            right="-50px"
            filter="blur(80px)"
            opacity={0.4}
          />

          <Stack
            direction={{ base: 'column', lg: 'row' }}
            spacing={{ base: 10, lg: 20 }}
            align="center"
            position="relative"
            zIndex={2}
          >
            {/* LEFT SIDE: Content */}
            <VStack align={{ base: 'center', lg: 'start' }} spacing={6} flex={1}>
              <Heading
                as="h2"
                fontSize={{ base: "3xl", md: "5xl" }}
                fontWeight="800"
                color="black" // Forced White
                lineHeight="1.2"
                textAlign={{ base: 'center', lg: 'left' }}
              >
                Ready to turn your <br /> 
                <Text as="span" color="purple.200">ambition into a career?</Text>
              </Heading>
              
              <Text 
                fontSize="lg" 
                color="black" // High opacity white for readability
                textAlign={{ base: 'center', lg: 'left' }}
                maxW="500px"
              >
                Join 5 million+ learners today. Start your 7-day free trial and 
                access over 1,000+ industry-certified courses.
              </Text>

              <Stack direction={{ base: 'column', sm: 'row' }} spacing={6}>
                <HStack>
                  <CheckIcon />
                  <Text fontSize="sm" fontWeight="bold" color="black">Cancel anytime</Text>
                </HStack>
                <HStack>
                  <CheckIcon />
                  <Text fontSize="sm" fontWeight="bold" color="black">Certificate included</Text>
                </HStack>
              </Stack>
            </VStack>

            {/* RIGHT SIDE: Action */}
            <VStack spacing={4} minW={{ lg: "350px" }}>
              <Button
                as={motion.button}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                size="lg"
                h="70px"
                w="full"
                bg="white"
                color="purple.700" // Dark text on white button
                fontSize="xl"
                fontWeight="bold"
                borderRadius="xl"
                _hover={{ bg: 'purple.50' }}
              >
                Get Started for Free
              </Button>
              
              <Text fontSize="xs" color="black" fontWeight="medium">
                No credit card required to explore.
              </Text>

              <HStack spacing={3} pt={2}>
                 <AvatarGroup size="xs" max={3}>
                    <Avatar name="A" src="https://bit.ly/code-beast" />
                    <Avatar name="B" src="https://bit.ly/tioluwani-kolawole" />
                    <Avatar name="C" src="https://bit.ly/bolt-dog" />
                </AvatarGroup>
                <Text fontSize="xs" color="black" fontWeight="bold">
                    400+ joined today
                </Text>
              </HStack>
            </VStack>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default CTASection;